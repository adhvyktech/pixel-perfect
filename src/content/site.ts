import { images, type ImageKey } from "./images";

export type NavChild = {
  to: string;
  label: string;
  description?: string;
};

export type NavItem = {
  to: string;
  label: string;
  children?: readonly NavChild[];
};

export const site = {
  name: "D’Dezignz Interiors",
  tagline: "Thoughtful spaces, Personalized living.",
  subTagline: "Thoughtfully Planned, Precisely Executed, Beautifully Delivered",
  instagramTagline: "Interiors That Speak Your Story — Beautiful Spaces. Better Living.",
  email: "desdezignz@gmail.com",
  phones: ["+91 63637 38685", "+91 92418 12825", "+91 99165 56582"],
  address: "VM9V+8V6, Gattahalli, Ghattihalli, Bengaluru, Karnataka - 560099",
  web3formsAccessKey:
    (import.meta.env as Record<string, string | undefined>)["VITE_WEB3FORMS_ACCESS_KEY"] ||
    "13d8aa91-792e-47d6-99a6-003f0125b5d8",
  socials: [
    {
      name: "Instagram",
      handle: "@ddezignzinteriors",
      url: "https://www.instagram.com/ddezignzinteriors/",
    },
    {
      name: "Facebook",
      handle: "DDezignzInteriors",
      url: "https://www.facebook.com/DDezignzInteriors",
    },
    {
      name: "Pinterest",
      handle: "@desdezignz",
      url: "https://in.pinterest.com/desdezignz/",
    },
    {
      name: "YouTube",
      handle: "@DDezignz-s4c",
      url: "https://www.youtube.com/@DDezignz-s4c",
    },
  ] as const,
  transformationReels: [
    {
      id: "DeClHBZzRDc",
      title: "Full Home Transformation — Site to Finish",
      duration: "0:30",
      videoSrc: "/videos/transformation-reel.mp4",
      poster: "living" as ImageKey,
      url: "https://www.instagram.com/reel/DeClHBZzRDc/",
    },
    {
      id: "DcduMnNEo_l",
      title: "Spatial Makeover & Bespoke Joinery Reveal",
      duration: "0:33",
      videoSrc: "/videos/transformation-reel-2.mp4",
      poster: "kitchen" as ImageKey,
      url: "https://www.instagram.com/reel/DcduMnNEo_l/",
    },
  ] as const,
  nav: [
    { to: "/", label: "Home" },
    { to: "/services", label: "Services" },
    {
      to: "/projects",
      label: "Projects",
      children: [
        {
          to: "/projects?category=New+Projects",
          label: "New Projects",
          description: "Concept-based residential interiors tailored to your lifestyle",
        },
        {
          to: "/projects?category=Commercial",
          label: "Commercial",
          description: "Clinics, offices & standardised retail spaces",
        },
        {
          to: "/projects?category=Renovations",
          label: "Renovations",
          description: "Practical, requirement-driven home & kitchen transformations",
        },
      ],
    },
    { to: "/journal", label: "Journal" },
    { to: "/about", label: "Studio" },
    { to: "/contact", label: "Contact" },
  ] as readonly NavItem[],
};

export const categories = [
  "All Projects",
  "New Projects",
  "Commercial",
  "Renovations",
] as const;

export type ProjectCategory = "New Projects" | "Commercial" | "Renovations";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  cover: ImageKey;
  gallery: ImageKey[];
  featured?: boolean;
  summary?: string;
};

