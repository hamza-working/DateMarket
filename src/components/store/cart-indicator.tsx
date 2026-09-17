"use client";

import { useCart } from "./cart-context";

export function CartIndicator() {
  const { itemCount } = useCart();
  if (itemCount === 0) return null;
  return (
    <span className="absolute -end-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-700 text-[11px] font-semibold text-white">
      {itemCount > 99 ? "99+" : itemCount}
    </span>
  );
}
