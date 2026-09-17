import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { ProfileForm } from "@/components/account/profile-form";

export default async function ProfilePage() {
  const sessionUser = await getCurrentUser();
  if (!sessionUser) redirect("/login?redirect=/account/profile");

  const user = await db.user.findUnique({ where: { id: sessionUser.id } });
  if (!user) redirect("/login?redirect=/account/profile");

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-2xl font-bold text-stone-900">الملف الشخصي</h1>
      <ProfileForm name={user.name} email={user.email} phone={user.phone} />
    </div>
  );
}
