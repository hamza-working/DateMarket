import "server-only";
import { cookies } from "next/headers";
import { randomBytes } from "crypto";
import { db } from "@/lib/db";
import type { Role } from "@prisma/client";

const SESSION_COOKIE = "datemarket_session";
const SESSION_DURATION_MS = 1000 * 60 * 60 * 24 * 30; // 30 يومًا

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

/** ينشئ جلسة جديدة في قاعدة البيانات ويضبط الكوكي (httpOnly, secure, sameSite=lax). */
export async function createSession(userId: string) {
  const expiresAt = new Date(Date.now() + SESSION_DURATION_MS);
  const session = await db.session.create({
    data: { userId, expiresAt },
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, session.id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    expires: expiresAt,
    path: "/",
  });
}

/** يقرأ الجلسة الحالية من الكوكي ويعيد بيانات المستخدم إن كانت صالحة. */
export async function getCurrentUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get(SESSION_COOKIE)?.value;
  if (!sessionId) return null;

  const session = await db.session.findUnique({
    where: { id: sessionId },
    include: { user: true },
  });

  if (!session || session.expiresAt < new Date()) {
    if (session) await db.session.delete({ where: { id: session.id } }).catch(() => {});
    return null;
  }

  return {
    id: session.user.id,
    name: session.user.name,
    email: session.user.email,
    role: session.user.role,
  };
}

/** يحذف الجلسة الحالية من القاعدة ويمسح الكوكي (تسجيل الخروج). */
export async function destroySession() {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get(SESSION_COOKIE)?.value;
  if (sessionId) {
    await db.session.delete({ where: { id: sessionId } }).catch(() => {});
  }
  cookieStore.delete(SESSION_COOKIE);
}

export function generateToken(): string {
  return randomBytes(32).toString("hex");
}
