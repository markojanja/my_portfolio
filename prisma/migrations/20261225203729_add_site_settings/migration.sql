-- CreateTable
CREATE TABLE "Cv" (
    "id" TEXT NOT NULL DEFAULT 'main',
    "url" TEXT NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Cv_pkey" PRIMARY KEY ("id")
);
