import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { requireOwnerOrAdmin, ForbiddenError } from "@/lib/auth/guards";
import { getOrderById } from "@/lib/services/order-service";
import { Badge } from "@/components/ui/badge";
import { formatMoney } from "@/lib/utils/money";
import { ORDER_STATUS_LABELS_AR } from "@/lib/constants";

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getCurrentUser();
  if (!user) redirect(`/login?redirect=/account/orders/${id}`);

  const order = await getOrderById(id);
  if (!order) notFound();

  try {
    await requireOwnerOrAdmin(order.userId);
  } catch (err) {
    if (err instanceof ForbiddenError) notFound(); // لا نكشف وجود الطلب لصاحب حساب آخر
    throw err;
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-stone-900">طلب #{order.id.slice(0, 8)}</h1>
        <Badge>{ORDER_STATUS_LABELS_AR[order.status]}</Badge>
      </div>

      <div className="mb-6 rounded-2xl border border-stone-200 bg-white p-6">
        <h2 className="mb-3 text-sm font-semibold text-stone-700">معلومات التوصيل</h2>
        <p className="text-sm text-stone-600">{order.customerName} — {order.customerPhone}</p>
        <p className="text-sm text-stone-600">{order.shippingAddress}, {order.shippingCity}</p>
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white p-6">
        <h2 className="mb-3 text-sm font-semibold text-stone-700">المنتجات</h2>
        <ul className="flex flex-col divide-y divide-stone-100">
          {order.items.map((item) => (
            <li key={item.id} className="flex justify-between py-3 text-sm text-stone-600">
              <span>{item.productName} × {item.quantity}</span>
              <span>{formatMoney(item.subtotal.toString())}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex justify-between border-t border-stone-200 pt-3 font-semibold text-stone-900">
          <span>المجموع الكلي</span>
          <span>{formatMoney(order.total.toString())}</span>
        </div>
      </div>
    </div>
  );
}
