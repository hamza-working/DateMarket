import Link from "next/link";
import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = { title: "إنشاء حساب" };

export default function RegisterPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16">
      <h1 className="mb-1 text-2xl font-bold text-stone-900">إنشاء حساب جديد</h1>
      <p className="mb-6 text-sm text-stone-500">انضم إلى DateMarket وابدأ التسوق</p>
      <RegisterForm />
      <p className="mt-6 text-center text-sm text-stone-500">
        لديك حساب بالفعل؟{" "}
        <Link href="/login" className="font-medium text-amber-800 hover:underline">
          تسجيل الدخول
        </Link>
      </p>
    </div>
  );
}
