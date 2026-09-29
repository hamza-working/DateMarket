import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { getStore } from "@netlify/blobs";
import { requireAdmin, ForbiddenError, UnauthorizedError } from "@/lib/auth/guards";

const MAX_SIZE = 4 * 1024 * 1024; // 4MB — أقل من حد Netlify Functions الفعلي (6MB بعد ترميز base64)

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export async function POST(request: NextRequest) {
  try {
    await requireAdmin();
  } catch (err) {
    if (err instanceof UnauthorizedError || err instanceof ForbiddenError) {
      return NextResponse.json({ error: err.message }, { status: 403 });
    }
    throw err;
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "لم يتم إرسال أي ملف" }, { status: 400 });
    }

    const ext = ALLOWED_TYPES[file.type];
    if (!ext) {
      return NextResponse.json(
        { error: "نوع الملف غير مدعوم. الأنواع المسموحة: JPG, PNG, WEBP" },
        { status: 400 }
      );
    }

    if (file.size > MAX_SIZE) {
      return NextResponse.json({ error: "حجم الملف كبير جدًا (الحد الأقصى 4MB)" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const key = `${randomUUID()}.${ext}`;

    const store = getStore({ name: "product-images", consistency: "strong" });
    await store.set(key, bytes, { metadata: { contentType: file.type } });

    return NextResponse.json({ url: `/api/images/${key}` });
  } catch (error) {
    console.error("خطأ فـ رفع الصورة:", error);
    return NextResponse.json(
      { error: "فشل رفع الصورة: " + (error instanceof Error ? error.message : "خطأ غير معروف") },
      { status: 500 }
    );
  }
}