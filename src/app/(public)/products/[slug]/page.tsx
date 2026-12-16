import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProductBySlug, getRelatedProducts } from "@/lib/services/product-service";
import { ProductCard } from "@/components/store/product-card";
import { ProductQuantitySelector } from "@/components/store/product-quantity-selector";
import { Badge } from "@/components/ui/badge";
import { formatMoney, toNumber } from "@/lib/utils/money";
import { getVariants } from "@/lib/services/product-service";
import { JsonLd } from "@/components/seo/json-ld";
import { APP_URL } from "@/lib/site-config";
import {ORIGIN_GROUP_LABELS, TEXTURE_LABELS, SWEETNESS_LABELS, PACKAGING_LABELS,} from "@/lib/constants";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "المنتج غير موجود" };

  return {
    title: product.name,
    description: product.description.slice(0, 160),
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: product.name,
      description: product.description.slice(0, 160),
      url: `/products/${product.slug}`,
      images: [product.image],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product || !product.active) notFound();

  const related = await getRelatedProducts(product.categoryId, product.id);
  const variants = await getVariants(product.categoryId);
  const gallery = [product.image, ...product.images].filter(Boolean);
  const inStock = product.stock > 0;

  const absolute = (src: string) => (src.startsWith("/") ? `${APP_URL}${src}` : src);
  const productUrl = `${APP_URL}/products/${product.slug}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: gallery.map(absolute),
    url: productUrl,
    brand: { "@type": "Brand", name: "DateMarket" },
    category: product.category.name,
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "MAD",
      price: toNumber(product.price),
      availability: inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
  };

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "DateMarket", item: APP_URL },
      { "@type": "ListItem", position: 2, name: product.category.name, item: `${APP_URL}/categories/${product.category.slug}` },
      { "@type": "ListItem", position: 3, name: product.name, item: productUrl },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={structuredData} />
      <JsonLd data={breadcrumbs} />

      <nav className="mb-6 text-sm text-stone-500" aria-label="مسار التصفح">
        <Link href="/shop" className="hover:text-brand-800">المتجر</Link>
        <span className="mx-2">/</span>
        <Link href={`/categories/${product.category.slug}`} className="hover:text-brand-800">
          {product.category.name}
        </Link>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-stone-100">
            <Image src={gallery[0]} alt={product.name} fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
          </div>
          {gallery.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {gallery.slice(1).map((img, i) => (
                <div key={i} className="relative aspect-square overflow-hidden rounded-xl bg-stone-100">
                  <Image src={img} alt={`${product.name} ${i + 2}`} fill sizes="140px" className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-5">
          <div>
            <Badge variant="neutral">{product.category.name}</Badge>
            <h1 className="mt-3 text-3xl font-bold text-stone-900">{product.name}</h1>
          </div>

          <p className="text-3xl font-semibold text-brand-800">{formatMoney(product.price)}</p>
          {variants.length > 1 && (
            <div>
              <p className="mb-2 text-sm font-medium text-stone-700">الأحجام المتاحة</p>
              <div className="flex flex-wrap gap-2">
                {variants.map((v) => (
                  <Link
                    key={v.id}
                    href={`/products/${v.slug}`}
                    aria-current={v.id === product.id ? "page" : undefined}
                    className={
                      v.id === product.id
                        ? "rounded-full border-2 border-brand-700 bg-brand-50 px-4 py-2 text-sm font-medium text-brand-800"
                        : "rounded-full border border-stone-300 px-4 py-2 text-sm text-stone-700 hover:border-brand-600"
                    }
                  >
                    {v.weight} · {formatMoney(v.price)}
                    {v.stock === 0 ? " (غير متوفر)" : ""}
                  </Link>
                ))}
              </div>
          
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            <Badge variant="neutral">{ORIGIN_GROUP_LABELS[product.category.originGroup]}</Badge>
            {product.category.originRegion && <Badge variant="neutral">{product.category.originRegion}</Badge>}
            {product.category.texture && <Badge variant="neutral">{TEXTURE_LABELS[product.category.texture]}</Badge>}
            {product.category.sweetness && <Badge variant="neutral">{SWEETNESS_LABELS[product.category.sweetness]}</Badge>}
            <Badge variant="neutral">{PACKAGING_LABELS[product.packaging]}</Badge>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-stone-500">الوزن: {product.weight}</span>
            <span className="text-stone-300">|</span>
            {inStock ? (
              <Badge variant="success">متوفر ({product.stock})</Badge>
            ) : (
              <Badge variant="danger">غير متوفر</Badge>
            )}
          </div>

          <p className="leading-relaxed text-stone-600">{product.description}</p>

          <ProductQuantitySelector
            product={{
              productId: product.id,
              name: product.name,
              slug: product.slug,
              image: product.image,
              price: toNumber(product.price),
              weight: product.weight,
              maxStock: product.stock,
            }}
          />
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-bold text-stone-900">منتجات ذات صلة</h2>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <section className="mt-16 border-t border-stone-200 pt-10">
        <h2 className="mb-4 text-2xl font-bold text-stone-900">التقييمات</h2>
        <p className="text-stone-500">لا توجد تقييمات بعد لهذا المنتج. سيتم تفعيل خاصية التقييمات قريبًا.</p>
      </section>
    </div>
  );
}
