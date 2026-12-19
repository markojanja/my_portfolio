-- CreateEnum
CREATE TYPE "AvailabilityStatus" AS ENUM ('OPEN_TO_WORK', 'NOT_AVAILABLE');

-- CreateTable
CREATE TABLE "Availability" (
    "id" TEXT NOT NULL DEFAULT 'main',
    "status" "AvailabilityStatus" NOT NULL DEFAULT 'NOT_AVAILABLE',
    "message" TEXT NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Availability_pkey" PRIMARY KEY ("id")
);
