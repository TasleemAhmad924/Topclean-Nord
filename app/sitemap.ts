import type { MetadataRoute } from "next";
import { guides } from "@/lib/guides";
import { servicePageContent } from "@/lib/servicePageContent";
import { contentUpdated, site } from "@/lib/site";

const priorityPaths = new Set([
  "/gebaeudereinigung",
  "/treppenhausreinigung",
  "/winterdienst",
  "/hausverwaltungen",
  "/unterhaltsreinigung",
  "/bueroreinigung",
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, lastModified: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: new URL(path, site.url).toString(),
    lastModified: new Date(`${lastModified}T12:00:00Z`),
    changeFrequency,
    priority,
  });

  return [
    entry("/", contentUpdated, 1, "weekly"),
    entry("/leistungen", contentUpdated, 0.8),
    ...Object.values(servicePageContent).map((page) =>
      entry(page.canonical, page.updated ?? contentUpdated, priorityPaths.has(page.canonical) ? 0.9 : 0.7, page.canonical === "/winterdienst" ? "weekly" : "monthly"),
    ),
    entry("/ratgeber", contentUpdated, 0.6),
    ...guides.map((guide) => entry(`/ratgeber/${guide.slug}`, guide.updated, 0.6)),
    entry("/ueber-uns", contentUpdated, 0.5),
    entry("/kontakt", contentUpdated, 0.6),
    entry("/impressum", contentUpdated, 0.1, "yearly"),
    entry("/datenschutz", contentUpdated, 0.1, "yearly"),
  ];
}
