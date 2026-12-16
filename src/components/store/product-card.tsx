import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatMoney, toNumber } from "@/lib/utils/money";
import { getDictionary } from "@/i18n/get-dictionary";
import { getLocale } from "@/i18n/get-locale";
import { intlLocales } from "@/i18n/config";
import { AddToCartButton } from "./add-to-cart-button";

export type ProductCardData = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number | string | { toString(): string };
  weight: string;
  stock: number;
  image: string;
  rating?: number | string | { toString(): string } | null;
  category?: { name: string } | null;
};

export async function ProductCard({ product }: { product: ProductCardData }) {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const inStock = product.stock > 0;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/5] overflow-hidden bg-brand-50"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={product.image}
          alt=""
          fill
          sizes="(min-width: 1280px) 22vw, (min-width: 640px) 30vw, 46vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {!inStock && (
          <span className="absolute end-3 top-3">
            <Badge variant="danger">{dict.products.outOfStock}</Badge>
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        {product.category && (
          <p className="text-xs font-semibold tracking-wide text-gold-600">{product.category.name}</p>
        )}
        <h3 className="line-clamp-1 text-base font-semibold text-brand-900">
          <Link href={`/products/${product.slug}`} className="hover:text-brand-600">
            {product.name}
          </Link>
        </h3>
        <p className="line-clamp-2 text-sm text-stone-600">{product.description}</p>
        <div className="mt-1 flex items-center justify-between text-sm text-stone-600">
          <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-800" dir="ltr">
            {product.weight}
          </span>
          {product.rating ? (
            <span className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-gold-500 text-gold-500" aria-hidden="true" />
              {toNumber(product.rating).toFixed(1)}
            </span>
          ) : null}
        </div>
        <p className="mt-1 text-lg font-semibold text-brand-800">
          {formatMoney(product.price, intlLocales[locale])}
        </p>
        <div className="mt-auto pt-2">
          <AddToCartButton
            product={{
              productId: product.id,
              name: product.name,
              slug: product.slug,
              image: product.image,
              price: toNumber(product.price),
              weight: product.weight,
              maxStock: product.stock,
            }}
            disabled={!inStock}
            size="sm"
            labels={{
              add: dict.products.addToCart,
              outOfStock: dict.products.outOfStock,
              added: dict.products.addedToCart,
            }}
          />
        </div>
      </div>
    </article>
  );
}