const keys: ImageKey[] = [
  "living",
  "bedroom",
  "kitchen",
  "partition",
  "foyer",
  "lounge",
  "bedroomSuite",
  "bedroomWardrobe",
  "residenceLiving",
  "compactBedroom",
  "openPlanHall",
  "craftJoinery",
  "cabinetryDetail",
  "storage",
];

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’'&]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const newProjects = [
  "Archana’s Elegant Abode",
  "Ashwini & Pradeesh’s Home",
  "Godrej House",
  "Assetz House",
  "Hennur",
  "Horammavu",
  "Madipakkam",
  "Parkway Homes",
  "Eden Park House",
  "GPR House",
  "Kumbakonam House",
  "Housur House",
  "Meena Villa",
  "SJR Hamilton",
  "Ramamurthy Nagar House",
  "Anusharathy",
  "Paramathy",
  "Catherine",
];

const commercialProjects = [
  "Sri Balaji Dental Clinic",
];

const renovations = [
  "Ajeesh House Renovation",
  "Attrium House Renovation",
  "Praveena Raja House Renovation",
  "Pratheeba Vijay House Renovation",
  "Somasundarampalaya House Renovation",
  "GPR House Renovation",
];

export const projects: Project[] = [
  ...newProjects.map((title, i) => ({
    title,
    category: "New Projects" as const,
    i,
    summary: "Concept-based and thematic home interiors designed around the client’s lifestyle, requirements, and available space.",
  })),
  ...commercialProjects.map((title, i) => ({
    title,
    category: "Commercial" as const,
    i: i + 11,
    summary: "Consistent design themes across clinics and commercial spaces through standardised specifications, precise measurements, and coordinated execution.",
  })),
  ...renovations.map((title, i) => ({
    title,
    category: "Renovations" as const,
    i: i + 3,
    summary: "Maximising space and storage through practical, requirement-driven transformations that blend seamlessly with existing spaces.",
  })),
].map(({ title, category, i, summary }) => ({
  slug: slugify(title),
  title,
  category,
  cover: keys[i % keys.length]!,
  gallery: [1, 2, 3].map((d) => keys[(i + d) % keys.length]!),
  featured:
    (i < 3 && category === "New Projects") ||
    category === "Commercial",
  summary,
}));

export const imageOf = (k: ImageKey) => images[k];

export type Service = {
  slug: string;
  title: string;
  description: string;
  highlights: string[];
  image: ImageKey;
};

export const services: Service[] = [
  {
    slug: "complete-interiors",
    title: "Complete Interiors",
    description:
      "End-to-end home interiors based on your space, style, and budget — from modular kitchens and living rooms to bedrooms, storage, and complete residential transformations.",
    highlights: [
      "Personalized design concepts",
      "Seamless execution",
      "Spaces that reflect your lifestyle",
    ],
    image: "residenceLiving",
  },
  {
    slug: "custom-interiors",
    title: "Custom Interiors",
    description:
      "Tailored designs based on concepts and client requirements — from custom furniture and personalized themes to functional space planning and custom pooja units.",
    highlights: [
      "Unique designs for your lifestyle",
      "Personalized themes and materials",
      "Functional & aesthetic spaces",
    ],
    image: "partition",
  },
  {
    slug: "turnkey-projects",
    title: "Turnkey Projects",
    description:
      "From design to execution — one vision, one team, one complete turnkey solution for a hassle-free experience whether building new or upgrading an existing space.",
    highlights: [
      "Design, planning and execution",
      "Single-owner project management",
      "Timely handover with assured quality",
    ],
    image: "living",
  },
  {
    slug: "renovations-modifications",
    title: "Renovations & Modifications",
    description:
      "Complete revamps, partial modifications, or room upgrades with a cohesive look that blends seamlessly with your existing space and maximises storage.",
    highlights: [
      "Modern upgrades with timeless appeal",
      "Seamless blending with existing space",
      "Improved functionality and aesthetics",
    ],
    image: "kitchen",
  },
  {
    slug: "budget-friendly-solutions",
    title: "Budget-Friendly Solutions",
    description:
      "Thoughtful interior designs that balance aesthetics, functionality, and your budget — smart space planning with transparent pricing and no surprises in the bill.",
    highlights: [
      "Smart space planning",
      "Stylish yet cost-effective solutions",
      "Maximum value, lasting quality",
    ],
    image: "compactBedroom",
  },
  {
    slug: "factory-finish",
    title: "Factory Finish with Graded Materials",
    description:
      "Factory-finished interiors from our own Gattahalli manufacturing unit using durable, graded materials, cold-pressed laminates, and 2 mm PVC edge banding.",
    highlights: [
      "Premium graded materials",
      "Precision cutting & 2 mm PVC edge banding",
      "Faster production & cleaner installation",
    ],
    image: "craftJoinery",
  },
  {
    slug: "commercial-interiors",
    title: "Commercial & Institutional Interiors",
    description:
      "Consistent design themes across clinics, offices, chain stores, and government works through standardised specifications, precise measurements, and coordinated execution.",
    highlights: [
      "Clinics, offices & retail chain stores",
      "Standardised specs & precise measurements",
      "Government works (Metro, Airport projects)",
    ],
    image: "cabinetryDetail",
  },
];

