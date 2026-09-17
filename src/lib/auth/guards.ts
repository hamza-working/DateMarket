import "server-only";
import { getCurrentUser, type SessionUser } from "./session";

export class UnauthorizedError extends Error {
  constructor(message = "غير مصرح لك بالوصول") {
    super(message);
    this.name = "UnauthorizedError";
  }
}

export class ForbiddenError extends Error {
  constructor(message = "ليس لديك صلاحية للقيام بهذا الإجراء") {
    super(message);
    this.name = "ForbiddenError";
  }
}

/** يتأكد من وجود مستخدم مسجّل الدخول. يرمي خطأً إن لم يكن كذلك. */
export async function requireUser(): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) throw new UnauthorizedError();
  return user;
}

/** يتأكد من أن المستخدم الحالي يملك دور ADMIN. */
export async function requireAdmin(): Promise<SessionUser> {
  const user = await requireUser();
  if (user.role !== "ADMIN") throw new ForbiddenError();
  return user;
}

/**
 * يتأكد من أن المستخدم الحالي هو صاحب المورد (مثلاً الطلب) أو أنه ADMIN.
 * يمنع وصول عميل لطلبات عميل آخر.
 */
export async function requireOwnerOrAdmin(resourceOwnerId: string | null) {
  const user = await requireUser();
  if (user.role === "ADMIN") return user;
  if (resourceOwnerId !== user.id) throw new ForbiddenError();
  return user;
}
