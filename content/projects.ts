/**
 * PROJECT CONTENT
 * ---------------------------------------------------------------------------
 * Every fact below is transcribed from the portfolio PDF. Nothing is invented.
 * To add / edit a project, edit this file and drop images in /public/projects/<slug>/
 * (see README.md → "Updating content").
 *
 * Optional fields (`role`, `year`) are simply hidden when left out.
 */
import manifest from "./images.generated.json";

export type CategoryId =
  | "residential"
  | "institutional"
  | "healthcare"
  | "interior"
  | "master-planning"
  | "exhibition";

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "residential", label: "Residential Architecture" },
  { id: "institutional", label: "Institutional Architecture" },
  { id: "healthcare", label: "Healthcare Architecture" },
  { id: "interior", label: "Interior Architecture" },
  { id: "master-planning", label: "Master Planning" },
  { id: "exhibition", label: "Exhibition & Pavilion Design" },
];

/** [x, y, w, h] as fractions (0–1) of the source image */
export type Rect = [number, number, number, number];

export interface Stage {
  /** short label taken from the drawing's own caption */
  label: string;
  rect: Rect;
  /** optional position (fractions of the source image) for the red stage number, if the default corner would sit over a caption */
  mark?: [number, number];
  /** optional polygon (fractions of the source image) when neighbouring captions overlap the rectangle */
  points?: [number, number][];
}

export interface ImageRef {
  /** file stem inside /public/projects/<slug>/ (without .webp) */
  stem: string;
  caption: string;
  /** grid span on the 12-column project grid (default 12) */
  span?: 4 | 5 | 6 | 7 | 8 | 12;
  /** crop style for photographs/renders only; drawings are never cropped */
  fit?: "contain" | "cover";
  /** forced aspect ratio for cover images e.g. "16/10" */
  ratio?: string;
}

export type Block =
  | { kind: "gallery"; title: string; intro?: string; images: ImageRef[] }
  | {
      kind: "concept";
      title: string;
      intro?: string;
      source: string; // stem of the diagram page
      stages: Stage[];
      /** 'original' keeps the drawing's own arrangement; 'strip' lays the stages side by side */
      layout?: "original" | "strip";
    }
  | { kind: "floorstack"; title: string; intro?: string };

export interface Project {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  typology: string;
  categories: CategoryId[];
  location?: string;
  year?: string;
  summary: string; // one-line, for the gallery
  description: string[]; // full paragraphs
  facts: { label: string; value: string }[];
  cover: string; // stem
  coverPosition?: string;
  role?: { heading?: string; lines: string[]; source?: string };
  blocks: Block[];
}

/* ------------------------------------------------------------------------- */
/* image helper                                                               */
/* ------------------------------------------------------------------------- */
type Dim = { w: number; h: number };
const M = manifest as Record<string, Dim>;

export function imageInfo(slug: string, stem: string) {
  const key = `${slug}/${stem}`;
  const d = M[key];
  if (!d) throw new Error(`Image not found in manifest: ${key}`);
  const base = `/projects/${slug}/${stem}`;
  const srcSet = [
    d.w > 640 ? `${base}-640.webp 640w` : null,
    d.w > 1280 ? `${base}-1280.webp 1280w` : null,
    `${base}.webp ${d.w}w`,
  ]
    .filter(Boolean)
    .join(", ");
  return { src: `${base}.webp`, srcSet, w: d.w, h: d.h };
}

const px = (W: number, H: number, x: number, y: number, w: number, h: number): Rect => [x / W, y / H, w / W, h / H];

