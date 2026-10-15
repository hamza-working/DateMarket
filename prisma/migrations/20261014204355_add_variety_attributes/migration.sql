-- CreateEnum
CREATE TYPE "OriginGroup" AS ENUM ('MOROCCAN', 'INTERNATIONAL');

-- CreateEnum
CREATE TYPE "Texture" AS ENUM ('SOFT', 'SEMI_DRY', 'DRY');

-- CreateEnum
CREATE TYPE "Sweetness" AS ENUM ('LOW', 'MEDIUM', 'HIGH');

-- CreateEnum
CREATE TYPE "Packaging" AS ENUM ('POUCH', 'BOX', 'GIFT_BOX', 'BULK');

-- AlterTable
ALTER TABLE "Category" ADD COLUMN     "originGroup" "OriginGroup" NOT NULL DEFAULT 'MOROCCAN',
ADD COLUMN     "originRegion" TEXT,
ADD COLUMN     "sweetness" "Sweetness",
ADD COLUMN     "texture" "Texture";

-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "packaging" "Packaging" NOT NULL DEFAULT 'BOX',
ADD COLUMN     "sizeGrams" INTEGER;

-- CreateIndex
CREATE INDEX "Product_categoryId_sizeGrams_idx" ON "Product"("categoryId", "sizeGrams");
