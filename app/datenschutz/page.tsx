import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: `Datenschutzerklärung von ${site.name}: welche Daten beim Besuch der Website und bei Anfragen verarbeitet werden.`,
  alternates: { canonical: "/datenschutz" },
};

/*
 * Text supplied by the client (WBS generator, December 2026), stored unchanged in
 * lib/content/datenschutz.html except for three edits: the generator's <h1> is dropped
 * (the page renders its own), "TopClean" → "Top Clean" in the company name, and the space
 * removed from "https:// instagram.com". The page is static, so the file is read at build time.
 */
const policyHtml = readFileSync(path.join(process.cwd(), "lib/content/datenschutz.html"), "utf8");
/** One <section> per <h2>, so the policy uses the same heading/text split as the other legal pages. */
const policySections = policyHtml.split(/(?=<h2>)/).filter((part) => part.trim());

export default function PrivacyPage() {
  return (
    <div className="content-page page-width motif motif-grid motif-at-tr">
      <header className="content-head">
        <h1>Datenschutz&shy;erklärung</h1>
        <p className="page-updated">Stand: Dezember 2026</p>
      </header>
      <div className="content-body legal">
        {policySections.map((part, index) => (
          <section key={index} dangerouslySetInnerHTML={{ __html: part }} />
        ))}
      </div>
    </div>
  );
}
