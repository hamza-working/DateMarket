import { db } from "@/lib/db";
import { ProductForm } from "@/components/admin/product-form";

export default async function NewProductPage() {
  const categories = await db.category.findMany({ orderBy: { name: "asc" } });

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold text-stone-900">منتج جديد</h1>
      <ProductForm categories={categories} />
    </div>
  );
}
