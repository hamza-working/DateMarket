"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireUser, requireOwnerOrAdmin } from "@/lib/auth/guards";
import { addressSchema } from "@/lib/validations/order";
import type { ActionResult } from "./auth-actions";

export async function createAddressAction(formData: FormData): Promise<ActionResult> {
  const user = await requireUser();

  const parsed = addressSchema.safeParse({
    fullName: formData.get("fullName"),
    phone: formData.get("phone"),
    address: formData.get("address"),
    city: formData.get("city"),
    postalCode: formData.get("postalCode") || undefined,
    country: formData.get("country") || "Morocco",
    isDefault: formData.get("isDefault") === "on",
  });

  if (!parsed.success) {
    return {
      success: false,
      error: "الرجاء التحقق من البيانات",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  if (parsed.data.isDefault) {
    await db.address.updateMany({ where: { userId: user.id }, data: { isDefault: false } });
  }

  await db.address.create({ data: { ...parsed.data, userId: user.id } });
  revalidatePath("/account/addresses");
  return { success: true, data: undefined };
}

export async function deleteAddressAction(addressId: string): Promise<ActionResult> {
  const address = await db.address.findUnique({ where: { id: addressId } });
  if (!address) return { success: false, error: "العنوان غير موجود" };

  await requireOwnerOrAdmin(address.userId);
  await db.address.delete({ where: { id: addressId } });
  revalidatePath("/account/addresses");
  return { success: true, data: undefined };
}
