import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { getOrdersForUser } from "@/lib/services/order-service";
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

export default async function OrdersPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?redirect=/account/orders");

  const orders = await getOrdersForUser(user.id);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-2xl font-bold text-stone-900">طلباتي</h1>

      {orders.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-stone-300 p-10 text-center text-stone-500">
          لا توجد طلبات بعد.
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map((order) => (
            <Link
              key={order.id}
              href={`/account/orders/${order.id}`}
              className="flex items-center justify-between rounded-2xl border border-stone-200 bg-white p-5 hover:shadow-md"
            >
              <div>
                <p className="font-mono text-sm text-stone-500">#{order.id.slice(0, 8)}</p>
                <p className="text-sm text-stone-500">
                  {new Intl.DateTimeFormat("ar-MA", { dateStyle: "medium" }).format(order.createdAt)}
                </p>
              </div>
              <Badge variant={STATUS_VARIANT[order.status] ?? "neutral"}>
                {ORDER_STATUS_LABELS_AR[order.status]}
              </Badge>
              <span className="font-semibold text-stone-900">{formatMoney(order.total.toString())}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
