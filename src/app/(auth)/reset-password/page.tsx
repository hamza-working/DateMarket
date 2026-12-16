import Link from "next/link";
import type { Metadata } from "next";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export const metadata: Metadata = { title: "إعادة تعيين كلمة المرور" };

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  if (!token) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center text-stone-600">
        رابط إعادة التعيين غير صالح. الرجاء طلب رابط جديد من صفحة{" "}
        <Link href="/forgot-password" className="text-brand-800 hover:underline">استعادة كلمة المرور</Link>.
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16">
      <h1 className="mb-6 text-2xl font-bold text-stone-900">إعادة تعيين كلمة المرور</h1>
      <ResetPasswordForm token={token} />
    </div>
  );
}
