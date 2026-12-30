import { editorialAssets } from "@/data/assets";
import { Service } from "@/types/content";

/**
 * Data-driven services catalog.
 * Note: Specific service scopes are structured for easy editing or replacement
 * via Supabase once the business owner confirms final offerings.
 */
export const services: Service[] = [
  {
    id: "srv-interior-decoration",
    slug: "interior-decoration",
    title: "Interior Decoration",
    summary:
      "Balanced interior styling, finishes, and spatial detailing tailored to homes and workplaces across Sunsari and eastern Nepal.",
    description: [
      "Good interiors do more than look polished on day one—they support daily routines, natural light, ventilation, and long-term maintenance in Nepal's climate.",
      "Our approach brings material selection, wall treatments, ceiling proportions, and lighting into a cohesive plan aligned with your room layout and budget.",
    ],
    highlights: [
      "Room-by-room layout and finish coordination",
      "Color palette, surface texture, and material guidance",
      "Lighting placement coordinated with ceiling geometry",
      "Practical detailing suited for everyday family or office use",
    ],
    processSteps: [
      {
        title: "Consultation & Site Walk",
        detail: "Review dimensions, natural light, existing structure, and functional goals on site.",
      },
      {
        title: "Material & Finish Selection",
        detail: "Align panels, ceiling profiles, trims, and color tones before work begins.",
      },
      {
        title: "Coordinated Execution",
        detail: "Carry out decoration works cleanly with clear sequencing across trades.",
      },
    ],
    idealFor: ["Living rooms", "Dining areas", "Entryways", "Full home refreshes"],
    image: editorialAssets.serviceInteriorDecoration,
    categoryId: "interiors",
    isFeatured: true,
    pendingConfirmation: true,
    sortOrder: 1,
  },
  {
    id: "srv-false-ceiling",
    slug: "false-ceiling",
    title: "False Ceiling & Lighting",
    summary:
      "Clean geometric ceilings with integrated cove lighting and recessed fixtures that define room volume and atmosphere.",
    description: [
      "Well-proportioned false ceilings conceal wiring and structural unevenness while allowing warm indirect lighting that transforms how a room feels from morning to evening.",
      "We plan framing, access clearances, and fixture cutouts carefully so the finished plane reads crisp and remains serviceable over time.",
    ],
    highlights: [
      "Multi-level and clean flat ceiling profiles",
      "Concealed LED cove and recessed downlight integration",
      "Coordination with fans, curtain tracks, and electrical routes",
      "Neat edge trims and smooth surface finishing",
    ],
    processSteps: [
      {
        title: "Ceiling Layout Mapping",
        detail: "Check ceiling height, beams, electrical drops, and ventilation points.",
      },
      {
        title: "Framing & Cutouts",
        detail: "Construct level framing and mark exact fixture and cove lighting positions.",
      },
      {
        title: "Boarding, Finish & Lighting Fit",
        detail: "Complete surface joints, paint preparation, and final lighting alignment.",
      },
    ],
    idealFor: ["Living spaces", "Bedrooms", "Showrooms", "Office receptions"],
    image: editorialAssets.serviceFalseCeiling,
    categoryId: "panels",
    isFeatured: true,
    pendingConfirmation: true,
    sortOrder: 2,
  },
  {
    id: "srv-wall-panels",
    slug: "wall-panels",
    title: "Wall Panels",
    summary:
      "Decorative wall cladding and fluted accent panels that introduce warmth, rhythm, and durable low-maintenance surfaces.",
    description: [
      "Feature walls and full-height panel systems bring architectural depth to flat rooms while protecting high-contact wall zones from wear and minor moisture.",
      "Whether paired with soft plaster walls or understated lighting strips, panels are installed with consistent joint lines and clean corner terminations.",
    ],
    highlights: [
      "Accent and fluted vertical panel compositions",
      "Precision edge trims and concealed fastening",
      "Moisture-conscious surface protection options",
      "Easy-to-wipe finishes suitable for busy households",
    ],
    processSteps: [
      {
        title: "Wall Assessment",
        detail: "Inspect wall plumbness, dampness, and electrical switch locations.",
      },
      {
        title: "Pattern & Trim Planning",
        detail: "Set vertical/horizontal alignment so joints break symmetrically.",
      },
      {
        title: "Installation & Detailing",
        detail: "Secure panels cleanly and finish corners, skirting, and ceiling junctions.",
      },
    ],
    idealFor: ["TV feature walls", "Bedhead walls", "Corridors", "Reception backdrops"],
    image: editorialAssets.serviceWallPanels,
    categoryId: "panels",
    isFeatured: true,
    pendingConfirmation: true,
    sortOrder: 3,
  },
  {
    id: "srv-sy-panel-solutions",
    slug: "pvc-sy-panel-solutions",
    title: "PVC / SY Panel Solutions",
    summary:
      "Insulated and lightweight panel solutions for partitions, extensions, roofing, and efficient modern structures.",
    description: [
      "Panelized building systems offer a practical route for upper-floor extensions, modular rooms, commercial enclosures, and durable exterior cladding.",
      "As referenced in the existing site documentation, Pathibhara supplies and installs SY Panel systems alongside PVC panel applications. Confirm exact product lines, thicknesses, and warranty terms during consultation.",
    ],
    highlights: [
      "Lightweight upper-floor extensions and partitions",
      "Thermal and acoustic insulated panel options",
      "Clean interlocking exterior and interior cladding",
      "Cost-estimate planning tool available online",
    ],
    processSteps: [
      {
        title: "Structural Scope & Sizing",
        detail: "Determine storey height, framing requirements, and panel thickness.",
      },
      {
        title: "Specification Confirmation",
        detail: "Select panel type, color finish, openings, and flashing details.",
      },
      {
        title: "Assembly & Weather Sealing",
        detail: "Install structural frame, panels, windows, and roof/corner trims.",
      },
    ],
    idealFor: ["Roof-top extensions", "Single-story homes", "Offices", "Warehouses & shops"],
    image: editorialAssets.serviceSyPanels,
    categoryId: "panels",
    isFeatured: true,
    pendingConfirmation: true,
    sortOrder: 4,
  },
  {
    id: "srv-residential-interiors",
    slug: "residential-interiors",
    title: "Residential Interiors",
    summary:
      "Calm, practical interior solutions for bedrooms, family rooms, renovations, and full-home upgrades.",
    description: [
      "Every home reflects the rhythm of the family living in it. We approach residential interiors with restraint, durable materials, and thoughtful storage and lighting proportions.",
      "From single-room refreshes to coordinated renovations alongside structural extensions, our focus stays on comfort and lasting finish quality.",
    ],
    highlights: [
      "Living, dining, and bedroom interior coordination",
      "Ceiling, wall finish, and lighting alignment",
      "Practical renovations of existing brick or concrete homes",
      "Material choices balanced for climate and upkeep",
    ],
    processSteps: [
      {
        title: "Lifestyle & Space Brief",
        detail: "Clarify priorities, room usage, natural light, and phased budget goals.",
      },
      {
        title: "Design Coordination",
        detail: "Establish finishes, proportions, and electrical/lighting layout.",
      },
      {
        title: "On-Site Transformation",
        detail: "Deliver interior work with tidy site coordination and transparent progress.",
      },
    ],
    idealFor: ["New homes", "Family residences", "Floor additions", "Room renovations"],
    image: editorialAssets.serviceResidential,
    categoryId: "interiors",
    isFeatured: true,
    pendingConfirmation: true,
    sortOrder: 5,
  },
  {
    id: "srv-commercial-interiors",
    slug: "commercial-interiors",
    title: "Commercial Interiors",
    summary:
      "Purposeful interior and exterior finishing for offices, retail shops, showrooms, and mixed-use buildings.",
    description: [
      "Commercial spaces need clarity, durability, and a welcoming first impression that supports daily customer and team flow.",
      "We help business owners align facade panels, interior ceilings, partitions, and lighting into clean, dependable spaces built for frequent use.",
    ],
    highlights: [
      "Office partitions, reception finishes, and lighting",
      "Durable shopfront cladding and commercial extensions",
      "Minimal-disruption scheduling where feasible",
      "Cohesive finish standards across public zones",
    ],
    processSteps: [
      {
        title: "Operational Brief",
        detail: "Map foot traffic, display needs, workspace zones, and timeline constraints.",
      },
      {
        title: "Specification & Quotation",
        detail: "Prepare clear scope options covering panels, ceilings, and fabrication.",
      },
      {
        title: "Build & Handover",
        detail: "Complete installation and inspect joints, lighting, and finishes together.",
      },
    ],
    idealFor: ["Offices", "Showrooms", "Retail shops", "Clinic & hospitality interiors"],
    image: editorialAssets.serviceCommercial,
    categoryId: "interiors",
    isFeatured: true,
    pendingConfirmation: true,
    sortOrder: 6,
  },
  {
    id: "srv-engineering-workshop",
    slug: "engineering-and-workshop",
    title: "Engineering & Workshop Services",
    summary:
      "Custom steel framing, staircases, balcony railings, structural supports, and workshop fabrication aligned with interior work.",
    description: [
      "Combining interior decoration with engineering and workshop fabrication allows cleaner transitions between structural steel, exterior panels, openings, and interior finishes.",
      "From exterior staircases and balcony railings to structural frames supporting panel extensions, fabrication is coordinated directly with on-site measurements.",
    ],
    highlights: [
      "Structural steel framing for panel builds and extensions",
      "Custom metal staircases, gates, and balcony railings",
      "Precision site measurement and bracket detailing",
      "Integrated coordination with interior and cladding teams",
    ],
    processSteps: [
      {
        title: "Site Measurement & Feasibility",
        detail: "Record exact spans, anchor points, clearances, and load considerations.",
      },
      {
        title: "Workshop Fabrication",
        detail: "Cut, weld, align, and prime components cleanly before site delivery.",
      },
      {
        title: "Installation & Finishing",
        detail: "Erect, level, secure, and coordinate seamlessly with adjacent panels.",
      },
    ],
    idealFor: ["Panel building frames", "Staircases & railings", "Gates & canopies", "Extensions"],
    image: editorialAssets.serviceEngineering,
    categoryId: "engineering",
    isFeatured: false,
    pendingConfirmation: true,
    sortOrder: 7,
  },
];
