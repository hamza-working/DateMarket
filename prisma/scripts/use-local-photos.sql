-- Run ONCE on the live database (Neon SQL editor or `psql`) after deploying the new /public/images files.
-- Points the Medjool/Majhoul products and category at the new local photo.
UPDATE "Product"
   SET "image" = '/images/medjool-portrait.webp', "updatedAt" = NOW()
 WHERE "slug" IN ('medjool-premium', 'medjool-family-pack', 'majhoul-soft');

UPDATE "Category"
   SET "image" = '/images/medjool-portrait.webp', "updatedAt" = NOW()
 WHERE "slug" = 'majhoul';
