import Link from "next/link";
import { db } from "@/lib/db";
import { Badge } from "@/components/ui/badge";
import { formatMoney } from "@/lib/utils/money";
import { ORDER_STATUS_LABELS_AR } from "@/lib/constants";

const STATUS_VARIANT: Record<string, "success" | "warning" | "danger" | "neutral" | "default"> = {
  PENDING: "warning",
  CONFIRMED: "default",
  PROCESSING: "default",
  SHIPPED: "default",
  DELIVERED: "success",
  CANCELLED: "danger",
};

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;

  const orders = await db.order.findMany({
    where: status ? { status: status as never } : undefined,
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  const statuses = ["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"];

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-stone-900">الطلبات</h1>

      <div className="mb-6 flex flex-wrap gap-2">
        <Link
          href="/admin/orders"
          className={`rounded-full px-4 py-1.5 text-sm ${!status ? "bg-amber-700 text-white" : "bg-stone-100 text-stone-700"}`}
        >
          الكل
        </Link>
        {statuses.map((s) => (
          <Link
            key={s}
            href={`/admin/orders?status=${s}`}
            className={`rounded-full px-4 py-1.5 text-sm ${status === s ? "bg-amber-700 text-white" : "bg-stone-100 text-stone-700"}`}
          >
            {ORDER_STATUS_LABELS_AR[s]}
          </Link>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
        <table className="w-full text-sm">
          <thead className="border-b border-stone-200 bg-stone-50 text-stone-500">
            <tr>
              <th className="p-4 text-start">رقم الطلب</th>
              <th className="p-4 text-start">العميل</th>
              <th className="p-4 text-start">التاريخ</th>
              <th className="p-4 text-start">المجموع</th>
              <th className="p-4 text-start">الحالة</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-stone-50">
                <td className="p-4">
                  <Link href={`/admin/orders/${order.id}`} className="font-mono text-amber-800 hover:underline">
                    #{order.id.slice(0, 8)}
                  </Link>
                </td>
                <td className="p-4 text-stone-700">{order.customerName}</td>
                <td className="p-4 text-stone-500">
                  {new Intl.DateTimeFormat("ar-MA", { dateStyle: "medium" }).format(order.createdAt)}
                </td>
                <td className="p-4 font-medium text-stone-900">{formatMoney(order.total.toString())}</td>
                <td className="p-4">
                  <Badge variant={STATUS_VARIANT[order.status]}>{ORDER_STATUS_LABELS_AR[order.status]}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length === 0 && (
          <p className="p-10 text-center text-stone-500">لا توجد طلبات فهاد الحالة.</p>
        )}
      </div>
    </div>
  );
}
