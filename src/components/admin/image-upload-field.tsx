"use client";

import * as React from "react";
import Image from "next/image";
import { Upload, Loader2 } from "lucide-react";
import { useToast } from "@/components/ui/toast";

export function ImageUploadField({
  name,
  defaultValue,
}: {
  name: string;
  defaultValue?: string;
}) {
  const [imageUrl, setImageUrl] = React.useState(defaultValue ?? "");
  const [isUploading, setIsUploading] = React.useState(false);
  const { toast } = useToast();

 async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
  const file = e.target.files?.[0];
  if (!file) return;

  const MAX_CLIENT_SIZE = 4 * 1024 * 1024; // 4MB
  if (file.size > MAX_CLIENT_SIZE) {
    toast(`حجم الصورة كبير جدًا (${(file.size / 1024 / 1024).toFixed(1)}MB). الحد الأقصى 4MB.`, "error");
    e.target.value = "";
    return;
  }

  setIsUploading(true);
  const formData = new FormData();
  formData.append("file", file);

  try {
    const res = await fetch("/api/admin/upload", { method: "POST", body: formData });

    let data: { url?: string; error?: string };
    try {
      data = await res.json();
    } catch {
      throw new Error("فشل الاتصال بالخادم أثناء الرفع. تأكد أن حجم الصورة صغير (أقل من 4MB) وحاول مجددًا.");
    }

    if (!res.ok) throw new Error(data.error || "فشل رفع الصورة");
    setImageUrl(data.url!);
    toast("تم رفع الصورة بنجاح");
  } catch (err) {
    toast(err instanceof Error ? err.message : "فشل رفع الصورة", "error");
  } finally {
    setIsUploading(false);
    e.target.value = "";
  }
}

  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-stone-700">صورة المنتج</label>
      <input type="hidden" name={name} value={imageUrl} required />
      <div className="flex items-center gap-4">
        {imageUrl ? (
          <div className="relative h-20 w-20 overflow-hidden rounded-lg border border-stone-200 bg-stone-100">
            <Image src={imageUrl} alt="معاينة الصورة" fill className="object-cover" />
          </div>
        ) : (
          <div className="flex h-20 w-20 items-center justify-center rounded-lg border border-dashed border-stone-300 text-xs text-stone-400">
            لا صورة
          </div>
        )}
        <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-stone-300 px-4 py-2 text-sm text-stone-700 hover:bg-stone-50 disabled:opacity-50">
          {isUploading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Upload className="h-4 w-4" />
          )}
          {isUploading ? "جارٍ الرفع..." : imageUrl ? "تغيير الصورة" : "اختر صورة"}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            disabled={isUploading}
            className="hidden"
          />
        </label>
      </div>
      <p className="mt-1 text-xs text-stone-400">JPG, PNG أو WEBP — الحد الأقصى 4MB</p>
    </div>
  );
}