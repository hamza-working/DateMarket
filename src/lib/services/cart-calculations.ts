import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from "@/lib/constants";

export type PricedLine = {
  productId: string;
  price: number; // السعر الحقيقي من قاعدة البيانات وقت الحساب
  quantity: number;
};

export type CartTotals = {
  subtotal: number;
  deliveryFee: number;
  total: number;
};

/**
 * يحسب مجاميع السلة اعتمادًا فقط على أسعار موثوقة (من الخادم).
 * دالة نقية بلا أي وصول لقاعدة البيانات — سهلة الاختبار.
 */
export function calculateCartTotals(lines: PricedLine[]): CartTotals {
  const subtotal = round2(
    lines.reduce((sum, line) => sum + line.price * line.quantity, 0)
  );
  const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0 ? 0 : DELIVERY_FEE;
  const total = round2(subtotal + deliveryFee);
  return { subtotal, deliveryFee, total };
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}