/* ------------------------------------------------------------------------- */
/* PROJECTS                                                                   */
/* ------------------------------------------------------------------------- */
export const PROJECTS: Project[] = [
  {
    slug: "skywave",
    number: "01",
    title: "Skywave",
    subtitle: "Highrise Apartment",
    typology: "Highrise building",
    categories: ["residential"],
    location: "Pantheerankavu, Calicut, Kerala",
    summary:
      "Two interconnected 60 m residential towers joined by sky bridges, rising from a three-level parking podium and amenity deck.",
    description: [
      "A family-oriented residential development comprising two interconnected towers with elevated sky bridges, offering 2BHK and 3BHK residences. The design responds to the site’s natural terrain through sensitive site integration, efficient spatial planning and cohesive communal spaces.",
    ],
    facts: [
      { label: "Location", value: "Pantheerankavu, Calicut, Kerala" },
      { label: "Site area", value: "2.31 acres" },
      { label: "Build area", value: "337,782.3 sq.ft" },
      { label: "FSI", value: "3.32" },
      { label: "Height of building", value: "60 m" },
      { label: "Total no. of units", value: "248" },
    ],
    cover: "01-aerial-render",
    blocks: [
      {
        kind: "concept",
        title: "Concept evolution",
        intro:
          "The development sequence as drawn in the portfolio: zoning around the contour, the two-tower massing on a shared podium, and the final design.",
        source: "05-concept-diagrams",
        layout: "strip",
        stages: [
          { label: "Zoning", rect: [0.49, 0.01, 0.43, 0.315] },
          { label: "Building concept", rect: [0.49, 0.33, 0.43, 0.315] },
          { label: "Final design", rect: [0.49, 0.655, 0.43, 0.315] },
        ],
      },
      {
        kind: "gallery",
        title: "Spatial planning",
        intro: "Podium floor at the third-floor level and typical tower floors.",
        images: [
          { stem: "02-podium-plan", caption: "Podium floor — 3rd floor plan with site layout", span: 7 },
          { stem: "03-typical-floors", caption: "Typical floor plans of the two towers", span: 5 },
        ],
      },
      {
        kind: "gallery",
        title: "Section",
        intro: "Three basement parking levels, podium, and unit floors linked by bridges at five levels.",
        images: [{ stem: "04-section-aa", caption: "Section AA′ with level datum", span: 12 }],
      },
    ],
  },
  {
    slug: "leon-wave",
    number: "02",
    title: "Leon Wave",
    subtitle: "Highrise Apartment",
    typology: "Highrise building",
    categories: ["residential", "master-planning"],
    location: "Pantheerankavu, Calicut, Kerala",
    summary:
      "A 63 m co-living oriented tower of studio and 1BHK units, lifted over a parking podium with a shared amenity deck.",
    description: [
      "A contemporary co-living oriented residential development comprising studio and 1BHK units, conceived to cater to the evolving lifestyle of young urban residents. The design emphasises communal interaction through integrated recreational amenities, shared gathering spaces and landscaped social zones, fostering a vibrant and connected residential environment while responding to the site’s natural terrain.",
    ],
    facts: [
      { label: "Location", value: "Pantheerankavu, Calicut, Kerala" },
      { label: "Site area", value: "1.71 acres" },
      { label: "Build area", value: "2,47,058 sq.ft" },
      { label: "FSI", value: "3.3" },
      { label: "Height of building", value: "63 m" },
      { label: "Total no. of units", value: "336 (128 studio · 208 1BHK)" },
    ],
    cover: "01-aerial-render",
    blocks: [
      {
        kind: "concept",
        title: "Concept evolution",
        intro: "From the contour of the 1.71-acre plot to the final 63 m tower, as drawn in the portfolio.",
        source: "03-concept-diagrams",
        stages: [
          {
            label: "Site contour",
            rect: [0.29, 0.03, 0.45, 0.315],
            points: [[0.29, 0], [0.74, 0], [0.74, 0.345], [0.29, 0.345]],
          },
          {
            label: "Zoning",
            rect: [0.585, 0.245, 0.41, 0.315],
            mark: [0.8, 0.05],
            points: [[0.74, 0], [1, 0], [1, 0.56], [0.585, 0.56], [0.585, 0.345], [0.74, 0.345]],
          },
          {
            label: "Building concept",
            rect: [0.29, 0.38, 0.43, 0.40],
            points: [[0.29, 0.345], [0.585, 0.345], [0.585, 0.56], [1, 0.56], [1, 0.735], [0.72, 0.735], [0.72, 0.79], [0.29, 0.79]],
          },
          {
            label: "Final design",
            rect: [0.59, 0.625, 0.395, 0.35],
            points: [[0.29, 0.79], [0.72, 0.79], [0.72, 0.735], [1, 0.735], [1, 1], [0.29, 1]],
          },
        ],
      },
      {
        kind: "gallery",
        title: "Master plan",
        images: [{ stem: "02-master-plan", caption: "Master plan — 1.71 acres, FSI 3.3", span: 12 }],
      },
      {
        kind: "gallery",
        title: "Typical floors and unit types",
        intro: "Typical floor plan (6th–20th floor) with 22 units per floor, and the studio and 1BHK unit plans.",
        images: [
          { stem: "04-typical-floor", caption: "Typical floor plan, 6th–20th floor", span: 6 },
          { stem: "05-unit-types", caption: "1BHK Type A, B, C and studio unit plans", span: 6 },
        ],
      },
    ],
  },
  {
    slug: "indian-pavilion",
    number: "03",
    title: "Indian Pavilion",
    subtitle: "Expo 2025 Osaka, Kansai, Japan",
    typology: "Exhibition (thesis project)",
    categories: ["exhibition", "master-planning"],
    location: "Osaka, Kansai, Japan",
    summary:
      "A timeline-driven exhibition pavilion that narrates India’s past, present and future along a continuous spiral ramp.",
    description: [
      "Main theme of Expo: ‘Designing Future Society For Our Lives’. Sub-theme chosen: ‘Empowering Lives’.",
      "The design narrates India’s evolution from early civilisations and golden eras of learning to its dynamic present and visionary future. Each zone blends art, technology and architecture to create an experiential timeline, celebrating India’s heritage and its forward-looking vision. A seamless circulation connects the spaces, allowing visitors to experience India’s transformation and contribution toward shaping a sustainable and empowered global future.",
    ],
    facts: [
      { label: "Location", value: "Osaka, Kansai, Japan" },
      { label: "Site area", value: "1.7 acres" },
      { label: "Build area", value: "7200 sq.m" },
      { label: "Type", value: "Exhibition — thesis project" },
      { label: "Expo theme", value: "Designing Future Society For Our Lives" },
      { label: "Sub-theme", value: "Empowering Lives" },
    ],
    cover: "01-render",
    coverPosition: "50% 60%",
    role: {
      lines: ["B.Arch thesis project — DG College of Architecture, Kerala (2018–2023)."],
      source: "Portfolio (project type) and CV (education)",
    },
    blocks: [
      {
        kind: "concept",
        title: "Concept evolution",
        intro: "Six steps from the selected site to the final pavilion, as drawn in the portfolio.",
        source: "03-concept-diagrams",
        stages: [
          { label: "The site", rect: px(1819, 1819, 276, 72, 732, 517) },
          { label: "Zoning", rect: px(1819, 1819, 1042, 87, 705, 561) },
          { label: "Massing", rect: px(1819, 1819, 277, 710, 688, 478) },
          { label: "Exhibition", rect: px(1819, 1819, 1042, 688, 698, 500) },
          { label: "Building concept", rect: px(1819, 1819, 276, 1279, 695, 470) },
          { label: "Final design", rect: px(1819, 1819, 1042, 1254, 700, 459) },
        ],
      },
      {
        kind: "gallery",
        title: "Landscape master plan",
        images: [{ stem: "02-landscape-master-plan", caption: "Landscape master plan, softscape and hardscape features", span: 12 }],
      },
      {
        kind: "gallery",
        title: "Exhibition narrative",
        intro: "Ancient on the ground floor, Past and Present on the first floor and Future on the second floor.",
        images: [
          { stem: "04-exploded-axonometric", caption: "Exploded axonometric of the exhibition levels", span: 6 },
          { stem: "05-time-layers", caption: "Ancient · Past · Present · Future layers", span: 6 },
        ],
      },
      {
        kind: "gallery",
        title: "Technical development",
        images: [
          { stem: "06-temporary-structure", caption: "Temporary structure detail — exploded axonometrics", span: 6 },
          { stem: "07-sectional-view", caption: "Sectional view through the central water body and ramp", span: 6 },
        ],
      },
    ],
  },
  {
    slug: "hill-view-heaven",
    number: "04",
    title: "Hill View Heaven",
    subtitle: "Villa Project",
    typology: "Villa community",
    categories: ["residential", "master-planning"],
    location: "Wayanad, Kerala",
    summary: "A 30-villa residential community stepping down a hillside to a waterside clubhouse and recreation deck.",
    description: [
      "Designed around the natural contours of a gently sloping hillside and an existing water body, Hill View Heaven unfolds as a 30-villa residential community anchored by a waterside clubhouse and recreation deck. Following the site’s topography from the upper entry road down toward the water, low-rise villas with tropical pitched roofs and stone retaining walls step harmoniously into the landscape.",
      "Inside each compact unit, shaded verandahs, pocket courtyards and cross-ventilated layouts seamlessly link indoor living with the outdoors, finished in a grounded palette of warm timber, green stone and raw mineral textures.",
    ],
    facts: [
      { label: "Location", value: "Wayanad" },
      { label: "Site area", value: "191.14 cents" },
      { label: "No. of plots", value: "30" },
      { label: "Average area of 1 plot", value: "3.7 cents" },
    ],
    cover: "01-aerial-render",
    blocks: [
      {
        kind: "concept",
        title: "Concept evolution",
        intro: "Site, zoning, massing and final design, as drawn in the portfolio.",
        source: "03-concept-diagrams",
        stages: [
          { label: "Site", rect: [0.06, 0.035, 0.45, 0.343] },
          { label: "Zoning", rect: [0.505, 0.035, 0.47, 0.343] },
          { label: "Massing", rect: [0.06, 0.375, 0.45, 0.345] },
          { label: "Final design", rect: [0.505, 0.375, 0.47, 0.345] },
        ],
      },
      {
        kind: "gallery",
        title: "Master plan and site section",
        images: [{ stem: "02-master-plan", caption: "Master plan and Section AA′", span: 12 }],
      },
      {
        kind: "gallery",
        title: "Typical villa",
        images: [
          { stem: "04-villa-floor-plan", caption: "Typical villa floor plan", span: 6 },
          { stem: "05-villa-sections", caption: "Villa sections AA′ and BB′", span: 6 },
        ],
      },
      {
        kind: "gallery",
        title: "Visualisations",
        images: [
          { stem: "06-street-render", caption: "Villa and street views", span: 6, fit: "contain" },
          { stem: "07-interior-render", caption: "Interior views and material palette", span: 6, fit: "contain" },
        ],
      },
    ],
  },
  {
    slug: "edin-wood",
    number: "05",
    title: "Edin Wood",
    subtitle: "International Sports School",
    typology: "Campus",
    categories: ["institutional", "master-planning"],
    location: "Thannerkode, Palakkad, Kerala",
    summary: "An academic and sports campus organised around a central ground on a reclaimed quarry landscape.",
    description: [
      "An institutional campus designed on a reclaimed quarry landscape, transforming challenging terrain into a functional educational environment. The master plan organises academic and administrative blocks around sports and activity zones, creating a balanced relationship between built and open spaces while ensuring efficient circulation and land use.",
    ],
    facts: [
      { label: "Location", value: "Thannerkode, Palakkad, Kerala" },
      { label: "Site area", value: "12 acres" },
      { label: "Build area", value: "155,600 sq.ft" },
    ],
    cover: "01-campus-render",
    blocks: [
      {
        kind: "concept",
        title: "Concept evolution",
        intro: "Six steps from setbacks to the final campus layout, as drawn in the portfolio.",
        source: "02-concept-diagrams",
        stages: [
          { label: "Setbacks and coverage", rect: px(1819, 1819, 120, 85, 716, 513) },
          { label: "Ground placement", rect: px(1819, 1819, 969, 85, 716, 513) },
          { label: "Building blocks", rect: px(1819, 1819, 120, 622, 716, 573) },
          { label: "Road network", rect: px(1819, 1819, 969, 622, 716, 573) },
          { label: "Enclosure", rect: px(1819, 1819, 120, 1196, 716, 550) },
          { label: "Outer layer", rect: px(1819, 1819, 969, 1196, 716, 550) },
        ],
      },
      {
        kind: "gallery",
        title: "Master plan",
        images: [{ stem: "03-master-plan", caption: "Master plan with sports facilities and academic blocks", span: 12 }],
      },
      {
        kind: "gallery",
        title: "Visualisation and physical model",
        images: [{ stem: "04-aerial-and-model", caption: "Aerial view and miniature physical model at 1:250", span: 12 }],
      },
    ],
  },
  {
    slug: "aestra-skin-care-centre",
    number: "06",
    title: "Aestra Skin Care Centre",
    subtitle: "Hospital",
    typology: "Dermatology and aesthetic centre",
    categories: ["healthcare"],
    location: "Perinthalmanna, Kerala",
    summary:
      "A multi-level dermatology and aesthetic centre balancing clinical precision with a warm, privacy-oriented atmosphere.",
    description: [
      "A modern multi-level dermatology and aesthetic centre designed to blend clinical precision with a warm, premium atmosphere. The project focuses on efficient planning, privacy-oriented zoning and seamless circulation to enhance both patient comfort and operational efficiency.",
    ],
    facts: [
      { label: "Location", value: "Perinthalmanna, Kerala" },
      { label: "Client", value: "Dr. Irshad" },
      { label: "Site area", value: "50 cents" },
      { label: "Build area", value: "38170 sq.ft" },
    ],
    cover: "01-render",
    blocks: [
      { kind: "floorstack", title: "Floor-by-floor assembly", intro: "The four axonometric floor plans from the portfolio, stacked from the ground floor upward." },
      {
        kind: "gallery",
        title: "Axonometric floor plans",
        images: [
          { stem: "02-axo-ground-first", caption: "Ground and first floor plans", span: 6 },
          { stem: "03-axo-second-third", caption: "Second and third floor plans", span: 6 },
        ],
      },
      {
        kind: "gallery",
        title: "Sections",
        images: [
          { stem: "04-section-aa", caption: "Section AA′", span: 6 },
          { stem: "05-section-bb", caption: "Section BB′", span: 6 },
        ],
      },
    ],
  },
  {
    slug: "residence-at-dubai",
    number: "07",
    title: "Residence at Dubai",
    subtitle: "Internship project",
    typology: "Luxury villa",
    categories: ["residential"],
    location: "Dubai, UAE",
    summary: "A five-bedroom luxury villa with a private home theatre and a top-floor open gym with terrace garden.",
    description: [
      "A contemporary 5-bedroom luxury villa designed across Ground, First and Second floors, featuring a private home theatre and a top-floor open gym with terrace garden. Crafted to balance elegance, comfort and elevated lifestyle living in Dubai.",
    ],
    facts: [
      { label: "Location", value: "Dubai, UAE" },
      { label: "Client", value: "Mr. Thomas" },
      { label: "Site area", value: "11.5 cents" },
      { label: "Build area", value: "5054 sq.ft" },
      { label: "Type", value: "Internship project" },
    ],
    cover: "01-render",
    role: {
      lines: [
        "Internship project. Involved in the planning, concept development, detailed drawings, 3D modelling and presentations for a Dubai residential project.",
      ],
      source: "CV — Intern Architect, Archi Matrix (Kochi), Aug 2021 – Mar 2022",
    },
    blocks: [
      {
        kind: "gallery",
        title: "Floor plans",
        images: [
          { stem: "02-ground-floor-plan", caption: "Ground floor plan", span: 4 },
          { stem: "03-first-floor-plan", caption: "First floor plan", span: 4 },
          { stem: "04-second-floor-plan", caption: "Second floor plan", span: 4 },
        ],
      },
      {
        kind: "gallery",
        title: "Sections and technical development",
        images: [
          { stem: "05-section-aa", caption: "Section AA′", span: 4 },
          { stem: "06-section-bb", caption: "Section BB′", span: 4 },
          { stem: "07-section-cc", caption: "Section CC′ with Details A and B", span: 4 },
        ],
      },
    ],
  },
  {
    slug: "interior-detail-drawings",
    number: "08",
    title: "Interior",
    subtitle: "Detail working drawings",
    typology: "False ceiling · bedroom · wardrobe · console table · toilet",
    categories: ["interior"],
    summary: "Working-drawing set covering false ceilings, bedroom, wardrobe, console table and toilet detailing.",
    description: [
      "A set of interior detail drawings covering false ceiling plans, bedroom detailing, wardrobe and console table details, and toilet plans, sections and tile layouts — paired with rendered views and the material palette.",
    ],
    facts: [
      { label: "Scope", value: "False ceiling, bedroom, wardrobe, console table, toilet" },
    ],
    cover: "08-bedroom-render",
    blocks: [
      {
        kind: "gallery",
        title: "Visualisation",
        images: [
          { stem: "08-bedroom-render", caption: "Bedroom render", span: 6 },
          { stem: "09-wardrobe-render", caption: "Wardrobe and dressing views with material palette", span: 6 },
        ],
      },
      {
        kind: "gallery",
        title: "False ceiling",
        images: [
          { stem: "02-false-ceiling-ground", caption: "Ground floor false ceiling plan", span: 6 },
          { stem: "03-false-ceiling-first", caption: "First floor false ceiling plan", span: 6 },
        ],
      },
      {
        kind: "gallery",
        title: "Living, kitchen and bedrooms",
        images: [
          { stem: "04-kitchen-living", caption: "Dining and show kitchen · formal living", span: 6 },
          { stem: "05-bedrooms-kitchen", caption: "Master bedroom · parent’s bedroom · main kitchen", span: 6 },
        ],
      },
      {
        kind: "gallery",
        title: "Bedroom details",
        images: [
          { stem: "06-bedroom-details", caption: "Bedroom plans and wall elevation", span: 6 },
          { stem: "07-bedroom-sections", caption: "Bedroom details, elevation and sections", span: 6 },
        ],
      },
      {
        kind: "gallery",
        title: "Wardrobe and console table",
        images: [
          { stem: "10-wardrobe-details", caption: "Wardrobe details", span: 6 },
          { stem: "11-console-table", caption: "Console table details", span: 6 },
        ],
      },
      {
        kind: "gallery",
        title: "Toilet detail",
        images: [
          { stem: "12-toilet-detail", caption: "Toilet plan and tile layout", span: 4 },
          { stem: "13-toilet-legend", caption: "Legend and Section AA′", span: 4 },
          { stem: "14-toilet-sections", caption: "Sections BB′ and CC′", span: 4 },
          { stem: "15-toilet-sections-2", caption: "Section DD′ with rendered view", span: 6 },
        ],
      },
    ],
  },
];

export const FEATURED_SLUGS = ["skywave", "indian-pavilion", "hill-view-heaven", "aestra-skin-care-centre"];

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}
export function categoryLabel(id: CategoryId) {
  return CATEGORIES.find((c) => c.id === id)!.label;
}
