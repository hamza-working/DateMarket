import Link from "next/link";

export function Pagination({
  page,
  totalPages,
  searchParams,
}: {
  page: number;
  totalPages: number;
  searchParams: Record<string, string | undefined>;
}) {
  if (totalPages <= 1) return null;

  function hrefFor(p: number) {
    const params = new URLSearchParams(
      Object.entries(searchParams).filter(([, v]) => v) as [string, string][]
    );
    params.set("page", String(p));
    return `/shop?${params.toString()}`;
  }

  return (
    <nav className="mt-10 flex items-center justify-center gap-2" aria-label="ترقيم الصفحات">
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <Link
          key={p}
          href={hrefFor(p)}
          aria-current={p === page ? "page" : undefined}
          className={
            p === page
              ? "flex h-10 w-10 items-center justify-center rounded-full bg-amber-700 text-sm font-medium text-white"
              : "flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium text-stone-700 hover:bg-stone-100"
          }
        >
          {p}
        </Link>
      ))}
    </nav>
  );
}
