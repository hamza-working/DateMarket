"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/store/cart-context";
import { Button } from "@/components/ui/button";
import { formatMoney } from "@/lib/utils/money";
import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from "@/lib/constants";

export default function CartPage() {
  const { items, updateQuantity, removeItem, clearCart, subtotal } = useCart();

  const deliveryFee = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = subtotal + deliveryFee;

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 py-24 text-center">
        <ShoppingBag className="h-14 w-14 text-stone-300" />
        <h1 className="text-2xl font-semibold text-stone-900">سلتك فارغة</h1>
        <p className="text-stone-500">أضف بعض التمور المغربية اللذيذة لتبدأ التسوق.</p>
        <Link href="/shop">
          <Button>تصفح المتجر</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold text-stone-900">سلة التسوق</h1>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="flex flex-col divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-white">
          {items.map((item) => (
            <div key={item.productId} className="flex items-center gap-4 p-4">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-stone-100">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>
              <div className="flex-1">
                <Link href={`/products/${item.slug}`} className="font-medium text-stone-900 hover:text-amber-800">
                  {item.name}
                </Link>
                <p className="text-sm text-stone-500">{item.weight}</p>
                <p className="mt-1 font-semibold text-amber-800">{formatMoney(item.price)}</p>
              </div>
              <div className="flex items-center rounded-full border border-stone-300">
                <button
                  aria-label="إنقاص الكمية"
                  onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                  className="flex h-9 w-9 items-center justify-center text-stone-600 hover:text-amber-800"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center text-sm">{item.quantity}</span>
                <button
                  aria-label="زيادة الكمية"
                  disabled={item.quantity >= item.maxStock}
                  onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                  className="flex h-9 w-9 items-center justify-center text-stone-600 hover:text-amber-800 disabled:opacity-40"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button
                aria-label="إزالة من السلة"
                onClick={() => removeItem(item.productId)}
                className="p-2 text-stone-400 hover:text-red-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
          <div className="p-4">
            <button onClick={clearCart} className="text-sm text-stone-500 hover:text-red-600">
              إفراغ السلة
            </button>
          </div>
        </div>

        <div className="h-fit rounded-2xl border border-stone-200 bg-white p-6">
          <h2 className="mb-4 text-lg font-semibold text-stone-900">ملخص الطلب</h2>
          <div className="flex justify-between py-2 text-sm text-stone-600">
            <span>المجموع الفرعي</span>
            <span>{formatMoney(subtotal)}</span>
          </div>
          <div className="flex justify-between py-2 text-sm text-stone-600">
            <span>رسوم التوصيل</span>
            <span>{deliveryFee === 0 ? "مجاني" : formatMoney(deliveryFee)}</span>
          </div>
          <div className="mt-2 flex justify-between border-t border-stone-200 pt-3 text-base font-semibold text-stone-900">
            <span>المجموع الكلي</span>
            <span>{formatMoney(total)}</span>
          </div>
          <Link href="/checkout">
            <Button className="mt-6 w-full" size="lg">إتمام الشراء</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
