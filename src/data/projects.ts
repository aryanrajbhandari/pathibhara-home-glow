import { authenticSitePhotos } from "@/data/assets";
import { Project } from "@/types/content";

/**
 * Portfolio projects using authentic on-site photographs from the existing repository.
 * Note: Exact client names, cities, completion dates, and final post-handover photographs
 * are intentionally left unfabricated (`isPlaceholderDetails: true`) so the owner can
 * update metadata cleanly before full launch or migrate directly into Supabase.
 */
export const projects: Project[] = [
  {
    id: "prj-ceiling-lighting",
    slug: "geometric-ceiling-led-lighting",
    title: "Geometric Ceiling & LED Lighting",
    categoryId: "renovation",
    categoryLabel: "Renovation & Interiors",
    summary:
      "Multi-level false ceiling installation with recessed perimeter cove lighting and integrated downlights photographed during finishing.",
    description: [
      "This interior project features layered geometric ceiling framing paired with warm perimeter LED strips and recessed circular downlights to define the main living zone.",
      "The photograph was captured on site during the finishing phase prior to final floor clearing and furniture placement. It is included transparently as an authentic work-in-progress record from the existing Pathibhara repository.",
    ],
    location: "Eastern Nepal (exact site to be confirmed)",
    scope: [
      "Multi-level false ceiling framing",
      "Concealed warm LED cove lighting",
      "Recessed downlight integration",
      "Wall & opening trim coordination",
    ],
    materials: ["Ceiling board system (confirm spec)", "LED strip & downlight fixtures"],
    statusNote: "Authentic site photograph captured during finishing stage.",
    mediaSource: "authentic",
    isPlaceholderDetails: true,
    isFeatured: true,
    images: [
      {
        ...authenticSitePhotos.ceilingLighting,
        projectId: "prj-ceiling-lighting",
        isPrimary: true,
        sortOrder: 1,
      },
    ],
    relatedServiceSlugs: ["false-ceiling", "interior-decoration", "residential-interiors"],
    sortOrder: 1,
  },
  {
    id: "prj-two-story-residence",
    slug: "two-story-residential-panel-home",
    title: "Two-Story Residential Panel Home",
    categoryId: "residential",
    categoryLabel: "Residential",
    summary:
      "Two-story insulated panel residence finished with horizontal exterior cladding, aluminum glazing, and custom balcony railing.",
    description: [
      "A two-level residential build utilizing interlocking horizontal panel cladding across both storeys, framed with bright aluminum sliding windows and a covered upper roof overhang.",
      "Workshop fabrication contributed the custom geometric balcony railing and exterior access staircase, connecting interior planning directly with structural metalwork.",
    ],
    location: "Eastern Nepal (exact site to be confirmed)",
    scope: [
      "Two-story panel wall cladding",
      "Custom geometric balcony railing",
      "Roof overhang with recessed lighting",
      "Aluminum window framing",
    ],
    materials: ["Insulated horizontal wall panels", "Fabricated steel railing", "Aluminum glazing"],
    statusNote: "Authentic site photograph from existing Pathibhara archive.",
    mediaSource: "authentic",
    isPlaceholderDetails: true,
    isFeatured: true,
    images: [
      {
        ...authenticSitePhotos.twoStoryResidential,
        projectId: "prj-two-story-residence",
        isPrimary: true,
        sortOrder: 1,
      },
    ],
    relatedServiceSlugs: ["pvc-sy-panel-solutions", "residential-interiors", "engineering-and-workshop"],
    sortOrder: 2,
  },
  {
    id: "prj-commercial-extension",
    slug: "commercial-building-panel-extension",
    title: "Commercial Building Panel Extension",
    categoryId: "commercial",
    categoryLabel: "Commercial",
    summary:
      "Multi-story commercial upper-floor addition wrapped in neutral insulated panels with blue-tinted glass curtain frontage.",
    description: [
      "Built above an active ground-floor commercial frontage, this lightweight upper extension minimizes dead load on the existing structure while creating enclosed commercial space.",
      "The facade pairs horizontal insulated cladding with a bright parapet fascia and aluminum-framed glazing along the street-facing elevation.",
    ],
    location: "Eastern Nepal (exact site to be confirmed)",
    scope: [
      "Upper-floor lightweight panel addition",
      "Street-facing cladding & glass frontage",
      "Protective balcony grille & railing",
      "Exterior flashing & fascia finishing",
    ],
    materials: ["Insulated panel system", "Aluminum & tinted glass facade", "Steel railing"],
    statusNote: "Authentic site photograph from existing Pathibhara archive.",
    mediaSource: "authentic",
    isPlaceholderDetails: true,
    isFeatured: true,
    images: [
      {
        ...authenticSitePhotos.commercialBuilding,
        projectId: "prj-commercial-extension",
        isPrimary: true,
        sortOrder: 1,
      },
    ],
    relatedServiceSlugs: ["commercial-interiors", "pvc-sy-panel-solutions", "engineering-and-workshop"],
    sortOrder: 3,
  },
  {
    id: "prj-single-story-home",
    slug: "single-story-panel-residence",
    title: "Single-Story Panel Residence",
    categoryId: "residential",
    categoryLabel: "Residential",
    summary:
      "Compact single-story residential panel build featuring a covered entry veranda, sliding windows, and pitched roof overhang.",
    description: [
      "Designed for efficient assembly, this single-story residence uses crisp horizontal panel walls set on a raised concrete plinth with a sheltered front porch.",
      "The photograph reflects on-site completion progress from the existing Pathibhara portfolio archive.",
    ],
    location: "Eastern Nepal (exact site to be confirmed)",
    scope: [
      "Single-story wall panel assembly",
      "Covered front porch roof & steel supports",
      "Window and door openings",
      "Perimeter railing installation",
    ],
    materials: ["Horizontal wall panels", "Corrugated roofing sheet", "Steel porch framing"],
    statusNote: "Authentic site photograph captured during late-stage assembly.",
    mediaSource: "authentic",
    isPlaceholderDetails: true,
    isFeatured: true,
    images: [
      {
        ...authenticSitePhotos.singleStoryHome,
        projectId: "prj-single-story-home",
        isPrimary: true,
        sortOrder: 1,
      },
    ],
    relatedServiceSlugs: ["pvc-sy-panel-solutions", "residential-interiors"],
    sortOrder: 4,
  },
  {
    id: "prj-renovation-extension",
    slug: "upper-floor-extension-steel-staircase",
    title: "Upper-Floor Extension & Steel Staircase",
    categoryId: "renovation",
    categoryLabel: "Renovation & Interiors",
    summary:
      "Panelized upper-storey extension constructed over an existing brick ground floor, connected via a custom exterior steel staircase.",
    description: [
      "Adding usable living space atop an existing masonry home requires lightweight construction and carefully aligned access.",
      "This project combines upper-level panel walls and roof overhang framing with a workshop-fabricated steel staircase and perimeter safety railing.",
    ],
    location: "Eastern Nepal (exact site to be confirmed)",
    scope: [
      "Upper-level lightweight panel enclosure",
      "Custom exterior steel staircase fabrication",
      "Balcony guardrail installation",
      "Sheltered pitched roof canopy",
    ],
    materials: ["Insulated wall panels", "Fabricated steel stair & railing", "Metal roofing"],
    statusNote: "Authentic site photograph captured during active construction.",
    mediaSource: "authentic",
    isPlaceholderDetails: true,
    isFeatured: false,
    images: [
      {
        ...authenticSitePhotos.renovationExtension,
        projectId: "prj-renovation-extension",
        isPrimary: true,
        sortOrder: 1,
      },
    ],
    relatedServiceSlugs: ["engineering-and-workshop", "pvc-sy-panel-solutions", "residential-interiors"],
    sortOrder: 5,
  },
  {
    id: "prj-mixed-use-workshop",
    slug: "mixed-use-workshop-residence",
    title: "Mixed-Use Workshop & Residence",
    categoryId: "commercial",
    categoryLabel: "Commercial",
    summary:
      "Two-level mixed-use building pairing an open ground-floor workshop bay and steel gate with panel-clad upper quarters.",
    description: [
      "Combining functional commercial workspace below with enclosed living or office rooms above, this structure pairs steel fabrication at street level with horizontal insulated cladding overhead.",
      "The ground floor features a wide folding steel gate and open span bay suited to workshop or showroom use.",
    ],
    location: "Eastern Nepal (exact site to be confirmed)",
    scope: [
      "Upper-level insulated panel enclosure",
      "Ground-floor wide-span workshop bay",
      "Custom folding steel gate & railing",
      "Window & pitched roof installation",
    ],
    materials: ["Horizontal panel cladding", "Structural steel gate & balcony", "Aluminum windows"],
    statusNote: "Authentic site photograph from existing Pathibhara archive.",
    mediaSource: "authentic",
    isPlaceholderDetails: true,
    isFeatured: false,
    images: [
      {
        ...authenticSitePhotos.residentialWorkshop,
        projectId: "prj-mixed-use-workshop",
        isPrimary: true,
        sortOrder: 1,
      },
    ],
    relatedServiceSlugs: ["engineering-and-workshop", "commercial-interiors", "pvc-sy-panel-solutions"],
    sortOrder: 6,
  },
];
