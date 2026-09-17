import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { AddressForm } from "@/components/account/address-form";
import { DeleteAddressButton } from "@/components/account/delete-address-button";
import { Badge } from "@/components/ui/badge";

export default async function AddressesPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?redirect=/account/addresses");

  const addresses = await db.address.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-2xl font-bold text-stone-900">عناويني</h1>

      <div className="mb-8 flex flex-col gap-4">
        {addresses.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-stone-300 p-8 text-center text-stone-500">
            لا توجد عناوين محفوظة بعد.
          </p>
        ) : (
          addresses.map((addr) => (
            <div key={addr.id} className="flex items-center justify-between rounded-2xl border border-stone-200 bg-white p-5">
              <div>
                <p className="font-medium text-stone-900">
                  {addr.fullName} {addr.isDefault && <Badge className="ms-2">افتراضي</Badge>}
                </p>
                <p className="text-sm text-stone-500">{addr.address}, {addr.city}</p>
                <p className="text-sm text-stone-500">{addr.phone}</p>
              </div>
              <DeleteAddressButton addressId={addr.id} />
            </div>
          ))
        )}
      </div>

      <h2 className="mb-4 text-lg font-semibold text-stone-900">إضافة عنوان جديد</h2>
      <AddressForm />
    </div>
  );
}
