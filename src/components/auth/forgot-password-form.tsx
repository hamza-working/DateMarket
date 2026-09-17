"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { requestPasswordResetAction } from "@/lib/actions/password-reset-actions";

export function ForgotPasswordForm() {
  const [sent, setSent] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    await requestPasswordResetAction(new FormData(e.currentTarget));
    setIsSubmitting(false);
    setSent(true);
  }

  if (sent) {
    return (
      <p className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">
        إذا كان البريد الإلكتروني مسجلًا لدينا، ستصلك رسالة تحتوي على رابط لإعادة تعيين كلمة المرور.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-stone-700">
          البريد الإلكتروني
        </label>
        <Input id="email" name="email" type="email" required autoComplete="email" />
      </div>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "جارٍ الإرسال..." : "إرسال رابط الاستعادة"}
      </Button>
    </form>
  );
}
