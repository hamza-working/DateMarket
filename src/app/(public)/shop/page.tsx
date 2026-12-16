import { getProducts, getCategories } from "@/lib/services/product-service";
import { productFiltersSchema } from "@/lib/validations/product";
import { ProductCard } from "@/components/store/product-card";
import { ShopFilters } from "@/components/store/shop-filters";
import { Pagination } from "@/components/store/pagination";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "المتجر",
  description: "تسوّق التمور المغربية وأصنافاً دولية مختارة، مع الدفع عند الاستلام.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const rawParams = await searchParams;
  const filters = productFiltersSchema.parse(rawParams);

  const [{ items, total, totalPages, page }, categories] = await Promise.all([
    getProducts(filters),
    getCategories(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display mb-8 text-3xl font-semibold text-brand-900">المتجر</h1>

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="rounded-2xl border border-stone-200 bg-white p-5 h-fit lg:sticky lg:top-24">
          <ShopFilters categories={categories} />
        </aside>

        <div>
          <p className="mb-4 text-sm text-stone-500">{total} منتج</p>

          {items.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-stone-300 p-16 text-center text-stone-500">
              لم يتم العثور على منتجات مطابقة لبحثك.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 xl:grid-cols-4">
              {items.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}

          <Pagination page={page} totalPages={totalPages} searchParams={rawParams} />
        </div>
      </div>
    </div>
  );
}
