"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { updateStockAction } from "@/lib/actions/admin-inventory-actions";
import { useToast } from "@/components/ui/toast";

export function StockEditor({ productId, initialStock }: { productId: string; initialStock: number }) {
  const [value, setValue] = React.useState(initialStock);
  const [isSaving, setIsSaving] = React.useState(false);
  const { toast } = useToast();
  const router = useRouter();

  async function save() {
    if (value === initialStock) return;
    setIsSaving(true);
    const result = await updateStockAction({ productId, stock: value });
    setIsSaving(false);
    if (result.success) {
      toast("تم تحديث المخزون");
      router.refresh();
    } else {
      toast(result.error, "error");
      setValue(initialStock);
    }
  }

  return (
    <input
      type="number"
      min={0}
      value={value}
      disabled={isSaving}
      onChange={(e) => setValue(Number(e.target.value))}
      onBlur={save}
      className="h-9 w-24 rounded-lg border border-stone-300 px-2 text-sm disabled:opacity-50"
    />
  );
}
