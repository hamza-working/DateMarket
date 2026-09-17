import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatMoney, toNumber } from "@/lib/utils/money";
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
};

export function ProductCard({ product }: { product: ProductCardData }) {
  const inStock = product.stock > 0;
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg">
      <Link href={`/products/${product.slug}`} className="relative block aspect-square overflow-hidden bg-stone-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {!inStock && (
          <span className="absolute end-3 top-3">
            <Badge variant="danger">غير متوفر</Badge>
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <Link href={`/products/${product.slug}`} className="line-clamp-1 font-medium text-stone-900 hover:text-amber-800">
          {product.name}
        </Link>
        <p className="line-clamp-2 text-sm text-stone-500">{product.description}</p>
        <div className="mt-1 flex items-center justify-between text-sm text-stone-500">
          <span>{product.weight}</span>
          {product.rating ? (
            <span className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
              {toNumber(product.rating).toFixed(1)}
            </span>
          ) : null}
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-lg font-semibold text-amber-800">{formatMoney(product.price)}</span>
        </div>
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
        />
      </div>
    </div>
  );
}
