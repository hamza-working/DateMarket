"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createCategoryAction, deleteCategoryAction } from "@/lib/actions/admin-category-actions";
import { useToast } from "@/components/ui/toast";

type Category = { id: string; name: string; slug: string; _count: { products: number } };

export function CategoriesManager({ categories }: { categories: Category[] }) {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  async function handleCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    const result = await createCategoryAction(new FormData(e.currentTarget));
    setIsSubmitting(false);

    if (result.success) {
      toast("تم إنشاء التصنيف");
      (e.target as HTMLFormElement).reset();
      router.refresh();
    } else {
      toast(result.error, "error");
    }
  }

  async function handleDelete(id: string, name: string) {
    if (!confirm(`هل أنت متأكد من حذف تصنيف "${name}"؟`)) return;
    const result = await deleteCategoryAction(id);
    if (result.success) {
      toast("تم حذف التصنيف");
      router.refresh();
    } else {
      toast(result.error, "error");
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
        <table className="w-full text-sm">
          <thead className="border-b border-stone-200 bg-stone-50 text-stone-500">
            <tr>
              <th className="p-4 text-start">الاسم</th>
              <th className="p-4 text-start">الرابط</th>
              <th className="p-4 text-start">عدد المنتجات</th>
              <th className="p-4 text-start">إجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {categories.map((c) => (
              <tr key={c.id}>
                <td className="p-4 font-medium text-stone-900">{c.name}</td>
                <td className="p-4 text-stone-500">{c.slug}</td>
                <td className="p-4 text-stone-500">{c._count.products}</td>
                <td className="p-4">
                  <button onClick={() => handleDelete(c.id, c.name)} className="text-stone-400 hover:text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <form onSubmit={handleCreate} className="h-fit rounded-2xl border border-stone-200 bg-white p-6">
        <h2 className="mb-4 text-lg font-semibold text-stone-900">تصنيف جديد</h2>
        <div className="mb-4">
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-stone-700">الاسم</label>
          <Input id="name" name="name" required placeholder="مجدول" />
        </div>
        <div className="mb-4">
          <label htmlFor="slug" className="mb-1.5 block text-sm font-medium text-stone-700">الرابط (slug)</label>
          <Input id="slug" name="slug" required placeholder="medjool" />
        </div>
        <div className="mb-4">
          <label htmlFor="description" className="mb-1.5 block text-sm font-medium text-stone-700">الوصف (اختياري)</label>
          <Input id="description" name="description" />
        </div>
                <div className="mb-4">
          <label htmlFor="originGroup" className="mb-1.5 block text-sm font-medium text-stone-700">المجموعة</label>
          <select id="originGroup" name="originGroup" className="h-11 w-full rounded-lg border border-stone-300 px-3 text-sm">
            <option value="MOROCCAN">تمور مغربية</option>
            <option value="INTERNATIONAL">تمور دولية</option>
          </select>
        </div>
        <div className="mb-4">
          <label htmlFor="originRegion" className="mb-1.5 block text-sm font-medium text-stone-700">منطقة المنشأ (اختياري)</label>
          <Input id="originRegion" name="originRegion" />
        </div>
        <div className="mb-4">
          <label htmlFor="texture" className="mb-1.5 block text-sm font-medium text-stone-700">القوام</label>
          <select id="texture" name="texture" className="h-11 w-full rounded-lg border border-stone-300 px-3 text-sm">
            <option value="">غير محدد</option>
            <option value="SOFT">طرية</option>
            <option value="SEMI_DRY">شبه جافة</option>
            <option value="DRY">جافة</option>
          </select>
        </div>
        <div className="mb-4">
          <label htmlFor="sweetness" className="mb-1.5 block text-sm font-medium text-stone-700">درجة الحلاوة</label>
          <select id="sweetness" name="sweetness" className="h-11 w-full rounded-lg border border-stone-300 px-3 text-sm">
            <option value="">غير محدد</option>
            <option value="LOW">خفيفة</option>
            <option value="MEDIUM">متوسطة</option>
            <option value="HIGH">عالية</option>
          </select>
        </div>
        <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "جارٍ الإنشاء..." : "إنشاء"}</Button>
      </form>
    </div>
  );
}
