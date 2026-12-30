import { Category } from "@/types/content";

export const projectCategories: Category[] = [
  {
    id: "all",
    slug: "all",
    name: "All Projects",
    description: "Complete portfolio of authentic site builds and interior works.",
    sortOrder: 0,
  },
  {
    id: "residential",
    slug: "residential",
    name: "Residential",
    description: "Homes, extensions, and panel-built living spaces.",
    sortOrder: 1,
  },
  {
    id: "commercial",
    slug: "commercial",
    name: "Commercial",
    description: "Shopfronts, commercial buildings, and workplace exteriors.",
    sortOrder: 2,
  },
  {
    id: "renovation",
    slug: "renovation",
    name: "Renovation & Interiors",
    description: "Ceiling work, structural upgrades, and interior transformations.",
    sortOrder: 3,
  },
];

export const serviceCategories: Category[] = [
  {
    id: "interiors",
    slug: "interiors",
    name: "Interior Solutions",
    sortOrder: 1,
  },
  {
    id: "panels",
    slug: "panels",
    name: "Panel & Ceiling Systems",
    sortOrder: 2,
  },
  {
    id: "engineering",
    slug: "engineering",
    name: "Engineering & Workshop",
    sortOrder: 3,
  },
];
