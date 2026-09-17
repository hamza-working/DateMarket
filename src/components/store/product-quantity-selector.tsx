"use client";

import * as React from "react";
import { Minus, Plus } from "lucide-react";
import { AddToCartButton } from "@/components/store/add-to-cart-button";

export function ProductQuantitySelector({
  product,
}: {
  product: {
    productId: string;
    name: string;
    slug: string;
    image: string;
    price: number;
    weight: string;
    maxStock: number;
  };
}) {
  const [quantity, setQuantity] = React.useState(1);
  const inStock = product.maxStock > 0;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-stone-700">الكمية</span>
        <div className="flex items-center rounded-full border border-stone-300">
          <button
            type="button"
            aria-label="إنقاص الكمية"
            disabled={!inStock}
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="flex h-10 w-10 items-center justify-center text-stone-600 hover:text-amber-800 disabled:opacity-40"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-10 text-center text-sm font-medium" aria-live="polite">
            {quantity}
          </span>
          <button
            type="button"
            aria-label="زيادة الكمية"
            disabled={!inStock}
            onClick={() => setQuantity((q) => Math.min(product.maxStock, q + 1))}
            className="flex h-10 w-10 items-center justify-center text-stone-600 hover:text-amber-800 disabled:opacity-40"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>
      <AddToCartButton product={product} quantity={quantity} disabled={!inStock} size="lg" />
    </div>
  );
}
