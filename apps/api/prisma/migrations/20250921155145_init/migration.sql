/*
  Warnings:

  - You are about to drop the column `contentDeletedAt` on the `Asset` table. All the data in the column will be lost.
  - You are about to drop the column `hash` on the `Asset` table. All the data in the column will be lost.
  - You are about to drop the column `height` on the `Asset` table. All the data in the column will be lost.
  - You are about to drop the column `lastAccessedAt` on the `Asset` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `Asset` table. All the data in the column will be lost.
  - You are about to drop the column `risk` on the `Asset` table. All the data in the column will be lost.
  - You are about to drop the column `status` on the `Asset` table. All the data in the column will be lost.
  - You are about to drop the column `storageKey` on the `Asset` table. All the data in the column will be lost.
  - You are about to drop the column `thumbKey` on the `Asset` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Asset` table. All the data in the column will be lost.
  - You are about to drop the column `width` on the `Asset` table. All the data in the column will be lost.
  - You are about to drop the column `createdById` on the `Share` table. All the data in the column will be lost.
  - You are about to drop the column `downloadCount` on the `Share` table. All the data in the column will be lost.
  - You are about to drop the column `expiresAt` on the `Share` table. All the data in the column will be lost.
  - You are about to drop the column `maxDownloads` on the `Share` table. All the data in the column will be lost.
  - You are about to drop the column `passwordHash` on the `Share` table. All the data in the column will be lost.
  - You are about to drop the column `email` on the `User` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[externalId]` on the table `User` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `expiresAt` to the `Asset` table without a default value. This is not possible if the table is not empty.
  - Added the required column `ext` to the `Asset` table without a default value. This is not possible if the table is not empty.
  - Added the required column `kind` to the `Asset` table without a default value. This is not possible if the table is not empty.
  - Added the required column `originalName` to the `Asset` table without a default value. This is not possible if the table is not empty.
  - Added the required column `storedName` to the `Asset` table without a default value. This is not possible if the table is not empty.
  - Added the required column `createdBy` to the `Share` table without a default value. This is not possible if the table is not empty.
  - Added the required column `externalId` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "public"."AssetKind" AS ENUM ('image', 'document', 'archive', 'media', 'code');

-- CreateEnum
CREATE TYPE "public"."EventType" AS ENUM ('upload', 'download', 'view', 'shared', 'delete');

-- DropForeignKey
ALTER TABLE "public"."Asset" DROP CONSTRAINT "Asset_ownerId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Share" DROP CONSTRAINT "Share_assetId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Share" DROP CONSTRAINT "Share_createdById_fkey";

-- DropIndex
DROP INDEX "public"."Asset_createdAt_idx";

-- DropIndex
DROP INDEX "public"."Asset_ownerId_idx";

-- DropIndex
DROP INDEX "public"."Asset_status_idx";

-- DropIndex
DROP INDEX "public"."User_email_key";

-- AlterTable
ALTER TABLE "public"."Asset" DROP COLUMN "contentDeletedAt",
DROP COLUMN "hash",
DROP COLUMN "height",
DROP COLUMN "lastAccessedAt",
DROP COLUMN "name",
DROP COLUMN "risk",
DROP COLUMN "status",
DROP COLUMN "storageKey",
DROP COLUMN "thumbKey",
DROP COLUMN "updatedAt",
DROP COLUMN "width",
ADD COLUMN     "expiresAt" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "ext" TEXT NOT NULL,
ADD COLUMN     "kind" "public"."AssetKind" NOT NULL,
ADD COLUMN     "originalName" TEXT NOT NULL,
ADD COLUMN     "sha256" TEXT,
ADD COLUMN     "storedName" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "public"."Share" DROP COLUMN "createdById",
DROP COLUMN "downloadCount",
DROP COLUMN "expiresAt",
DROP COLUMN "maxDownloads",
DROP COLUMN "passwordHash",
ADD COLUMN     "createdBy" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "public"."User" DROP COLUMN "email",
ADD COLUMN     "externalId" TEXT NOT NULL;

-- DropEnum
DROP TYPE "public"."AssetRisk";

-- DropEnum
DROP TYPE "public"."AssetStatus";

-- CreateTable
CREATE TABLE "public"."Event" (
    "id" TEXT NOT NULL,
    "assetId" TEXT NOT NULL,
    "type" "public"."EventType" NOT NULL,
    "meta" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Event_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_externalId_key" ON "public"."User"("externalId");

-- AddForeignKey
ALTER TABLE "public"."Asset" ADD CONSTRAINT "Asset_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Share" ADD CONSTRAINT "Share_assetId_fkey" FOREIGN KEY ("assetId") REFERENCES "public"."Asset"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Share" ADD CONSTRAINT "Share_createdBy_fkey" FOREIGN KEY ("createdBy") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Event" ADD CONSTRAINT "Event_assetId_fkey" FOREIGN KEY ("assetId") REFERENCES "public"."Asset"("id") ON DELETE CASCADE ON UPDATE CASCADE;
