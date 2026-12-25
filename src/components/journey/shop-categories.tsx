import Image from "next/image";
import Link from "next/link";
import { TreePalm } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface ShopCategory {
  id: string;
  slug: string;
  name: string;
  image: string | null;
}

interface ShopCategoriesProps {
  categories: readonly ShopCategory[];
  title: string;
  tone: "light" | "dark";
}

/** Real shop categories (name + photo managed from the admin dashboard) shown under a story scene. */
export function ShopCategories({
  categories,
  title,
  tone,
}: ShopCategoriesProps) {
  if (categories.length === 0) return null;

  return (
    <div className="mt-12">
      <h3
        className={cn(
          "mb-4 text-sm font-semibold tracking-wide",
          tone === "dark" ? "text-gold-300" : "text-gold-600",
        )}
      >
        {title}
      </h3>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {categories.map((cat) => (
          <li key={cat.id}>
            <Link
              href={`/categories/${cat.slug}`}
              className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-brand-100 shadow-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
            >
              {cat.image ? (
                <Image
                  src={cat.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 46vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <TreePalm
                  className="absolute end-3 top-3 size-7 text-brand-400"
                  aria-hidden="true"
                />
              )}
              <span
                className="absolute inset-0 bg-gradient-to-t from-brand-950/75 via-brand-950/10 to-transparent"
                aria-hidden="true"
              />
              <span className="absolute inset-x-4 bottom-4 text-lg font-semibold text-white">
                {cat.name}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
