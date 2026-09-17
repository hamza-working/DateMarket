"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/guards";
import { z } from "zod";
import type { ActionResult } from "./auth-actions";

const stockSchema = z.object({
  productId: z.string().min(1),
  stock: z.coerce.number().int().min(0, "المخزون لا يمكن أن يكون سالبًا"),
});

export async function updateStockAction(rawInput: unknown): Promise<ActionResult> {
  await requireAdmin();

  const parsed = stockSchema.safeParse(rawInput);
  if (!parsed.success) {
    return { success: false, error: "قيمة المخزون غير صالحة" };
  }

  await db.product.update({
    where: { id: parsed.data.productId },
    data: { stock: parsed.data.stock },
  });

  revalidatePath("/admin/inventory");
  revalidatePath("/shop");
  return { success: true, data: undefined };
}
