import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const SESSION_COOKIE = "datemarket_session";
const PROTECTED_PREFIXES = ["/admin", "/account"];

// ملاحظة: هذا تحقق أولي وسريع (وجود الكوكي) فقط، لأن Prisma لا يعمل في Edge Runtime.
// التحقق الحقيقي من صلاحية الجلسة والدور (ADMIN/CUSTOMER) يتم دائمًا داخل
// requireUser()/requireAdmin() على مستوى الخادم (Node runtime) في كل صفحة/action محمية.
// هذا يمنع أي التفاف على الحماية حتى لو تم تجاوز الـ middleware.
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isProtected = PROTECTED_PREFIXES.some((p) => pathname.startsWith(p));

  if (!isProtected) return NextResponse.next();

  const hasSession = request.cookies.has(SESSION_COOKIE);
  if (!hasSession) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/account/:path*"],
};
