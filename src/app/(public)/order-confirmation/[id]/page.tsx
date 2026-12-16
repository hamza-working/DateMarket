import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { getOrderById } from "@/lib/services/order-service";
import { Button } from "@/components/ui/button";
import { formatMoney } from "@/lib/utils/money";
import { ORDER_STATUS_LABELS_AR } from "@/lib/constants";

export default async function OrderConfirmationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await getOrderById(id);

  if (!order) notFound();

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col items-center text-center">
        <CheckCircle2 className="h-16 w-16 text-emerald-600" />
        <h1 className="mt-4 text-2xl font-bold text-stone-900">تم استلام طلبك بنجاح!</h1>
        <p className="mt-2 text-stone-600">
          رقم الطلب: <span className="font-mono font-medium">{order.id}</span>
        </p>
      </div>

      <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-sm text-stone-500">الحالة</span>
          <span className="text-sm font-medium text-brand-800">
            {ORDER_STATUS_LABELS_AR[order.status]}
          </span>
        </div>
        <ul className="flex flex-col gap-2 border-t border-stone-200 pt-4 text-sm text-stone-600">
          {order.items.map((item) => (
            <li key={item.id} className="flex justify-between">
              <span>{item.productName} × {item.quantity}</span>
              <span>{formatMoney(item.subtotal.toString())}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between border-t border-stone-200 pt-4 text-base font-semibold text-stone-900">
          <span>المجموع الكلي</span>
          <span>{formatMoney(order.total.toString())}</span>
        </div>
      </div>

      <div className="mt-8 flex justify-center gap-3">
        <Link href="/shop"><Button variant="outline">متابعة التسوق</Button></Link>
        <Link href="/account/orders"><Button>عرض طلباتي</Button></Link>
      </div>
    </div>
  );
}
