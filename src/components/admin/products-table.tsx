"use client";

import Link from "next/link";
import Image from "next/image";
import { Pencil } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatMoney } from "@/lib/utils/money";
import { deactivateProductAction } from "@/lib/actions/admin-product-actions";
import { useToast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";

export type AdminProductRow = {
  id: string;
  name: string;
  image: string;
  price: string | number | { toString(): string };
  stock: number;
  active: boolean;
  featured: boolean;
  category: { name: string };
};

export function ProductsTable({ products }: { products: AdminProductRow[] }) {
  const { toast } = useToast();
  const router = useRouter();

  async function handleDeactivate(id: string, name: string) {
    if (!confirm(`هل أنت متأكد من تعطيل المنتج "${name}"؟`)) return;
    const result = await deactivateProductAction(id);
    if (result.success) {
      toast("تم تعطيل المنتج");
      router.refresh();
    } else {
      toast(result.error, "error");
    }
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white">
      <table className="w-full text-sm">
        <thead className="border-b border-stone-200 bg-stone-50 text-start text-stone-500">
          <tr>
            <th className="p-4 text-start">المنتج</th>
            <th className="p-4 text-start">التصنيف</th>
            <th className="p-4 text-start">السعر</th>
            <th className="p-4 text-start">المخزون</th>
            <th className="p-4 text-start">الحالة</th>
            <th className="p-4 text-start">إجراءات</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100">
          {products.map((p) => (
            <tr key={p.id}>
              <td className="flex items-center gap-3 p-4">
                <div className="relative h-10 w-10 overflow-hidden rounded-lg bg-stone-100">
                  <Image src={p.image} alt={p.name} fill className="object-cover" />
                </div>
                <span className="font-medium text-stone-900">{p.name}</span>
                {p.featured && <Badge variant="default">مميز</Badge>}
              </td>
              <td className="p-4 text-stone-600">{p.category.name}</td>
              <td className="p-4 text-stone-600">{formatMoney(p.price)}</td>
              <td className="p-4 text-stone-600">{p.stock}</td>
              <td className="p-4">
                <Badge variant={p.active ? "success" : "neutral"}>{p.active ? "نشط" : "معطّل"}</Badge>
              </td>
              <td className="p-4">
                <div className="flex items-center gap-3">
                  <Link href={`/admin/products/${p.id}/edit`} aria-label="تعديل" className="text-stone-500 hover:text-amber-800">
                    <Pencil className="h-4 w-4" />
                  </Link>
                  {p.active && (
                    <button
                      onClick={() => handleDeactivate(p.id, p.name)}
                      className="text-xs text-red-600 hover:underline"
                    >
                      تعطيل
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
