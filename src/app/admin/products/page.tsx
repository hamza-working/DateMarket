import Link from "next/link";
import { db } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { ProductsTable } from "@/components/admin/products-table";

export default async function AdminProductsPage() {
  const products = await db.product.findMany({
    orderBy: { createdAt: "desc" },
    include: { category: true },
  });

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-stone-900">المنتجات</h1>
        <Link href="/admin/products/new">
          <Button>+ منتج جديد</Button>
        </Link>
      </div>
      <ProductsTable products={products} />
    </div>
  );
}
