"use client";

import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { deleteAddressAction } from "@/lib/actions/address-actions";
import { useToast } from "@/components/ui/toast";

export function DeleteAddressButton({ addressId }: { addressId: string }) {
  const { toast } = useToast();
  const router = useRouter();

  return (
    <button
      aria-label="حذف العنوان"
      onClick={async () => {
        if (!confirm("هل أنت متأكد من حذف هذا العنوان؟")) return;
        const result = await deleteAddressAction(addressId);
        if (result.success) {
          toast("تم حذف العنوان");
          router.refresh();
        } else {
          toast(result.error, "error");
        }
      }}
      className="p-2 text-stone-400 hover:text-red-600"
    >
      <Trash2 className="h-4 w-4" />
    </button>
  );
}
