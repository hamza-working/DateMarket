"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireAdmin, ForbiddenError, UnauthorizedError } from "@/lib/auth/guards";
import { productSchema } from "@/lib/validations/product";
import type { ActionResult } from "./auth-actions";

function handleAuthError(err: unknown): ActionResult | null {
  if (err instanceof UnauthorizedError) return { success: false, error: "الرجاء تسجيل الدخول" };
  if (err instanceof ForbiddenError) return { success: false, error: "هذا الإجراء مخصص للمسؤولين فقط" };
  return null;
}

export async function createProductAction(rawInput: unknown): Promise<ActionResult<{ id: string }>> {
  try {
    await requireAdmin();
  } catch (err) {
    const handled = handleAuthError(err);
    if (handled) return handled as ActionResult<{ id: string }>;
    throw err;
  }

  const parsed = productSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      success: false,
      error: "الرجاء التحقق من بيانات المنتج",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const existingSlug = await db.product.findUnique({ where: { slug: parsed.data.slug } });
  if (existingSlug) {
    return { success: false, error: "هذا الرابط (slug) مستخدم بالفعل لمنتج آخر" };
  }

  const product = await db.product.create({ data: parsed.data });
  revalidatePath("/admin/products");
  revalidatePath("/shop");
  return { success: true, data: { id: product.id } };
}

export async function updateProductAction(
  id: string,
  rawInput: unknown
): Promise<ActionResult> {
  try {
    await requireAdmin();
  } catch (err) {
    const handled = handleAuthError(err);
    if (handled) return handled;
    throw err;
  }

  const parsed = productSchema.partial().safeParse(rawInput);
  if (!parsed.success) {
    return {
      success: false,
      error: "الرجاء التحقق من بيانات المنتج",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  await db.product.update({ where: { id }, data: parsed.data });
  revalidatePath("/admin/products");
  revalidatePath("/shop");
  return { success: true, data: undefined };
}

/** تعطيل بدل الحذف الفعلي — يحافظ على سلامة الطلبات القديمة (OrderItem مرتبط بالمنتج). */
export async function deactivateProductAction(id: string): Promise<ActionResult> {
  try {
    await requireAdmin();
  } catch (err) {
    const handled = handleAuthError(err);
    if (handled) return handled;
    throw err;
  }

  await db.product.update({ where: { id }, data: { active: false } });
  revalidatePath("/admin/products");
  revalidatePath("/shop");
  return { success: true, data: undefined };
}