export const capabilities = [
  { title: "Design & Consulting", note: "Concept development, spatial planning, and guided material selection." },
  { title: "Turnkey Execution", note: "Single-owner project management from site measurement to handover." },
  { title: "Custom Furniture (Single to Bulk)", note: "Complete custom furniture from individual statement pieces to full-home packages." },
  { title: "Teakwood & Wood Carving", note: "Handcrafted teakwood doors, pooja units, and detailed carved panels." },
  { title: "Precision Factory Joinery", note: "Cold-pressed laminates, diamond-blade cutting, and 2 mm PVC edge banding." },
  { title: "Fabrications, Glass & Mirror", note: "Custom structural metalwork, partitions, glass, and mirror installations." },
  { title: "False Ceiling & Lighting", note: "Ceiling forms, coves, and integrated lighting planned for mood and proportion." },
  { title: "Wallpaper, Curtains, Blinds & Carpets", note: "Curated soft furnishings, wall coverings, and acoustic finishes." },
  { title: "Decors & Mural Work", note: "Bespoke wall murals, resin-coated artwork, and finishing décor pieces." },
  { title: "Granite & Tiles Laying", note: "Precision stone, quartz, marble, and tile installation for floors and counters." },
  { title: "Plumbing & Electrical", note: "Concealed MEP points, kitchen plumbing, and lighting circuits planned with design." },
  { title: "Civil Work & Small Renovations", note: "Structural modifications, wall alterations, and rapid single-day upgrades." },
  { title: "Govt & Institutional Works", note: "Experienced execution for large-scale Metro, Airport, and commercial contracts." },
];

export const trustMetrics = [
  { value: "100+", label: "Clients Served", detail: "Across 10+ years of practice" },
  { value: "4.9 / 5", label: "Google Rating", detail: "Rated by our homeowners & clients" },
  { value: "6", label: "Women-Only FB Forums", detail: "Consistently recommended by members" },
  { value: "100%", label: "Transparent Billing", detail: "On-time delivery, no surprises in bill" },
] as const;

export const factoryProcesses = [
  {
    step: "01",
    title: "Cold-Pressed Laminates",
    description: "Offers reliable bonding and helps improve durability under varying climatic conditions.",
  },
  {
    step: "02",
    title: "Precision Cutting",
    description: "Calibrated cutting machine with a diamond blade ensures chip-free, precise, clean cutting of ply laminated on both sides.",
  },
  {
    step: "03",
    title: "2 mm PVC Edge Banding",
    description: "Used for factory-finished doors and racks — creating smooth, rounded, durable edges with no exposed sharp laminate edges.",
  },
] as const;

