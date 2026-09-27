import { NextRequest, NextResponse } from "next/server";
import { getStore } from "@netlify/blobs";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ key: string }> }
) {
  const { key } = await params;
  const store = getStore({ name: "product-images", consistency: "strong" });

  const blob = await store.get(key, { type: "arrayBuffer" });
  if (!blob) {
    return new NextResponse(null, { status: 404 });
  }

  const { metadata } = (await store.getMetadata(key)) ?? {};
  const contentType =
    (metadata as { contentType?: string } | undefined)?.contentType ??
    "application/octet-stream";

  return new NextResponse(blob, {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}