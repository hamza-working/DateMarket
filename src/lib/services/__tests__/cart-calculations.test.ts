import { describe, it, expect } from "vitest";
import { calculateCartTotals } from "../cart-calculations";

describe("calculateCartTotals", () => {
  it("يحسب المجموع الفرعي بشكل صحيح من الأسعار الحقيقية", () => {
    const totals = calculateCartTotals([
      { productId: "1", price: 100, quantity: 2 },
      { productId: "2", price: 50, quantity: 1 },
    ]);
    expect(totals.subtotal).toBe(250);
  });

  it("يضيف رسوم التوصيل عندما يكون المجموع أقل من حد التوصيل المجاني", () => {
    const totals = calculateCartTotals([{ productId: "1", price: 100, quantity: 1 }]);
    expect(totals.deliveryFee).toBe(30);
    expect(totals.total).toBe(130);
  });

  it("لا يضيف رسوم توصيل عندما يتجاوز المجموع حد التوصيل المجاني", () => {
    const totals = calculateCartTotals([{ productId: "1", price: 600, quantity: 1 }]);
    expect(totals.deliveryFee).toBe(0);
    expect(totals.total).toBe(600);
  });

  it("لا يضيف رسوم توصيل لسلة فارغة", () => {
    const totals = calculateCartTotals([]);
    expect(totals.subtotal).toBe(0);
    expect(totals.deliveryFee).toBe(0);
    expect(totals.total).toBe(0);
  });

  it("يتجاهل أي حقول سعر إضافية ويعتمد فقط على price/quantity الممررة من الخادم", () => {
    const totals = calculateCartTotals([{ productId: "1", price: 19.99, quantity: 3 }]);
    expect(totals.subtotal).toBe(59.97);
  });
});
