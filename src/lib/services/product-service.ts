import "server-only";
import { db } from "@/lib/db";
import type { Prisma } from "@prisma/client";
import type { ProductFilters } from "@/lib/validations/product";
import { DEFAULT_PAGE_SIZE } from "@/lib/constants";

export async function getProducts(filters: Partial<ProductFilters>) {
  const {
    q,
    category,
    minPrice,
    maxPrice,
    inStockOnly,
    origin, texture,
    sort = "featured",
    page = 1,
    pageSize = DEFAULT_PAGE_SIZE,
  } = filters;

  const categoryWhere: Prisma.CategoryWhereInput = {
    ...(category ? { slug: category } : {}),
    ...(origin ? { originGroup: origin } : {}),
    ...(texture ? { texture } : {}),
  };

  const where: Prisma.ProductWhereInput = {
    active: true,
    ...(q ? { name: { contains: q, mode: "insensitive" } } : {}),
    ...(Object.keys(categoryWhere).length ? { category: categoryWhere } : {}),
    ...(inStockOnly ? { stock: { gt: 0 } } : {}),
    ...(minPrice !== undefined || maxPrice !== undefined
      ? {
          price: {
            ...(minPrice !== undefined ? { gte: minPrice } : {}),
            ...(maxPrice !== undefined ? { lte: maxPrice } : {}),
          },
        }
      : {}),
  };

  const orderBy: Prisma.ProductOrderByWithRelationInput =
    sort === "newest"
      ? { createdAt: "desc" }
      : sort === "price_asc"
      ? { price: "asc" }
      : sort === "price_desc"
      ? { price: "desc" }
      : sort === "best_selling"
      ? { orderItems: { _count: "desc" } }
      : { featured: "desc" }; // featured (افتراضي)

  const [items, total] = await Promise.all([
    db.product.findMany({
      where,
      orderBy,
      include: { category: true },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    db.product.count({ where }),
  ]);

  return {
    items,
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  };
}

export async function getProductBySlug(slug: string) {
  return db.product.findUnique({
    where: { slug },
    include: { category: true },
  });
}

  export async function getVariants(categoryId: string) {
    return db.product.findMany({
      where: { active: true, categoryId },
      orderBy: [{ sizeGrams: "asc" }, { price: "asc" }],
      select: { id: true, slug: true, weight: true, price: true, stock: true },
    });
  }

export async function getFeaturedProducts(limit = 8) {
  return db.product.findMany({
    where: { active: true, featured: true },
    orderBy: { createdAt: "desc" },
    take: limit,
    include: { category: true },
  });
}

export async function getRelatedProducts(categoryId: string, excludeId: string, limit = 4) {
  return db.product.findMany({
    where: { active: true, categoryId, id: { not: excludeId } },
    take: limit,
    include: { category: true },
  });
}

export async function getCategories() {
  return db.category.findMany({
    where: { products: { some: { active: true } } },
    orderBy: { name: "asc" },
  });
}
