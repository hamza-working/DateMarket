import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata: Metadata = { title: "استعادة كلمة المرور" };

export default function ForgotPasswordPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16">
      <h1 className="mb-1 text-2xl font-bold text-stone-900">نسيت كلمة المرور؟</h1>
      <p className="mb-6 text-sm text-stone-500">أدخل بريدك الإلكتروني وسنرسل لك رابط الاستعادة</p>
      <ForgotPasswordForm />
    </div>
  );
}
