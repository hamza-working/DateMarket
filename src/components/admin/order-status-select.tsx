"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { updateOrderStatusAction } from "@/lib/actions/admin-order-actions";
import { ORDER_STATUS_LABELS_AR } from "@/lib/constants";
import { useToast } from "@/components/ui/toast";

const STATUSES = ["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"];

export function OrderStatusSelect({ orderId, currentStatus }: { orderId: string; currentStatus: string }) {
  const { toast } = useToast();
  const router = useRouter();
  const [isUpdating, setIsUpdating] = React.useState(false);

  return (
    <select
      disabled={isUpdating}
      defaultValue={currentStatus}
      onChange={async (e) => {
        setIsUpdating(true);
        const result = await updateOrderStatusAction({ orderId, status: e.target.value });
        setIsUpdating(false);
        if (result.success) {
          toast("تم تحديث حالة الطلب");
          router.refresh();
        } else {
          toast(result.error, "error");
        }
      }}
      className="h-10 rounded-lg border border-stone-300 px-3 text-sm disabled:opacity-50"
    >
      {STATUSES.map((s) => (
        <option key={s} value={s}>{ORDER_STATUS_LABELS_AR[s]}</option>
      ))}
    </select>
  );
}
