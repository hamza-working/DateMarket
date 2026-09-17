import "server-only";
import { db } from "@/lib/db";
import { LOW_STOCK_THRESHOLD } from "@/lib/constants";

export async function getDashboardStats() {
  const [
    salesAgg,
    totalOrders,
    pendingOrders,
    deliveredOrders,
    customersCount,
    productsCount,
    lowStockProducts,
  ] = await Promise.all([
    db.order.aggregate({
      _sum: { total: true },
      where: { status: { not: "CANCELLED" } },
    }),
    db.order.count(),
    db.order.count({ where: { status: "PENDING" } }),
    db.order.count({ where: { status: "DELIVERED" } }),
    db.user.count({ where: { role: "CUSTOMER" } }),
    db.product.count({ where: { active: true } }),
    db.product.findMany({
      where: { active: true, stock: { lte: LOW_STOCK_THRESHOLD } },
      orderBy: { stock: "asc" },
      take: 10,
    }),
  ]);

  return {
    totalSales: salesAgg._sum.total ?? 0,
    totalOrders,
    pendingOrders,
    deliveredOrders,
    customersCount,
    productsCount,
    lowStockProducts,
  };
}

export async function getSalesOverTime(days = 14) {
  const since = new Date();
  since.setDate(since.getDate() - days);

  const orders = await db.order.findMany({
    where: { createdAt: { gte: since }, status: { not: "CANCELLED" } },
    select: { createdAt: true, total: true },
  });

  const byDay = new Map<string, number>();
  for (const order of orders) {
    const key = order.createdAt.toISOString().slice(0, 10);
    byDay.set(key, (byDay.get(key) ?? 0) + parseFloat(order.total.toString()));
  }

  return Array.from(byDay.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, total]) => ({ date, total }));
}

export async function getBestSellingProducts(limit = 5) {
  const grouped = await db.orderItem.groupBy({
    by: ["productId"],
    _sum: { quantity: true },
    orderBy: { _sum: { quantity: "desc" } },
    take: limit,
  });

  const products = await db.product.findMany({
    where: { id: { in: grouped.map((g) => g.productId).filter((id): id is string => !!id) } },
  });
  const productMap = new Map(products.map((p) => [p.id, p]));

  return grouped
    .filter((g) => g.productId)
    .map((g) => ({
      product: productMap.get(g.productId as string),
      quantitySold: g._sum.quantity ?? 0,
    }));
}
