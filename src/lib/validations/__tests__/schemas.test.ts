import { describe, it, expect } from "vitest";
import { registerSchema, loginSchema } from "../auth";
import { productSchema } from "../product";
import { checkoutSchema, cartItemInputSchema } from "../order";

describe("registerSchema", () => {
  it("يرفض كلمة مرور قصيرة", () => {
    const result = registerSchema.safeParse({
      name: "أحمد",
      email: "test@example.com",
      password: "123",
    });
    expect(result.success).toBe(false);
  });

  it("يرفض كلمة مرور بدون أرقام", () => {
    const result = registerSchema.safeParse({
      name: "أحمد",
      email: "test@example.com",
      password: "abcdefgh",
    });
    expect(result.success).toBe(false);
  });

  it("يقبل بيانات صحيحة", () => {
    const result = registerSchema.safeParse({
      name: "أحمد العلوي",
      email: "ahmed@example.com",
      password: "Passw0rd123",
    });
    expect(result.success).toBe(true);
  });

  it("يحوّل البريد الإلكتروني لحروف صغيرة", () => {
    const result = registerSchema.safeParse({
      name: "أحمد",
      email: "TEST@EXAMPLE.COM",
      password: "Passw0rd123",
    });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.email).toBe("test@example.com");
  });
});

describe("loginSchema", () => {
  it("يرفض بريدًا إلكترونيًا غير صالح", () => {
    const result = loginSchema.safeParse({ email: "not-an-email", password: "x" });
    expect(result.success).toBe(false);
  });
});

describe("productSchema", () => {
  it("يرفض سعرًا سالبًا أو صفرًا", () => {
    const result = productSchema.safeParse({
      name: "تمر مجدول",
      slug: "medjool",
      description: "وصف كافٍ للمنتج هنا لتجاوز الحد الأدنى",
      price: 0,
      stock: 10,
      weight: "500g",
      image: "https://example.com/img.jpg",
      categoryId: "cat_1",
    });
    expect(result.success).toBe(false);
  });

  it("يرفض مخزونًا سالبًا", () => {
    const result = productSchema.safeParse({
      name: "تمر مجدول",
      slug: "medjool",
      description: "وصف كافٍ للمنتج هنا لتجاوز الحد الأدنى",
      price: 50,
      stock: -5,
      weight: "500g",
      image: "https://example.com/img.jpg",
      categoryId: "cat_1",
    });
    expect(result.success).toBe(false);
  });

  it("يرفض slug يحتوي على أحرف كبيرة أو مسافات", () => {
    const result = productSchema.safeParse({
      name: "تمر مجدول",
      slug: "Medjool Premium",
      description: "وصف كافٍ للمنتج هنا لتجاوز الحد الأدنى",
      price: 50,
      stock: 5,
      weight: "500g",
      image: "https://example.com/img.jpg",
      categoryId: "cat_1",
    });
    expect(result.success).toBe(false);
  });
});

describe("checkoutSchema", () => {
  it("يرفض سلة فارغة", () => {
    const result = checkoutSchema.safeParse({
      items: [],
      customerName: "أحمد",
      customerPhone: "0600000000",
      customerEmail: "a@b.com",
      shippingAddress: "شارع محمد الخامس",
      shippingCity: "الدار البيضاء",
    });
    expect(result.success).toBe(false);
  });

  it("يرفض كمية سالبة أو صفرًا فعنصر السلة", () => {
    const result = cartItemInputSchema.safeParse({ productId: "p1", quantity: 0 });
    expect(result.success).toBe(false);
  });

  it("يقبل بيانات دفع صحيحة", () => {
    const result = checkoutSchema.safeParse({
      items: [{ productId: "p1", quantity: 2 }],
      customerName: "أحمد العلوي",
      customerPhone: "0600000000",
      customerEmail: "ahmed@example.com",
      shippingAddress: "شارع محمد الخامس، رقم 12",
      shippingCity: "الدار البيضاء",
    });
    expect(result.success).toBe(true);
  });
});
