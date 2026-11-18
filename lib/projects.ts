export type ProjectStat = { label: string; value: string };
import { gscFor } from "./gsc";

export type Project = {
  slug: string;
  name: string;
  domain: string;
  url: string;
  region: string;
  category: string;
  /** One line, shown on the home page strip and at the top of the case study. */
  summary: string;
  problem: string;
  built: string[];
  stack: string[];
  launchedAt?: string;
  trend?: { month: string; clicks: number }[];
  /**
   * Real numbers only. Leave empty until you have figures you can back up;
   * the stats block is hidden when this array is empty.
   * Example:
   * stats: [
   *   { label: "Search impressions", value: "123K" },
   *   { label: "Search clicks", value: "4.5K" },
   * ],
   * statsNote: "Google Search Console, last 3 months",
   */
  stats?: ProjectStat[];
  statsNote?: string;
  /** Screenshot in /public, e.g. "/work/printshopnearme.png" (1200x750 works well). */
  image?: string;
  /** Label for the "list your business" button. */
  listCta: string;
  /** Where that button goes. Point it at your real add-listing page if you have one. */
  listHref?: string;
};

const baseProjects: Project[] = [
  {
    slug: "printshopnearme",
    name: "Print Shop Near Me",
    domain: "printshopnearme.co.za",
    url: "https://printshopnearme.co.za",
    region: "South Africa",
    category: "Print shops",
    summary:
      "A South African directory that helps people find print shops near them and sends genuine enquiries to the shops listed.",
    problem:
      "People look for print services by location and by what they need printed. The directory needed fast pages that search engines can crawl at scale, and a reliable way to pass customer enquiries on to the businesses listed.",
    built: [
      "Fast, statically generated city and category pages built on Next.js server components",
      "A lead system that routes customer enquiries to listed print shops, charging prepaid credit per lead and refunding automatically if delivery fails",
      "Searchable business listings backed by a Supabase database",
      "Performance work to keep hosting costs low as traffic and crawler activity grow",
    ],
    launchedAt: "2025/11",
    stack: ["Next.js", "Supabase", "Tailwind CSS", "Vercel"],

    
  listCta: "List your print shop",
  image: "/work/printshopnearme.png"
  },
  {
    slug: "koreanmotorsparesnearme",
    name: "Korean Motor Spares Near Me",
    domain: "koreanmotorsparesnearme.co.za",
    url: "https://koreanmotorsparesnearme.co.za",
    region: "South Africa",
    category: "Motor spares",
    summary:
      "A South African directory of suppliers for Korean vehicle spares, organised by province and city.",
    problem:
      "People looking for spares for Korean vehicles search by make and by location. With thousands of listings, every page needed enough unique, useful content to stand on its own rather than repeat the same text.",
    built: [
      "Listing pages with unique descriptions and an FAQ for each business, marked up with structured data",
      "Breadcrumb navigation at every level, driven by real province and city data",
      "A province and city structure built around local searches",
      "A data pipeline that enriches listings with descriptions drawn from each business's own public information",
    ],
    launchedAt: "2026/05",
    stack: ["Next.js", "Supabase", "Tailwind CSS", "Vercel"],
   
    listCta: "List your spares business",
    image: "/work/koreanmotorsparesnearme.png"
  },

  // Add the US sites here when you are ready to feature them, using the same shape:
  // { slug: "roofernet", name: "Roofernet", domain: "roofernet.com", ... }
];
export const projects: Project[] = baseProjects.map((p) => ({ ...p, ...gscFor(p.slug) }));