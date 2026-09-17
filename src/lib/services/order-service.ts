import "server-only";
import { db } from "@/lib/db";
import type { CheckoutInput } from "@/lib/validations/order";
import { calculateCartTotals, type PricedLine } from "./cart-calculations";
import { toNumber } from "@/lib/utils/money";

export class OrderCreationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "OrderCreationError";
  }
}

/**
 * ينشئ طلبًا جديدًا بشكل آمن بالكامل من جهة الخادم:
 * 1) يجلب المنتجات الحقيقية من القاعدة (السعر والمخزون — لا يُثق بأي قيمة قادمة من العميل).
 * 2) يتحقق من التوفر.
 * 3) يحسب المجاميع من الأسعار الحقيقية.
 * 4) يُنشئ Order + OrderItems ويخصم المخزون داخل معاملة واحدة (all-or-nothing).
 */
export async function createOrder(input: CheckoutInput, userId: string | null) {
  const productIds = input.items.map((i) => i.productId);

  const products = await db.product.findMany({
    where: { id: { in: productIds } },
  });

  const productMap = new Map(products.map((p) => [p.id, p]));

  // تحقق من التوفر والحالة قبل أي كتابة
  for (const item of input.items) {
    const product = productMap.get(item.productId);
    if (!product || !product.active) {
      throw new OrderCreationError(`المنتج المطلوب لم يعد متوفرًا.`);
    }
    if (product.stock < item.quantity) {
      throw new OrderCreationError(
        `الكمية المطلوبة من "${product.name}" غير متوفرة حاليًا. المتوفر: ${product.stock}.`
      );
    }
  }

  const pricedLines: PricedLine[] = input.items.map((item) => {
    const product = productMap.get(item.productId)!;
    return {
      productId: item.productId,
      price: toNumber(product.price),
      quantity: item.quantity,
    };
  });

  const totals = calculateCartTotals(pricedLines);

  const order = await db.$transaction(async (tx) => {
    // خصم المخزون بشرط توفره (يمنع القيم السالبة تحت أي تزامن)
    for (const item of input.items) {
      const updated = await tx.product.updateMany({
        where: { id: item.productId, stock: { gte: item.quantity } },
        data: { stock: { decrement: item.quantity } },
      });
      if (updated.count === 0) {
        throw new OrderCreationError(
          "تغيّر المخزون أثناء إتمام الطلب. الرجاء إعادة المحاولة."
        );
      }
    }

    return tx.order.create({
      data: {
        userId,
        status: "PENDING",
        subtotal: totals.subtotal,
        deliveryFee: totals.deliveryFee,
        total: totals.total,
        customerName: input.customerName,
        customerPhone: input.customerPhone,
        customerEmail: input.customerEmail,
        shippingAddress: input.shippingAddress,
        shippingCity: input.shippingCity,
        shippingPostalCode: input.shippingPostalCode || null,
        shippingCountry: input.shippingCountry,
        paymentMethod: "CASH_ON_DELIVERY",
        items: {
          create: pricedLines.map((line) => ({
            productId: line.productId,
            productName: productMap.get(line.productId)!.name,
            price: line.price,
            quantity: line.quantity,
            subtotal: Math.round(line.price * line.quantity * 100) / 100,
          })),
        },
      },
      include: { items: true },
    });
  });

  return order;
}

export async function getOrderById(id: string) {
  return db.order.findUnique({
    where: { id },
    include: { items: true },
  });
}

export async function getOrdersForUser(userId: string) {
  return db.order.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: { items: true },
  });
}

export async function updateOrderStatus(orderId: string, status: string) {
  return db.order.update({
    where: { id: orderId },
    data: { status: status as never },
  });
}
