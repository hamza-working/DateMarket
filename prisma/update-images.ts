/**
 * يستبدل صور العرض التجريبية (Unsplash والصور القديمة) بالرسوم الجديدة في قاعدة البيانات.
 * لا يلمس أي صورة رفعتها أنت من لوحة الإدارة. آمن للتشغيل أكثر من مرة.
 *
 *   npx tsx prisma/update-images.ts
 */
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

const PRODUCT_SLUGS = [
  "medjool-premium",
  "medjool-family-pack",
  "majhoul-soft",
  "boufeggous-traditional",
  "khalas-special",
  "ajwa-premium",
];
const CATEGORY_SLUGS = ["majhoul", "boufeggous", "bouskri", "khalas", "ajwa", "sukkari"];

/** True for an empty value or one of the old demo pictures; false for anything the owner uploaded. */
function isDemoImage(url: string | null | undefined): boolean {
  return !url || url.startsWith("https://images.unsplash.com") || url === "/images/medjool-portrait.webp" || url === "/images/palm-grove.webp";
}

async function main() {
  for (const slug of PRODUCT_SLUGS) {
    const product = await db.product.findUnique({ where: { slug }, select: { id: true, image: true, images: true } });
    if (!product) {
      console.log(`  - تخطي (غير موجود): ${slug}`);
    } else if (!isDemoImage(product.image)) {
      console.log(`  = أُبقيت صورتك: ${slug}`);
    } else {
      await db.product.update({
        where: { id: product.id },
        data: { image: `/images/products/${slug}.webp`, images: product.images.filter((url) => !isDemoImage(url)) },
      });
      console.log(`  ✓ منتج: ${slug}`);
    }
  }

  for (const slug of CATEGORY_SLUGS) {
    const category = await db.category.findUnique({ where: { slug }, select: { id: true, image: true } });
    if (!category) {
      console.log(`  - تخطي (غير موجود): ${slug}`);
    } else if (!isDemoImage(category.image)) {
      console.log(`  = أُبقيت صورتك: ${slug}`);
    } else {
      await db.category.update({ where: { id: category.id }, data: { image: `/images/categories/${slug}.webp` } });
      console.log(`  ✓ فئة: ${slug}`);
    }
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
