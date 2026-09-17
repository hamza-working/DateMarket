"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { registerAction } from "@/lib/actions/auth-actions";

export function RegisterForm() {
  const router = useRouter();
  const [error, setError] = React.useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string[]>>({});
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    setIsSubmitting(true);
    const result = await registerAction(new FormData(e.currentTarget));
    setIsSubmitting(false);

    if (!result.success) {
      setError(result.error);
      if (result.fieldErrors) setFieldErrors(result.fieldErrors);
      return;
    }
    router.push("/account");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-stone-700">الاسم الكامل</label>
        <Input id="name" name="name" required autoComplete="name" />
        {fieldErrors.name?.map((e) => <p key={e} className="mt-1 text-xs text-red-600">{e}</p>)}
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-stone-700">البريد الإلكتروني</label>
        <Input id="email" name="email" type="email" required autoComplete="email" />
        {fieldErrors.email?.map((e) => <p key={e} className="mt-1 text-xs text-red-600">{e}</p>)}
      </div>
      <div>
        <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-stone-700">رقم الهاتف (اختياري)</label>
        <Input id="phone" name="phone" type="tel" autoComplete="tel" />
      </div>
      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-stone-700">كلمة المرور</label>
        <Input id="password" name="password" type="password" required autoComplete="new-password" />
        {fieldErrors.password?.map((e) => <p key={e} className="mt-1 text-xs text-red-600">{e}</p>)}
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <Button type="submit" disabled={isSubmitting} className="mt-2">
        {isSubmitting ? "جارٍ الإنشاء..." : "إنشاء حساب"}
      </Button>
    </form>
  );
}
