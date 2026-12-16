"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

type Category = { id: string; name: string; slug: string };

export function ShopFilters({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="relative">
        <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
        <Input
          defaultValue={searchParams.get("q") ?? ""}
          placeholder="ابحث عن منتج..."
          className="ps-9"
          onChange={(e) => updateParam("q", e.target.value)}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-stone-700">التصنيف</label>
        <select
          className="h-11 w-full rounded-lg border border-stone-300 bg-white px-3 text-sm"
          defaultValue={searchParams.get("category") ?? ""}
          onChange={(e) => updateParam("category", e.target.value)}
        >
          <option value="">كل التصنيفات</option>
          {categories.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-2 block text-sm font-medium text-stone-700">السعر الأدنى</label>
          <Input
            type="number"
            min={0}
            defaultValue={searchParams.get("minPrice") ?? ""}
            onChange={(e) => updateParam("minPrice", e.target.value)}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-stone-700">السعر الأقصى</label>
          <Input
            type="number"
            min={0}
            defaultValue={searchParams.get("maxPrice") ?? ""}
            onChange={(e) => updateParam("maxPrice", e.target.value)}
          />
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm text-stone-700">
        <input
          type="checkbox"
          defaultChecked={searchParams.get("inStockOnly") === "true"}
          onChange={(e) => updateParam("inStockOnly", e.target.checked ? "true" : "")}
          className="h-4 w-4 rounded border-stone-300 text-brand-700 focus:ring-brand-600"
        />
        المتوفر فقط
      </label>
      <div>
        <label className="mb-2 block text-sm font-medium text-stone-700">المجموعة</label>
        <select
          className="h-11 w-full rounded-lg border border-stone-300 bg-white px-3 text-sm"
          defaultValue={searchParams.get("origin") ?? ""}
          onChange={(e) => updateParam("origin", e.target.value)}
        >
          <option value="">الكل</option>
          <option value="MOROCCAN">تمور مغربية</option>
          <option value="INTERNATIONAL">تمور دولية</option>
        </select>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-stone-700">القوام</label>
        <select
          className="h-11 w-full rounded-lg border border-stone-300 bg-white px-3 text-sm"
          defaultValue={searchParams.get("texture") ?? ""}
          onChange={(e) => updateParam("texture", e.target.value)}
        >
          <option value="">الكل</option>
          <option value="SOFT">طرية</option>
          <option value="SEMI_DRY">شبه جافة</option>
          <option value="DRY">جافة</option>
        </select>
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-stone-700">الترتيب</label>
        <select
          className="h-11 w-full rounded-lg border border-stone-300 bg-white px-3 text-sm"
          defaultValue={searchParams.get("sort") ?? "featured"}
          onChange={(e) => updateParam("sort", e.target.value)}
        >
          <option value="featured">مميز</option>
          <option value="newest">الأحدث</option>
          <option value="price_asc">السعر: من الأقل للأعلى</option>
          <option value="price_desc">السعر: من الأعلى للأقل</option>
          <option value="best_selling">الأكثر مبيعًا</option>
        </select>
      </div>
    </div>
  );
}
