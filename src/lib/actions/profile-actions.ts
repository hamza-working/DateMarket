"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth/guards";
import { z } from "zod";
import type { ActionResult } from "./auth-actions";

const profileSchema = z.object({
  name: z.string().trim().min(2, "الاسم قصير جدًا").max(80),
  phone: z.string().trim().max(20).optional().or(z.literal("")),
});

export async function updateProfileAction(formData: FormData): Promise<ActionResult> {
  const user = await requireUser();

  const parsed = profileSchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone") || undefined,
  });

  if (!parsed.success) {
    return {
      success: false,
      error: "الرجاء التحقق من البيانات",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  await db.user.update({
    where: { id: user.id },
    data: { name: parsed.data.name, phone: parsed.data.phone || null },
  });

  revalidatePath("/account/profile");
  return { success: true, data: undefined };
}
