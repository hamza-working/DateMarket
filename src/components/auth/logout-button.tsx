"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { logoutAction } from "@/lib/actions/auth-actions";

export function LogoutButton() {
  const router = useRouter();
  return (
    <button 
      onClick={async () => {
        await logoutAction();
        router.push("/");
        router.refresh();
      }}
      className="flex cursor-pointer items-center gap-2 text-sm font-medium text-stone-600 hover:text-red-600"
    >
      <LogOut className="h-4 w-4" />
      تسجيل الخروج
    </button>
  );
}
