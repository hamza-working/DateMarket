"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-2xl font-bold text-stone-900">حدث خطأ ما</h1>
      <p className="text-stone-500">نعتذر، وقع خطأ غير متوقع. الرجاء المحاولة مرة أخرى.</p>
      <Button onClick={() => reset()}>إعادة المحاولة</Button>
    </div>
  );
}
