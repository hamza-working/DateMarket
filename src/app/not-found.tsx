import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-6xl font-bold text-brand-800">404</h1>
      <h2 className="text-xl font-semibold text-stone-900">الصفحة غير موجودة</h2>
      <p className="text-stone-500">عذرًا، الصفحة اللي كتبحث عليها ماكاينتش أو تم نقلها.</p>
      <Link href="/"><Button>العودة للرئيسية</Button></Link>
    </div>
  );
}
