import { db } from "@/lib/db";
import { CategoriesManager } from "@/components/admin/categories-manager";

export default async function AdminCategoriesPage() {
  const categories = await db.category.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { products: true } } },
  });

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold text-stone-900">التصنيفات</h1>
      <CategoriesManager categories={categories} />
    </div>
  );
}
