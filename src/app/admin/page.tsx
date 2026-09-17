import {
  DollarSign,
  ShoppingCart,
  Clock,
  CheckCircle2,
  Users,
  Package,
  AlertTriangle,
} from "lucide-react";
import { getDashboardStats, getBestSellingProducts } from "@/lib/services/dashboard-service";
import { StatsCard } from "@/components/admin/stats-card";
import { formatMoney } from "@/lib/utils/money";
import Link from "next/link";

export default async function AdminDashboardPage() {
  const [stats, bestSellers] = await Promise.all([
    getDashboardStats(),
    getBestSellingProducts(5),
  ]);

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold text-stone-900">لوحة التحكم</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard label="إجمالي المبيعات" value={formatMoney(stats.totalSales.toString())} icon={DollarSign} tone="success" />
        <StatsCard label="إجمالي الطلبات" value={stats.totalOrders} icon={ShoppingCart} />
        <StatsCard label="طلبات قيد الانتظار" value={stats.pendingOrders} icon={Clock} tone="warning" />
        <StatsCard label="طلبات تم توصيلها" value={stats.deliveredOrders} icon={CheckCircle2} tone="success" />
        <StatsCard label="عدد العملاء" value={stats.customersCount} icon={Users} />
        <StatsCard label="عدد المنتجات" value={stats.productsCount} icon={Package} />
        <StatsCard label="منتجات مخزونها منخفض" value={stats.lowStockProducts.length} icon={AlertTriangle} tone="warning" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-stone-200 bg-white p-6">
          <h2 className="mb-4 text-lg font-semibold text-stone-900">الأكثر مبيعًا</h2>
          {bestSellers.length === 0 ? (
            <p className="text-sm text-stone-500">لا توجد بيانات مبيعات بعد.</p>
          ) : (
            <ul className="flex flex-col divide-y divide-stone-100">
              {bestSellers.map(({ product, quantitySold }) =>
                product ? (
                  <li key={product.id} className="flex items-center justify-between py-3">
                    <span className="text-sm text-stone-700">{product.name}</span>
                    <span className="text-sm font-medium text-amber-800">{quantitySold} وحدة</span>
                  </li>
                ) : null
              )}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-6">
          <h2 className="mb-4 text-lg font-semibold text-stone-900">مخزون منخفض</h2>
          {stats.lowStockProducts.length === 0 ? (
            <p className="text-sm text-stone-500">كل المنتجات متوفرة بكميات جيدة.</p>
          ) : (
            <ul className="flex flex-col divide-y divide-stone-100">
              {stats.lowStockProducts.map((p) => (
                <li key={p.id} className="flex items-center justify-between py-3">
                  <Link href={`/admin/products/${p.id}/edit`} className="text-sm text-stone-700 hover:text-amber-800">
                    {p.name}
                  </Link>
                  <span className="text-sm font-medium text-orange-700">{p.stock} متبقي</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
