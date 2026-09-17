import { db } from "@/lib/db";
import { Badge } from "@/components/ui/badge";
import { StockEditor } from "@/components/admin/stock-editor";
import { LOW_STOCK_THRESHOLD } from "@/lib/constants";

export default async function AdminInventoryPage() {
  const products = await db.product.findMany({
    where: { active: true },
    orderBy: { stock: "asc" },
    include: { category: true },
  });

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold text-stone-900">إدارة المخزون</h1>
      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
        <table className="w-full text-sm">
          <thead className="border-b border-stone-200 bg-stone-50 text-stone-500">
            <tr>
              <th className="p-4 text-start">المنتج</th>
              <th className="p-4 text-start">التصنيف</th>
              <th className="p-4 text-start">الحالة</th>
              <th className="p-4 text-start">المخزون الحالي</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {products.map((p) => (
              <tr key={p.id}>
                <td className="p-4 font-medium text-stone-900">{p.name}</td>
                <td className="p-4 text-stone-600">{p.category.name}</td>
                <td className="p-4">
                  {p.stock === 0 ? (
                    <Badge variant="danger">نفد المخزون</Badge>
                  ) : p.stock <= LOW_STOCK_THRESHOLD ? (
                    <Badge variant="warning">مخزون منخفض</Badge>
                  ) : (
                    <Badge variant="success">متوفر</Badge>
                  )}
                </td>
                <td className="p-4">
                  <StockEditor productId={p.id} initialStock={p.stock} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
