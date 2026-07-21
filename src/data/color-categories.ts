// src/data/color-categories.ts
//
// Replaces the old `food-color-products.ts` (Natural/Synthetic/Lake/Liquid/"Hiiii")
// with the real 5-category catalogue from Aryan Chemicals.
//
// Images are placeholders borrowed from existing assets — swap the `image`
// field on each entry for a dedicated photo when you have one (marked TODO).

import syntheticImg from "@/assets/fc-synthetic.jpg";
import qualityImg from "@/assets/fc-quality.jpg";
import ingredientsImg from "@/assets/fc-ingredients.jpg";
import applicationsImg from "@/assets/fc-applications.jpg";
import rndImg from "@/assets/fc-rnd.jpg";

export interface ColorCategory {
  /** URL-safe slug, also used as the section anchor id */
  id: string;
  name: string;
  /** Original source page on aryanchemicals.com, kept for reference/QA */
  sourceUrl: string;
  applications: string[];
  image: string;
  accent: string;
}

export const colorCategories: ColorCategory[] = [
  {
    id: "synthetic-food-colors",
    name: "Synthetic Food Colors",
    sourceUrl: "https://aryanchemicals.com/synthetic-food-colors/",
    applications: [
      "Desserts",
      "Beverages",
      "Seasonings",
      "Confectionary",
      "Bakery Products",
      "Dairy Products & Pet Foods",
    ],
    image: syntheticImg, // TODO: replace with a dedicated photo
    accent: "color-mix(in oklab, #f5c518 60%, transparent)",
  },
  {
    id: "pharma-colors",
    name: "Pharma Colors",
    sourceUrl: "https://aryanchemicals.com/pharma-colors/",
    applications: [
      "Syrups",
      "Ointment",
      "Tablet coatings",
      "Compressed Tablets",
      "Hard & soft Gelatin Capsules",
    ],
    image: qualityImg, // TODO: replace with a dedicated photo
    accent: "color-mix(in oklab, #6b3fa0 55%, transparent)",
  },
  {
    id: "cosmetic-pigments-for-color-cosmetics",
    name: "Cosmetic Pigments for Color Cosmetics",
    sourceUrl:
      "https://aryanchemicals.com/cosmetic-pigments-for-color-cosmetics/",
    applications: [
      "Lipstick",
      "Lip Gloss",
      "Lip Balm",
      "Compact",
      "Mascara",
      "Blush",
      "Eyeliner",
      "Nail Paint",
      "Foundation",
      "Eye Shadow",
    ],
    image: ingredientsImg, // TODO: replace with a dedicated photo
    accent: "color-mix(in oklab, #c1123b 55%, transparent)",
  },
  {
    id: "personal-care-home-care-colors",
    name: "Personal Care & Home Care Colors",
    sourceUrl: "https://aryanchemicals.com/personal-care-home-care-colors/",
    applications: [
      // personal care
      "Bath Soap",
      "Hair Gel",
      "Lotions",
      "Hair Oil",
      "Toothpaste",
      "Deodorants",
      "After Shave",
      "Skin Creams",
      "Body Scrub",
      "Shower Gel",
      "Face Wash",
      "Shampoos/Conditioners",
      "Liquid Soap & Handwash",
      // home care
      "Toilet Cleaner",
      "Detergents",
      "Glass Cleaner",
      "Dish Wash Liquid",
      "Floor Cleaner",
    ],
    image: applicationsImg, // TODO: replace with a dedicated photo
    accent: "color-mix(in oklab, #2f4635 60%, transparent)",
  },
  {
    id: "inkjet-inks-dyes-for-stationary",
    name: "Inkjet Inks & Dyes for Stationary",
    sourceUrl: "https://aryanchemicals.com/inkjet-inks-dyes-for-stationary/",
    applications: [
      "Highlighters",
      "Markers",
      "Sketch-pens",
      "Stationery inks",
      "Inkjet inks",
    ],
    image: rndImg, // TODO: replace with a dedicated photo
    accent: "color-mix(in oklab, #b3AE63 60%, transparent)",
  },
];