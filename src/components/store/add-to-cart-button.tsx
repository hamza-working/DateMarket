"use client";

import * as React from "react";
import { ShoppingCart } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { useCart, type CartItem } from "./cart-context";
import { useToast } from "@/components/ui/toast";

export function AddToCartButton({
  product,
  quantity = 1,
  disabled,
  size = "default",
  labels,
}: {
  product: Omit<CartItem, "quantity">;
  quantity?: number;
  disabled?: boolean;
  size?: ButtonProps["size"];
  /** Localised strings. `added` may contain a {name} placeholder. */
  labels?: { add: string; outOfStock: string; added: string };
}) {
  const text = labels ?? {
    add: "أضف إلى السلة",
    outOfStock: "غير متوفر",
    added: "تمت إضافة «{name}» إلى السلة",
  };
  const { addItem } = useCart();
  const { toast } = useToast();

  return (
    <Button
      type="button"
      size={size}
      disabled={disabled}
      onClick={() => {
        addItem(product, quantity);
        toast(text.added.replace("{name}", product.name));
      }}
      className="w-full"
    >
      <ShoppingCart className="h-4 w-4 shrink-0" aria-hidden="true" />
      {disabled ? text.outOfStock : text.add}
    </Button>
  );
}
