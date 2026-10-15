"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/guards";
import { categorySchema } from "@/lib/validations/product";
import type { ActionResult } from "./auth-actions";

export async function createCategoryAction(formData: FormData): Promise<ActionResult> {
  await requireAdmin();

  const parsed = categorySchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug"),
    description: formData.get("description") || undefined,
    image: formData.get("image") || undefined,
    originGroup: formData.get("originGroup") || undefined,
    originRegion: formData.get("originRegion") || undefined,
    texture: formData.get("texture") || undefined,
    sweetness: formData.get("sweetness") || undefined,
  });

  if (!parsed.success) {
    return {
      success: false,
      error: "الرجاء التحقق من البيانات",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const existing = await db.category.findUnique({ where: { slug: parsed.data.slug } });
  if (existing) return { success: false, error: "هذا الرابط (slug) مستخدم بالفعل" };

  await db.category.create({
    data: {
      name: parsed.data.name,
      slug: parsed.data.slug,
      description: parsed.data.description || null,
      image: parsed.data.image || null,
      originGroup: parsed.data.originGroup,
      originRegion: parsed.data.originRegion || null,
      texture: parsed.data.texture || null,
      sweetness: parsed.data.sweetness || null,
    },
  });

  revalidatePath("/admin/categories");
  revalidatePath("/shop");
  return { success: true, data: undefined };
}

export async function deleteCategoryAction(id: string): Promise<ActionResult> {
  await requireAdmin();

  const productsCount = await db.product.count({ where: { categoryId: id } });
  if (productsCount > 0) {
    return {
      success: false,
      error: `لا يمكن حذف هذا التصنيف لأنه يحتوي على ${productsCount} منتج. عدّل تصنيف تلك المنتجات أولًا.`,
    };
  }

  await db.category.delete({ where: { id } });
  revalidatePath("/admin/categories");
  return { success: true, data: undefined };
}
