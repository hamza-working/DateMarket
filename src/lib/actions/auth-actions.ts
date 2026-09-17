"use server";

import { db } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { createSession, destroySession } from "@/lib/auth/session";
import { loginSchema, registerSchema } from "@/lib/validations/auth";

export type ActionResult<T = undefined> =
  | { success: true; data: T }
  | { success: false; error: string; fieldErrors?: Record<string, string[]> };

export async function registerAction(formData: FormData): Promise<ActionResult> {
  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    phone: formData.get("phone") || undefined,
  });

  if (!parsed.success) {
    return {
      success: false,
      error: "الرجاء التحقق من البيانات المدخلة",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const existing = await db.user.findUnique({ where: { email: parsed.data.email } });
  if (existing) {
    return { success: false, error: "هذا البريد الإلكتروني مستخدم بالفعل" };
  }

  const passwordHash = await hashPassword(parsed.data.password);
  const user = await db.user.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      passwordHash,
      phone: parsed.data.phone,
      role: "CUSTOMER",
    },
  });

  await createSession(user.id);
  return { success: true, data: undefined };
}

export async function loginAction(formData: FormData): Promise<ActionResult> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      success: false,
      error: "الرجاء التحقق من البيانات المدخلة",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const user = await db.user.findUnique({ where: { email: parsed.data.email } });
  // رسالة خطأ موحّدة عمدًا (لا نكشف هل البريد موجود أم لا)
  const genericError = "البريد الإلكتروني أو كلمة المرور غير صحيحة";

  if (!user) return { success: false, error: genericError };

  const valid = await verifyPassword(parsed.data.password, user.passwordHash);
  if (!valid) return { success: false, error: genericError };

  await createSession(user.id);
  return { success: true, data: undefined };
}

export async function logoutAction(): Promise<ActionResult> {
  await destroySession();
  return { success: true, data: undefined };
}
