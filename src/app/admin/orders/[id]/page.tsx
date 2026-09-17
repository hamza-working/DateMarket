import { notFound } from "next/navigation";
import { getOrderById } from "@/lib/services/order-service";
import { formatMoney } from "@/lib/utils/money";
import { OrderStatusSelect } from "@/components/admin/order-status-select";

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await getOrderById(id);
  if (!order) notFound();

  return (
    <div className="max-w-3xl">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-stone-900">طلب #{order.id.slice(0, 8)}</h1>
        <OrderStatusSelect orderId={order.id} currentStatus={order.status} />
      </div>

      <div className="mb-6 grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border border-stone-200 bg-white p-6">
          <h2 className="mb-3 text-sm font-semibold text-stone-700">معلومات العميل</h2>
          <p className="text-sm text-stone-600">{order.customerName}</p>
          <p className="text-sm text-stone-600">{order.customerPhone}</p>
          <p className="text-sm text-stone-600">{order.customerEmail}</p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-6">
          <h2 className="mb-3 text-sm font-semibold text-stone-700">عنوان التوصيل</h2>
          <p className="text-sm text-stone-600">{order.shippingAddress}</p>
          <p className="text-sm text-stone-600">{order.shippingCity} {order.shippingPostalCode}</p>
          <p className="text-sm text-stone-600">{order.shippingCountry}</p>
        </div>
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white p-6">
        <h2 className="mb-3 text-sm font-semibold text-stone-700">المنتجات المطلوبة</h2>
        <ul className="flex flex-col divide-y divide-stone-100">
          {order.items.map((item) => (
            <li key={item.id} className="flex justify-between py-3 text-sm text-stone-600">
              <span>{item.productName} × {item.quantity}</span>
              <span>{formatMoney(item.subtotal.toString())}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex flex-col gap-1 border-t border-stone-200 pt-3 text-sm text-stone-600">
          <div className="flex justify-between"><span>المجموع الفرعي</span><span>{formatMoney(order.subtotal.toString())}</span></div>
          <div className="flex justify-between"><span>رسوم التوصيل</span><span>{formatMoney(order.deliveryFee.toString())}</span></div>
          <div className="flex justify-between text-base font-semibold text-stone-900"><span>المجموع الكلي</span><span>{formatMoney(order.total.toString())}</span></div>
        </div>
      </div>
    </div>
  );
}
