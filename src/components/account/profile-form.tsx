"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { updateProfileAction } from "@/lib/actions/profile-actions";
import { useToast } from "@/components/ui/toast";

export function ProfileForm({ name, email, phone }: { name: string; email: string; phone: string | null }) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    const result = await updateProfileAction(new FormData(e.currentTarget));
    setIsSubmitting(false);
    toast(result.success ? "تم تحديث الملف الشخصي" : result.error, result.success ? "success" : "error");
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-md flex-col gap-4">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-stone-700">الاسم الكامل</label>
        <Input id="name" name="name" defaultValue={name} required />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-stone-700">البريد الإلكتروني</label>
        <Input value={email} disabled />
        <p className="mt-1 text-xs text-stone-400">لا يمكن تغيير البريد الإلكتروني حاليًا</p>
      </div>
      <div>
        <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-stone-700">رقم الهاتف</label>
        <Input id="phone" name="phone" type="tel" defaultValue={phone ?? ""} />
      </div>
      <Button type="submit" disabled={isSubmitting} className="w-fit">
        {isSubmitting ? "جارٍ الحفظ..." : "حفظ التغييرات"}
      </Button>
    </form>
  );
}
