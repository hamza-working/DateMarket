import Link from "next/link";
import { redirect } from "next/navigation";
import { LogoutButton } from "@/components/auth/logout-button";
import {
  LayoutDashboard,
  Package,
  Tag,
  ShoppingCart,
  Users,
  Boxes,
} from "lucide-react";
import { getCurrentUser } from "@/lib/auth/session";

const NAV = [
  { href: "/admin", label: "لوحة التحكم", icon: LayoutDashboard },
  { href: "/admin/products", label: "المنتجات", icon: Package },
  { href: "/admin/categories", label: "التصنيفات", icon: Tag },
  { href: "/admin/orders", label: "الطلبات", icon: ShoppingCart },
  { href: "/admin/customers", label: "العملاء", icon: Users },
  { href: "/admin/inventory", label: "المخزون", icon: Boxes },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // حماية حقيقية على مستوى الخادم — لا نثق فقط بالـ middleware
  const user = await getCurrentUser();
  if (!user) redirect("/login?redirect=/admin");
  if (user.role !== "ADMIN") redirect("/");

  return (
    <div className="flex min-h-screen bg-stone-50">
      <aside className="hidden w-64 shrink-0 flex-col border-e border-stone-200 bg-white p-5 md:flex">
        <Link href="/" className="mb-8 flex items-center gap-2 text-lg font-semibold text-brand-800">
          🌴 DateMarket
        </Link>
        <nav className="flex flex-col gap-1" aria-label="قائمة الإدارة">
          {NAV.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-stone-700 hover:bg-brand-50 hover:text-brand-800"
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}

        </nav>
        <div className="mt-auto border-t border-stone-200 pt-4">
          <LogoutButton />
        </div>
      </aside>
      <main className="flex-1 p-6 md:p-8">{children}</main>
    </div>
  );
}
