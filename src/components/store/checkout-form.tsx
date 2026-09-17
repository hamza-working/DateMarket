"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/store/cart-context";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { checkoutAction } from "@/lib/actions/order-actions";
import { formatMoney } from "@/lib/utils/money";
import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from "@/lib/constants";
import { useToast } from "@/components/ui/toast";

export function CheckoutForm() {
  const { items, subtotal, clearCart } = useCart();
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [errors, setErrors] = React.useState<Record<string, string[]>>({});
  const [formError, setFormError] = React.useState<string | null>(null);

  const deliveryFee = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = subtotal + deliveryFee;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);
    setErrors({});

    if (items.length === 0) {
      setFormError("سلتك فارغة");
      return;
    }

    const formData = new FormData(e.currentTarget);
    setIsSubmitting(true);

    const result = await checkoutAction({
      items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
      customerName: formData.get("customerName"),
      customerPhone: formData.get("customerPhone"),
      customerEmail: formData.get("customerEmail"),
      shippingAddress: formData.get("shippingAddress"),
      shippingCity: formData.get("shippingCity"),
      shippingPostalCode: formData.get("shippingPostalCode") || undefined,
      shippingCountry: "Morocco",
    });

    setIsSubmitting(false);

    if (!result.success) {
      setFormError(result.error);
      if (result.fieldErrors) setErrors(result.fieldErrors);
      toast(result.error, "error");
      return;
    }

    clearCart();
    router.push(`/order-confirmation/${result.data.orderId}`);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-[1fr_360px]" noValidate>
      <div className="flex flex-col gap-6 rounded-2xl border border-stone-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-stone-900">معلومات العميل</h2>

        <Field label="الاسم الكامل" name="customerName" errors={errors.customerName} required />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="رقم الهاتف" name="customerPhone" type="tel" errors={errors.customerPhone} required />
          <Field label="البريد الإلكتروني" name="customerEmail" type="email" errors={errors.customerEmail} required />
        </div>

        <h2 className="mt-4 text-lg font-semibold text-stone-900">عنوان التوصيل</h2>
        <Field label="العنوان" name="shippingAddress" errors={errors.shippingAddress} required />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="المدينة" name="shippingCity" errors={errors.shippingCity} required />
          <Field label="الرمز البريدي" name="shippingPostalCode" required={false} />
        </div>

        <div className="rounded-xl border border-stone-200 bg-stone-50 p-4">
          <p className="text-sm font-medium text-stone-800">طريقة الدفع</p>
          <p className="mt-1 text-sm text-stone-500">الدفع عند الاستلام (Cash on Delivery)</p>
        </div>

        {formError && <p className="text-sm text-red-600">{formError}</p>}
      </div>

      <div className="h-fit rounded-2xl border border-stone-200 bg-white p-6">
        <h2 className="mb-4 text-lg font-semibold text-stone-900">ملخص الطلب</h2>
        <ul className="mb-4 flex flex-col gap-2 text-sm text-stone-600">
          {items.map((i) => (
            <li key={i.productId} className="flex justify-between">
              <span>{i.name} × {i.quantity}</span>
              <span>{formatMoney(i.price * i.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="flex justify-between border-t border-stone-200 py-2 text-sm text-stone-600">
          <span>المجموع الفرعي</span>
          <span>{formatMoney(subtotal)}</span>
        </div>
        <div className="flex justify-between py-2 text-sm text-stone-600">
          <span>رسوم التوصيل</span>
          <span>{deliveryFee === 0 ? "مجاني" : formatMoney(deliveryFee)}</span>
        </div>
        <div className="mt-2 flex justify-between border-t border-stone-200 pt-3 text-base font-semibold text-stone-900">
          <span>المجموع الكلي</span>
          <span>{formatMoney(total)}</span>
        </div>
        <Button type="submit" disabled={isSubmitting} className="mt-6 w-full" size="lg">
          {isSubmitting ? "جارٍ تأكيد الطلب..." : "تأكيد الطلب"}
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  errors,
  required = true,
}: {
  label: string;
  name: string;
  type?: string;
  errors?: string[];
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-stone-700">
        {label}
      </label>
      <Input id={name} name={name} type={type} required={required} aria-invalid={!!errors?.length} />
      {errors?.map((err) => (
        <p key={err} className="mt-1 text-xs text-red-600">{err}</p>
      ))}
    </div>
  );
}
