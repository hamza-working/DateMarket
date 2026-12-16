import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { db } from "@/lib/db";
import { getProducts } from "@/lib/services/product-service";
import { ProductCard } from "@/components/store/product-card";
import { JsonLd } from "@/components/seo/json-ld";
import { APP_URL } from "@/lib/site-config";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = await db.category.findUnique({ where: { slug } });
  if (!category) return { title: "تصنيف غير موجود" };
  return {
    title: category.name,
    description: category.description ?? undefined,
    alternates: { canonical: `/categories/${category.slug}` },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = await db.category.findUnique({ where: { slug } });
  if (!category) notFound();

  const { items, total } = await getProducts({ category: slug, pageSize: 48 });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "DateMarket", item: APP_URL },
            { "@type": "ListItem", position: 2, name: category.name, item: `${APP_URL}/categories/${category.slug}` },
          ],
        }}
      />
      <h1 className="font-display mb-2 text-3xl font-semibold text-brand-900">{category.name}</h1>
      {category.description && <p className="mb-6 text-stone-600">{category.description}</p>}
      <p className="mb-6 text-sm text-stone-500">{total} منتج</p>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 p-16 text-center text-stone-500">
          لا توجد منتجات في هذا التصنيف حاليًا.
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 xl:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
