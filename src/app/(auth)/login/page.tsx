import Link from "next/link";
import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = { title: "تسجيل الدخول" };

export default function LoginPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16">
      <h1 className="mb-1 text-2xl font-bold text-stone-900">تسجيل الدخول</h1>
      <p className="mb-6 text-sm text-stone-500">مرحبًا بعودتك إلى DateMarket</p>
      <LoginForm />
      <p className="mt-6 text-center text-sm text-stone-500">
        ليس لديك حساب؟{" "}
        <Link href="/register" className="font-medium text-brand-800 hover:underline">
          إنشاء حساب جديد
        </Link>
      </p>
    </div>
  );
}
