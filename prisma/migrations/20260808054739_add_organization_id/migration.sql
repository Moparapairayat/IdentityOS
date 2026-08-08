-- CreateEnum
CREATE TYPE "OrganizationCategory" AS ENUM ('UNIVERSITY_COLLEGE', 'COMPANY_EMPLOYER', 'ONLINE_PLATFORM', 'CERTIFICATION_BODY', 'OTHER');

-- AlterTable
ALTER TABLE "academic_records" ADD COLUMN     "organization_id" TEXT;

-- AlterTable
ALTER TABLE "professional_certificates" ADD COLUMN     "organization_id" TEXT;

-- CreateTable
CREATE TABLE "organizations" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "code" TEXT,
    "logo_url" TEXT,
    "website_url" TEXT,
    "category" "OrganizationCategory" NOT NULL DEFAULT 'OTHER',
    "country" TEXT,
    "description" TEXT,
    "is_verified" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "organizations_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "organizations_user_id_idx" ON "organizations"("user_id");

-- CreateIndex
CREATE INDEX "organizations_category_idx" ON "organizations"("category");

-- CreateIndex
CREATE INDEX "academic_records_organization_id_idx" ON "academic_records"("organization_id");

-- CreateIndex
CREATE INDEX "professional_certificates_organization_id_idx" ON "professional_certificates"("organization_id");

-- AddForeignKey
ALTER TABLE "academic_records" ADD CONSTRAINT "academic_records_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "professional_certificates" ADD CONSTRAINT "professional_certificates_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "organizations" ADD CONSTRAINT "organizations_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
