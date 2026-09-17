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
}: {
  product: Omit<CartItem, "quantity">;
  quantity?: number;
  disabled?: boolean;
  size?: ButtonProps["size"];
}) {
  const { addItem } = useCart();
  const { toast } = useToast();

  return (
    <Button
      type="button"
      size={size}
      disabled={disabled}
      onClick={() => {
        addItem(product, quantity);
        toast(`تمت إضافة "${product.name}" إلى السلة`);
      }}
      className="w-full"
    >
      <ShoppingCart className="h-4 w-4" />
      {disabled ? "غير متوفر" : "أضف إلى السلة"}
    </Button>
  );
}
