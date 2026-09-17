"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createAddressAction } from "@/lib/actions/address-actions";
import { useToast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";

export function AddressForm() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    const result = await createAddressAction(new FormData(e.currentTarget));
    setIsSubmitting(false);

    if (result.success) {
      toast("تمت إضافة العنوان بنجاح");
      (e.target as HTMLFormElement).reset();
      router.refresh();
    } else {
      toast(result.error, "error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-2xl border border-stone-200 bg-white p-6 sm:grid-cols-2">
      <div>
        <label htmlFor="fullName" className="mb-1.5 block text-sm font-medium text-stone-700">الاسم الكامل</label>
        <Input id="fullName" name="fullName" required />
      </div>
      <div>
        <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-stone-700">رقم الهاتف</label>
        <Input id="phone" name="phone" type="tel" required />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="address" className="mb-1.5 block text-sm font-medium text-stone-700">العنوان</label>
        <Input id="address" name="address" required />
      </div>
      <div>
        <label htmlFor="city" className="mb-1.5 block text-sm font-medium text-stone-700">المدينة</label>
        <Input id="city" name="city" required />
      </div>
      <div>
        <label htmlFor="postalCode" className="mb-1.5 block text-sm font-medium text-stone-700">الرمز البريدي</label>
        <Input id="postalCode" name="postalCode" />
      </div>
      <label className="flex items-center gap-2 text-sm text-stone-700 sm:col-span-2">
        <input type="checkbox" name="isDefault" className="h-4 w-4 rounded border-stone-300 text-amber-700" />
        اجعله العنوان الافتراضي
      </label>
      <Button type="submit" disabled={isSubmitting} className="w-fit sm:col-span-2">
        {isSubmitting ? "جارٍ الحفظ..." : "إضافة العنوان"}
      </Button>
    </form>
  );
}
