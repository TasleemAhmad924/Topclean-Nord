import type { Metadata } from "next";
import { gewerbePages } from "@/lib/content/gewerbe";
import { immobilienPages } from "@/lib/content/immobilien";
import { sonderPages } from "@/lib/content/sonder";

export { propertyStoryPanels } from "@/lib/content/panels";
export { defaultProcess, standardLocations } from "@/lib/content/shared";

export interface ServicePageSection {
  title: string;
  body: string;
  points?: string[];
}

export interface ServicePageLink {
  label: string;
  href: string;
  description: string;
}

export interface ServicePageFaq {
  question: string;
  answer: string;
}

export interface StoryPanel {
  id: string;
  title: string;
  href: string;
  summary?: string;
  points: string[];
  image: {
    src: string;
    alt: string;
    caption: string;
    position?: string;
    zoom?: number;
  };
}

export interface ServicePageProof {
  before: string;
  after: string;
  label: string;
  title: string;
  caption: string[];
}

/**
 * One service page. Every page follows the same order on screen:
 * H1 + lead → answer block → scope → (proof) → audience → sections →
 * process → price factors → service area → FAQ → updated date → CTA + links.
 */
export interface ServicePageContent {
  canonical: string;
  /** Short service name: breadcrumb label and schema `serviceType`. */
  service: string;
  /** H1 – contains the service and Lübeck (or the region). */
  title: string;
  /** H1 with soft hyphens for display; falls back to `title`. */
  displayTitle?: string;
  /** ≤ 44 characters – the layout appends " | TopClean Nord" (≤ 60 in total). */
  metaTitle: string;
  /** ≤ 155 characters, ends with a call to action. */
  metaDescription: string;
  lead: string;
  /** Answer block directly below the hero: a question as H2 and 2–3 plain sentences. */
  answer: { question: string; text: string };
  scope: { title: string; intro?: string; points: string[] };
  audiences: string[];
  sections: ServicePageSection[];
  /** Overrides the shared four-step process. */
  process?: string[];
  priceFactors: string[];
  locations: string[];
  image?: {
    src: string;
    alt: string;
    caption: string;
    position?: string;
  };
  proof?: ServicePageProof;
  story?: StoryPanel[];
  breadcrumb?: { label: string; href: string };
  faq: ServicePageFaq[];
  related: ServicePageLink[];
  /** ISO date of the last content review; defaults to `contentUpdated`. */
  updated?: string;
}

export const servicePageContent: Record<string, ServicePageContent> = {
  ...immobilienPages,
  ...gewerbePages,
  ...sonderPages,
};

/** Pages rendered by app/[slug]. The others have their own route folder. */
export const dynamicServiceSlugs = [
  "gebaeudereinigung",
  "praxisreinigung",
  "bueroreinigung",
  "schulreinigung",
  "hotelreinigung",
  "fitnessstudio-reinigung",
  "hausmeisterservice",
  "winterdienst",
  "treppenhausreinigung",
  "glasreinigung",
  "grundreinigung",
  "bodenreinigung",
  "bauendreinigung",
  "privathaushalt-reinigung",
] as const;

export function getServicePageMetadata(content: ServicePageContent): Metadata {
  return {
    title: content.metaTitle,
    description: content.metaDescription,
    alternates: { canonical: content.canonical },
    openGraph: {
      title: `${content.metaTitle} | TopClean Nord`,
      description: content.metaDescription,
      url: content.canonical,
      type: "website",
      locale: "de_DE",
      siteName: "TopClean Nord Gebäudeservice GmbH",
    },
    twitter: {
      card: "summary_large_image",
      title: `${content.metaTitle} | TopClean Nord`,
      description: content.metaDescription,
    },
  };
}
