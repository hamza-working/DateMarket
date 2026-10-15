import { z } from "zod";

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const productSchema = z.object({
  name: z.string().trim().min(2, "اسم المنتج قصير جدًا").max(120),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(slugRegex, "الرابط (slug) يجب أن يحتوي على حروف إنجليزية صغيرة وأرقام وشرطات فقط"),
  description: z.string().trim().min(10, "الوصف قصير جدًا").max(4000),
  price: z.coerce.number().positive("السعر يجب أن يكون أكبر من صفر"),
  stock: z.coerce.number().int().min(0, "المخزون لا يمكن أن يكون سالبًا"),
  weight: z.string().trim().min(1, "الوزن مطلوب").max(30),
  sizeGrams: z.preprocess(
    (v) => (v === "" || v === null || v === undefined ? undefined : v),
    z.coerce.number().int().positive("الحجم بالغرام يجب أن يكون أكبر من صفر").optional()
  ),
  packaging: z.enum(["POUCH", "BOX", "GIFT_BOX", "BULK"]).default("BOX"),
  image: z.string().trim().min(1, "الصورة الرئيسية مطلوبة"),
  images: z.array(z.string()).default([]),
  categoryId: z.string().trim().min(1, "التصنيف مطلوب"),
  featured: z.boolean().default(false),
  active: z.boolean().default(true),
});

export const categorySchema = z.object({
  name: z.string().trim().min(2).max(80),
  slug: z.string().trim().toLowerCase().regex(slugRegex),
  description: z.string().trim().max(1000).optional().or(z.literal("")),
  image: z.string().trim().optional().or(z.literal("")),
  originGroup: z.enum(["MOROCCAN", "INTERNATIONAL"]).default("MOROCCAN"),
  originRegion: z.string().trim().max(80).optional().or(z.literal("")),
  texture: z.enum(["SOFT", "SEMI_DRY", "DRY"]).optional().or(z.literal("")),
  sweetness: z.enum(["LOW", "MEDIUM", "HIGH"]).optional().or(z.literal("")),
});

export const productFiltersSchema = z.object({
  q: z.string().trim().optional(),
  category: z.string().trim().optional(),
  minPrice: z.coerce.number().nonnegative().optional(),
  maxPrice: z.coerce.number().positive().optional(),
  inStockOnly: z.coerce.boolean().optional(),
  sort: z
    .enum(["featured", "newest", "price_asc", "price_desc", "best_selling"])
    .default("featured"),
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().max(48).default(12),
  origin: z.enum(["MOROCCAN", "INTERNATIONAL"]).optional().catch(undefined),
  texture: z.enum(["SOFT", "SEMI_DRY", "DRY"]).optional().catch(undefined),
});

export type ProductInput = z.infer<typeof productSchema>;
export type CategoryInput = z.infer<typeof categorySchema>;
export type ProductFilters = z.infer<typeof productFiltersSchema>;
