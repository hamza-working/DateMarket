"use server";

import { createHash } from "crypto";
import { db } from "@/lib/db";
import { hashPassword } from "@/lib/auth/password";
import { generateToken } from "@/lib/auth/session";
import { forgotPasswordSchema, resetPasswordSchema } from "@/lib/validations/auth";
import type { ActionResult } from "./auth-actions";

const RESET_TOKEN_TTL_MS = 1000 * 60 * 30; // 30 دقيقة

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

/**
 * ينشئ رمز استعادة صالح لمدة 30 دقيقة.
 * ملاحظة: إرسال البريد الفعلي (SMTP/مزود بريد) غير مُفعّل بعد — هذا حد واضح
 * موثّق في README. الرمز يُعاد هنا مؤقتًا فقط لأغراض التطوير المحلي.
 */
export async function requestPasswordResetAction(formData: FormData): Promise<ActionResult> {
  const parsed = forgotPasswordSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) {
    return { success: false, error: "البريد الإلكتروني غير صالح" };
  }

  const user = await db.user.findUnique({ where: { email: parsed.data.email } });
  // رسالة نجاح موحّدة سواء كان الحساب موجودًا أم لا (لمنع تعداد الحسابات)
  if (!user) {
    return { success: true, data: undefined };
  }

  const token = generateToken();
  await db.passwordResetToken.create({
    data: {
      userId: user.id,
      tokenHash: hashToken(token),
      expiresAt: new Date(Date.now() + RESET_TOKEN_TTL_MS),
    },
  });

  // TODO: دمج مزود بريد إلكتروني حقيقي هنا لإرسال: /reset-password?token=${token}
  console.log(`[DEV ONLY] رابط استعادة كلمة المرور لـ ${user.email}: /reset-password?token=${token}`);

  return { success: true, data: undefined };
}

export async function resetPasswordAction(formData: FormData): Promise<ActionResult> {
  const parsed = resetPasswordSchema.safeParse({
    token: formData.get("token"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return {
      success: false,
      error: "الرجاء التحقق من البيانات",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const tokenHash = hashToken(parsed.data.token);
  const resetToken = await db.passwordResetToken.findUnique({ where: { tokenHash } });

  if (!resetToken || resetToken.usedAt || resetToken.expiresAt < new Date()) {
    return { success: false, error: "رابط الاستعادة غير صالح أو منتهي الصلاحية" };
  }

  const passwordHash = await hashPassword(parsed.data.password);

  await db.$transaction([
    db.user.update({ where: { id: resetToken.userId }, data: { passwordHash } }),
    db.passwordResetToken.update({ where: { id: resetToken.id }, data: { usedAt: new Date() } }),
    db.session.deleteMany({ where: { userId: resetToken.userId } }), // إبطال كل الجلسات القديمة
  ]);

  return { success: true, data: undefined };
}
