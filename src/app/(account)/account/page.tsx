import Link from "next/link";
import { redirect } from "next/navigation";
import { Package, MapPin, User } from "lucide-react";
import { getCurrentUser } from "@/lib/auth/session";
import { getOrdersForUser } from "@/lib/services/order-service";
import { LogoutButton } from "@/components/auth/logout-button";

export default async function AccountPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?redirect=/account");

  const orders = await getOrdersForUser(user.id);

  const links = [
    { href: "/account/orders", label: "طلباتي", icon: Package, count: orders.length },
    { href: "/account/addresses", label: "عناويني", icon: MapPin },
    { href: "/account/profile", label: "الملف الشخصي", icon: User },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-1 text-2xl font-bold text-stone-900">مرحبًا، {user.name}</h1>
      <p className="mb-8 text-stone-500">{user.email}</p>

      <div className="grid gap-4 sm:grid-cols-3">
        {links.map(({ href, label, icon: Icon, count }) => (
          <Link
            key={href}
            href={href}
            className="flex flex-col items-center gap-3 rounded-2xl border border-stone-200 bg-white p-6 text-center hover:shadow-md"
          >
            <Icon className="h-6 w-6 text-brand-800" />
            <span className="font-medium text-stone-900">{label}</span>
            {count !== undefined && <span className="text-sm text-stone-500">{count} طلب</span>}
          </Link>
        ))}
      </div>

      <div className="mt-8">
        <LogoutButton />
      </div>
    </div>
  );
}
