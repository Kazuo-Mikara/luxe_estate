-- CreateTable
CREATE TABLE "Property" (
    "id" SERIAL NOT NULL,
    "Address" TEXT NOT NULL,
    "Township" TEXT NOT NULL,
    "City" TEXT NOT NULL,
    "Country" TEXT NOT NULL,
    "FloorType" TEXT NOT NULL,
    "PropertyType" TEXT NOT NULL,
    "Bedrooms" INTEGER NOT NULL,
    "Bathrooms" INTEGER NOT NULL,
    "Area" TEXT NOT NULL,
    "Price" INTEGER NOT NULL,
    "PriceUnit" TEXT NOT NULL,
    "Description" TEXT NOT NULL,
    "SpecialFeatures" TEXT NOT NULL,
    "Ownership" TEXT NOT NULL,
    "FurnishingType" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Property_pkey" PRIMARY KEY ("id")
);
