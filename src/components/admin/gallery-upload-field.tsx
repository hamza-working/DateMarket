"use client";

import * as React from "react";
import Image from "next/image";
import { Upload, Loader2, X } from "lucide-react";
import { useToast } from "@/components/ui/toast";

const MAX_IMAGES = 4; // بالإضافة للصورة الرئيسية = 5 صور إجمالًا
const MAX_CLIENT_SIZE = 4 * 1024 * 1024; // 4MB

export function GalleryUploadField({
  name,
  defaultValue,
}: {
  name: string;
  defaultValue?: string[];
}) {
  const [images, setImages] = React.useState<string[]>(defaultValue ?? []);
  const [isUploading, setIsUploading] = React.useState(false);
  const { toast } = useToast();

  async function handleFilesChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    const remaining = MAX_IMAGES - images.length;
    if (remaining <= 0) {
      toast(`الحد الأقصى ${MAX_IMAGES} صور إضافية`, "error");
      e.target.value = "";
      return;
    }

    const filesToUpload = files.slice(0, remaining);
    setIsUploading(true);

    const uploaded: string[] = [];
    for (const file of filesToUpload) {
      if (file.size > MAX_CLIENT_SIZE) {
        toast(`"${file.name}" كبير جدًا (الحد الأقصى 4MB) — تم تجاوزه`, "error");
        continue;
      }
      try {
        const formData = new FormData();
        formData.append("file", file);
        const res = await fetch("/api/admin/upload", { method: "POST", body: formData });

        let data: { url?: string; error?: string };
        try {
          data = await res.json();
        } catch {
          throw new Error("فشل الاتصال بالخادم أثناء الرفع");
        }

        if (!res.ok) throw new Error(data.error || "فشل رفع إحدى الصور");
        uploaded.push(data.url!);
      } catch (err) {
        toast(err instanceof Error ? err.message : "فشل رفع إحدى الصور", "error");
      }
    }

    if (uploaded.length > 0) {
      setImages((prev) => [...prev, ...uploaded]);
      toast(`تم رفع ${uploaded.length} صورة بنجاح`);
    }

    setIsUploading(false);
    e.target.value = "";
  }

  function removeImage(url: string) {
    setImages((prev) => prev.filter((img) => img !== url));
  }

  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-stone-700">
        صور إضافية (معرض المنتج)
      </label>
      <input type="hidden" name={name} value={JSON.stringify(images)} />

      <div className="flex flex-wrap gap-3">
        {images.map((url) => (
          <div key={url} className="relative h-20 w-20 overflow-hidden rounded-lg border border-stone-200">
            <Image src={url} alt="صورة إضافية" fill className="object-cover" />
            <button
              type="button"
              onClick={() => removeImage(url)}
              aria-label="حذف الصورة"
              className="absolute end-1 top-1 rounded-full bg-black/60 p-0.5 text-white hover:bg-black/80"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ))}

        {images.length < MAX_IMAGES && (
          <label className="flex h-20 w-20 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-stone-300 text-stone-400 hover:bg-stone-50 disabled:opacity-50">
            {isUploading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <>
                <Upload className="h-5 w-5" />
                <span className="text-[10px]">إضافة</span>
              </>
            )}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              onChange={handleFilesChange}
              disabled={isUploading}
              className="hidden"
            />
          </label>
        )}
      </div>
      <p className="mt-1 text-xs text-stone-400">
        حتى {MAX_IMAGES} صور إضافية (زاوية مقرّبة، داخل العلبة، التغليف، صورة أجواء) — كل صورة حتى 4MB
      </p>
    </div>
  );
}