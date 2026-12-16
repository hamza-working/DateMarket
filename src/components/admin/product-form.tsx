"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createProductAction, updateProductAction } from "@/lib/actions/admin-product-actions";
import { useToast } from "@/components/ui/toast";
import { ImageUploadField } from "./image-upload-field";
import { GalleryUploadField } from "./gallery-upload-field";

type Category = { id: string; name: string };

export type ProductFormValues = {
  id?: string;
  name: string;
  slug: string;
  description: string;
  price: number | string;
  stock: number;
  weight: string;
  image: string;
  categoryId: string;
  featured: boolean;
  active: boolean;
  images?: string[];
  sizeGrams?: number | null;
  packaging?: string;
};

export function ProductForm({
  categories,
  initialValues,
}: {
  categories: Category[];
  initialValues?: ProductFormValues;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [errors, setErrors] = React.useState<Record<string, string[]>>({});
  const isEdit = !!initialValues?.id;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: formData.get("name"),
      slug: formData.get("slug"),
      description: formData.get("description"),
      price: formData.get("price"),
      stock: formData.get("stock"),
      weight: formData.get("weight"),
      image: formData.get("image"),
      images: JSON.parse((formData.get("images") as string) || "[]"),
      categoryId: formData.get("categoryId"),
      featured: formData.get("featured") === "on",
      active: formData.get("active") === "on",
      sizeGrams: formData.get("sizeGrams"),
      packaging: formData.get("packaging"),
    };

    const result = isEdit
      ? await updateProductAction(initialValues!.id!, payload)
      : await createProductAction(payload);

    setIsSubmitting(false);

    if (!result.success) {
      toast(result.error, "error");
      if (result.fieldErrors) setErrors(result.fieldErrors);
      return;
    }

    toast(isEdit ? "تم تحديث المنتج" : "تم إنشاء المنتج");
    router.push("/admin/products");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="grid max-w-2xl gap-4">
    <GalleryUploadField name="images" defaultValue={initialValues?.images} />
      <Field label="اسم المنتج" name="name" defaultValue={initialValues?.name} errors={errors.name} />
      <Field label="الرابط (slug)" name="slug" defaultValue={initialValues?.slug} errors={errors.slug} placeholder="medjool-premium" />

      <div>
        <label htmlFor="description" className="mb-1.5 block text-sm font-medium text-stone-700">الوصف</label>
        <textarea
          id="description"
          name="description"
          required
          rows={4}
          defaultValue={initialValues?.description}
          className="w-full rounded-lg border border-stone-300 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
        />
        {errors.description?.map((e) => <p key={e} className="mt-1 text-xs text-red-600">{e}</p>)}
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Field label="السعر (MAD)" name="price" type="number" step="0.01" defaultValue={initialValues?.price} errors={errors.price} />
        <Field label="المخزون" name="stock" type="number" defaultValue={initialValues?.stock} errors={errors.stock} />
        <Field label="الوزن" name="weight" defaultValue={initialValues?.weight} errors={errors.weight} placeholder="500g" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Field label="الحجم بالغرام (للترتيب)" name="sizeGrams" type="number" defaultValue={initialValues?.sizeGrams ?? undefined} errors={errors.sizeGrams} placeholder="500" />
        <div>
          <label htmlFor="packaging" className="mb-1.5 block text-sm font-medium text-stone-700">التغليف</label>
          <select id="packaging" name="packaging" defaultValue={initialValues?.packaging ?? "BOX"} className="h-11 w-full rounded-lg border border-stone-300 px-3 text-sm">
            <option value="POUCH">كيس</option>
            <option value="BOX">علبة</option>
            <option value="GIFT_BOX">علبة هدايا</option>
            <option value="BULK">بالجملة</option>
          </select>
        </div>
      </div>
<ImageUploadField name="image" defaultValue={initialValues?.image} />

      <div>
        <label htmlFor="categoryId" className="mb-1.5 block text-sm font-medium text-stone-700">التصنيف</label>
        <select
          id="categoryId"
          name="categoryId"
          required
          defaultValue={initialValues?.categoryId}
          className="h-11 w-full rounded-lg border border-stone-300 px-3 text-sm"
        >
          <option value="">اختر تصنيفًا</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        {errors.categoryId?.map((e) => <p key={e} className="mt-1 text-xs text-red-600">{e}</p>)}
      </div>

      <div className="flex gap-6">
        <label className="flex items-center gap-2 text-sm text-stone-700">
          <input type="checkbox" name="featured" defaultChecked={initialValues?.featured} className="h-4 w-4 rounded border-stone-300 text-brand-700" />
          منتج مميز
        </label>
        <label className="flex items-center gap-2 text-sm text-stone-700">
          <input type="checkbox" name="active" defaultChecked={initialValues?.active ?? true} className="h-4 w-4 rounded border-stone-300 text-brand-700" />
          نشط (ظاهر فالمتجر)
        </label>
      </div>

      <Button type="submit" disabled={isSubmitting} className="mt-2 w-fit">
        {isSubmitting ? "جارٍ الحفظ..." : isEdit ? "حفظ التعديلات" : "إنشاء المنتج"}
      </Button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  step,
  defaultValue,
  errors,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  step?: string;
  defaultValue?: string | number;
  errors?: string[];
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-stone-700">{label}</label>
      <Input id={name} name={name} type={type} step={step} required defaultValue={defaultValue} placeholder={placeholder} />
      {errors?.map((e) => <p key={e} className="mt-1 text-xs text-red-600">{e}</p>)}
    </div>
  );
}
