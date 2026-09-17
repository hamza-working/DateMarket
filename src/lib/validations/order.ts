import { z } from "zod";

// العميل يرسل فقط productId + quantity. السعر والمخزون يُتحقق منهما دائمًا من الخادم.
export const cartItemInputSchema = z.object({
  productId: z.string().min(1),
  quantity: z.coerce.number().int().positive().max(999, "الكمية غير منطقية"),
});

export const checkoutSchema = z.object({
  items: z.array(cartItemInputSchema).min(1, "السلة فارغة"),
  customerName: z.string().trim().min(2, "الاسم الكامل مطلوب").max(120),
  customerPhone: z
    .string()
    .trim()
    .min(6, "رقم الهاتف غير صالح")
    .max(20),
  customerEmail: z.string().trim().toLowerCase().email("البريد الإلكتروني غير صالح"),
  shippingAddress: z.string().trim().min(5, "العنوان قصير جدًا").max(300),
  shippingCity: z.string().trim().min(2, "المدينة مطلوبة").max(80),
  shippingPostalCode: z.string().trim().max(20).optional().or(z.literal("")),
  shippingCountry: z.string().trim().min(2).max(80).default("Morocco"),
  saveAddress: z.boolean().optional().default(false),
});

export const addressSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(6).max(20),
  address: z.string().trim().min(5).max(300),
  city: z.string().trim().min(2).max(80),
  postalCode: z.string().trim().max(20).optional().or(z.literal("")),
  country: z.string().trim().min(2).max(80).default("Morocco"),
  isDefault: z.boolean().optional().default(false),
});

export const updateOrderStatusSchema = z.object({
  orderId: z.string().min(1),
  status: z.enum([
    "PENDING",
    "CONFIRMED",
    "PROCESSING",
    "SHIPPED",
    "DELIVERED",
    "CANCELLED",
  ]),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
export type AddressInput = z.infer<typeof addressSchema>;
