import { ManagedImage } from "@/types/content";

/**
 * Centralized asset registry.
 * Distinguishes clearly between:
 *  - `authentic`: Real field photographs already present in `public/lovable-uploads/`.
 *  - `illustrative`: High-resolution editorial interior imagery created for visual direction
 *    until replaced with commissioned photography of completed Pathibhara projects.
 */

export const editorialAssets: Record<string, ManagedImage> = {
  heroInterior: {
    id: "editorial-hero-interior",
    url: "/images/hero-interior.jpg",
    alt: "Modern living room with warm ivory plaster walls, oak ceiling soffit, charcoal trim, and muted bronze pendant lighting",
    caption: "Illustrative editorial interior concept",
    source: "illustrative",
    aspectRatio: "16/9",
  },
  aboutStudio: {
    id: "editorial-about-studio",
    url: "/images/about-studio.jpg",
    alt: "Interior material board showing oak timber, fluted wall panels, travertine tiles, brushed bronze trims, and architectural drawings",
    caption: "Illustrative material & planning study",
    source: "illustrative",
    aspectRatio: "4/3",
  },
  serviceInteriorDecoration: {
    id: "editorial-service-interior-decoration",
    url: "/images/service-interior-decoration.jpg",
    alt: "Open-plan living and dining interior featuring textured beige walls, bespoke oak cabinetry, and bronze sconces",
    caption: "Illustrative interior decoration concept",
    source: "illustrative",
    aspectRatio: "4/3",
  },
  serviceFalseCeiling: {
    id: "editorial-service-false-ceiling",
    url: "/images/service-false-ceiling.jpg",
    alt: "Layered warm ivory gypsum false ceiling with concealed LED cove lighting and natural wood slat band",
    caption: "Illustrative false ceiling concept",
    source: "illustrative",
    aspectRatio: "4/3",
  },
  serviceWallPanels: {
    id: "editorial-service-wall-panels",
    url: "/images/service-wall-panels.jpg",
    alt: "Feature wall with vertical fluted timber slats paired with matte ivory stone panels and warm concealed lighting",
    caption: "Illustrative wall panel concept",
    source: "illustrative",
    aspectRatio: "4/3",
  },
  serviceSyPanels: {
    id: "editorial-service-sy-panels",
    url: "/images/service-sy-panels.jpg",
    alt: "Modern pavilion facade built with matte charcoal and warm off-white insulated sandwich panels",
    caption: "Illustrative insulated panel architecture",
    source: "illustrative",
    aspectRatio: "4/3",
  },
  serviceResidential: {
    id: "editorial-service-residential",
    url: "/images/service-residential.jpg",
    alt: "Calm residential bedroom featuring custom oak headboard paneling, warm ivory linen, and soft recessed lighting",
    caption: "Illustrative residential interior concept",
    source: "illustrative",
    aspectRatio: "4/3",
  },
  serviceCommercial: {
    id: "editorial-service-commercial",
    url: "/images/service-commercial.jpg",
    alt: "Boutique commercial reception area with oak desk, vertical timber slats, charcoal seating, and warm lighting",
    caption: "Illustrative commercial interior concept",
    source: "illustrative",
    aspectRatio: "4/3",
  },
  serviceEngineering: {
    id: "editorial-service-engineering",
    url: "/images/service-engineering.jpg",
    alt: "Organized fabrication and engineering workshop with structural frames, aluminum extrusions, and drafting table",
    caption: "Illustrative workshop & fabrication environment",
    source: "illustrative",
    aspectRatio: "4/3",
  },
};

export const authenticSitePhotos: Record<string, ManagedImage> = {
  ceilingLighting: {
    id: "site-ceiling-lighting",
    url: "/lovable-uploads/90f5d4a3-a89c-4a60-960c-a8596c3bb2b9.png",
    alt: "Recessed geometric false ceiling with warm LED cove strips and downlights photographed during finishing",
    caption: "Authentic site photo — ceiling & lighting finishing stage",
    source: "authentic",
    aspectRatio: "4/3",
    objectPosition: "50% 22%",
  },
  twoStoryResidential: {
    id: "site-two-story-residential",
    url: "/lovable-uploads/4f3e5f59-5610-4a30-a1ee-c03cd14c6444.png",
    alt: "Two-story residential panel home exterior with decorative balcony railing and aluminum windows",
    caption: "Authentic site photo — two-story residential build",
    source: "authentic",
    aspectRatio: "4/3",
    objectPosition: "50% 35%",
  },
  commercialBuilding: {
    id: "site-commercial-building",
    url: "/lovable-uploads/2e9c3f57-47f7-427a-a7c3-76cc833f1ebe.png",
    alt: "Multi-story commercial building extension featuring horizontal insulated panels and glass facade",
    caption: "Authentic site photo — commercial panel extension",
    source: "authentic",
    aspectRatio: "4/3",
    objectPosition: "50% 35%",
  },
  singleStoryHome: {
    id: "site-single-story-home",
    url: "/lovable-uploads/649eccfb-5645-4b73-849c-e3964b9597ba.png",
    alt: "Single-story insulated panel home with covered front porch and steel railing",
    caption: "Authentic site photo — single-story residential panel structure",
    source: "authentic",
    aspectRatio: "4/3",
    objectPosition: "50% 45%",
  },
  renovationExtension: {
    id: "site-renovation-extension",
    url: "/lovable-uploads/6175a676-c9ad-4a0d-8529-b7489642ff45.png",
    alt: "Upper-floor panel extension added above a brick ground floor with exterior steel staircase",
    caption: "Authentic site photo — upper-floor extension & steel stair",
    source: "authentic",
    aspectRatio: "4/3",
    objectPosition: "50% 38%",
  },
  residentialWorkshop: {
    id: "site-residential-workshop",
    url: "/lovable-uploads/4c178e1f-9d57-48ba-bd3f-93b9d8a40f81.png",
    alt: "Mixed-use residential and ground-floor workshop structure clad in horizontal panels with steel gate",
    caption: "Authentic site photo — mixed-use workshop & residence",
    source: "authentic",
    aspectRatio: "4/3",
    objectPosition: "50% 35%",
  },
};
