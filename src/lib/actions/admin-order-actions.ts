"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/guards";
import { updateOrderStatusSchema } from "@/lib/validations/order";
import { updateOrderStatus } from "@/lib/services/order-service";
import type { ActionResult } from "./auth-actions";

export async function updateOrderStatusAction(rawInput: unknown): Promise<ActionResult> {
  await requireAdmin();

  const parsed = updateOrderStatusSchema.safeParse(rawInput);
  if (!parsed.success) {
    return { success: false, error: "بيانات غير صالحة" };
  }

  await updateOrderStatus(parsed.data.orderId, parsed.data.status);
  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${parsed.data.orderId}`);
  return { success: true, data: undefined };
}
