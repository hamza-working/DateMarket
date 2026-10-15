import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { ProductForm } from "@/components/admin/product-form";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [product, categories] = await Promise.all([
    db.product.findUnique({ where: { id } }),
    db.category.findMany({ orderBy: { name: "asc" } }),
  ]);

  if (!product) notFound();

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold text-stone-900">تعديل: {product.name}</h1>
      <ProductForm
        categories={categories}
        initialValues={{
          id: product.id,
          name: product.name,
          slug: product.slug,
          description: product.description,
          price: product.price.toString(),
          stock: product.stock,
          weight: product.weight,
          image: product.image,
          images: product.images,
          categoryId: product.categoryId,
          featured: product.featured,
          active: product.active,
          sizeGrams: product.sizeGrams,
          packaging: product.packaging,
        }}
      />
    </div>
  );
}
