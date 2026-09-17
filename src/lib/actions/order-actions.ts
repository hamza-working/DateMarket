"use server";

import { getCurrentUser } from "@/lib/auth/session";
import { checkoutSchema } from "@/lib/validations/order";
import { createOrder, OrderCreationError } from "@/lib/services/order-service";
import { db } from "@/lib/db";
import type { ActionResult } from "./auth-actions";

export async function checkoutAction(
  rawInput: unknown
): Promise<ActionResult<{ orderId: string }>> {
  const parsed = checkoutSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      success: false,
      error: "الرجاء التحقق من بيانات الطلب",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const user = await getCurrentUser();
    const order = await createOrder(parsed.data, user?.id ?? null);

    if (user && parsed.data.saveAddress) {
      await db.address.create({
        data: {
          userId: user.id,
          fullName: parsed.data.customerName,
          phone: parsed.data.customerPhone,
          address: parsed.data.shippingAddress,
          city: parsed.data.shippingCity,
          postalCode: parsed.data.shippingPostalCode || null,
          country: parsed.data.shippingCountry,
        },
      });
    }

    return { success: true, data: { orderId: order.id } };
  } catch (err) {
    if (err instanceof OrderCreationError) {
      return { success: false, error: err.message };
    }
    console.error("checkoutAction error:", err);
    return { success: false, error: "حدث خطأ أثناء إنشاء الطلب. الرجاء المحاولة مرة أخرى." };
  }
}