export type Testimonial = {
  name: string;
  source: string;
  rating: number;
  date: string;
  quote: string;
  highlight: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Hemanth Pudi",
    source: "Google Review",
    rating: 5,
    date: "Verified Client",
    highlight: "Completed on time with great material quality",
    quote:
      "Devi and her team did a wonderful job right from design phase and have completed the build in time. The team were open and responsive to our ideas and suggestions and ensured the outcome is as per our requirements without missing the functionality. The quality of the materials used was good and the final outcome was very good.",
  },
  {
    name: "Sankareswari Shunmugiah",
    source: "Google Review · Chennai",
    rating: 5,
    date: "Verified Client",
    highlight: "Executed our architect’s vision within budget",
    quote:
      "I recently completed my home interiors with Devi from D’Dezignz Interiors, and I’m genuinely very happy with the entire experience. Unlike the usual big interior companies who said they would only follow their standard designs, D’Dezignz allowed me to bring my own architect’s designs — and they executed exactly what we had envisioned. All our guests were amazed by the luxurious finish within budget.",
  },
  {
    name: "Arundathi Purushoth",
    source: "Google Review · Kitchen Renovation",
    rating: 5,
    date: "Verified Client",
    highlight: "Transformed a cluttered kitchen in a single day",
    quote:
      "From the design to the execution, she recommended what was practical, budget-friendly, and beautiful. Though she first said it might take 5 days, she pushed her limits and got it done in just one day — from 8:00 AM to 10:00 PM. The kitchen now feels twice as spacious, and I truly enjoy cooking and organizing in it.",
  },
  {
    name: "Sara Kumar",
    source: "Google Review",
    rating: 5,
    date: "Verified Client",
    highlight: "Seamless coordination & design ability",
    quote:
      "Devi & Team, you are the consummate professional and I am in awe of your design abilities and seamless coordination skills. I absolutely adore my home and I am forever grateful to you and your team.",
  },
  {
    name: "Geetu Venkat",
    source: "Google Review",
    rating: 5,
    date: "Verified Client",
    highlight: "Patient illustrations & dedicated team",
    quote:
      "She has patiently explained the design to us with proper illustrations done on Zoom calls. She customizes according to our needs and requests, and came up with unique designs even better than our reference images. The team she has to implement her project is very dedicated and committed to work.",
  },
];

export const reviewSummaryInsights = [
  "Devi is dedicated and explores all options before finalizing the final design.",
  "Understands client needs and guides them throughout the design process.",
  "Completes projects in a timely manner — even smaller renovations.",
  "Interior designs are practical, durable, and useful in daily life.",
  "Praised for professionalism, commitment, and attention to detail.",
] as const;

export type Article = {
  slug: string;
  title: string;
  category: string;
  cover: ImageKey;
  excerpt?: string;
  body?: string;
};

export const articles: Article[] = [
  { slug: "interior-planning", title: "Interior Planning", category: "Planning", cover: "living" },
  { slug: "aesthetics", title: "Aesthetics", category: "Design", cover: "foyer" },
  { slug: "vastu", title: "Vastu", category: "Planning", cover: "hero" },
  { slug: "home-handover-checklist", title: "Home Handover Checklist", category: "Guides", cover: "study" },
  { slug: "plumbing-best-practices", title: "Plumbing Best Practices", category: "Guides", cover: "kitchen" },
  { slug: "why-kitchen-first", title: "Why Kitchen First?", category: "Kitchen", cover: "kitchen" },
  { slug: "main-factors-in-kitchen-design", title: "Main Factors in Kitchen Design", category: "Kitchen", cover: "kitchen" },
  { slug: "dos-and-donts-of-kitchen-design", title: "Do’s and Don’ts of Kitchen Design", category: "Kitchen", cover: "kitchen" },
  { slug: "integral-parts-of-a-fully-functional-kitchen", title: "Integral Parts of a Fully Functional Kitchen", category: "Kitchen", cover: "kitchen" },
  { slug: "bedroom-planning", title: "Bedroom Planning", category: "Bedroom", cover: "bedroom" },
  { slug: "planning-your-childs-bedroom", title: "Planning Your Child’s Bedroom", category: "Bedroom", cover: "bedroom" },
];
