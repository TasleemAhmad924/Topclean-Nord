import { site } from "@/lib/site";

/**
 * Verified company facts (founding year, team, insurance, memberships).
 * Renders nothing until the values in lib/site.ts are filled in – we never show
 * placeholders or invented claims.
 */
export function TrustFacts() {
  const facts = [
    { term: "Familiengeführt", detail: `${site.ownerRole}: ${site.owner}` },
    site.foundingDate ? { term: "Gegründet", detail: site.foundingDate } : null,
    site.employees ? { term: "Team", detail: site.employees } : null,
    site.insurance ? { term: "Versichert", detail: site.insurance } : null,
    site.memberships.length ? { term: "Mitglied", detail: site.memberships.join(", ") } : null,
  ].filter((fact): fact is { term: string; detail: string } => fact !== null);

  if (facts.length < 2) return null;

  return (
    <section className="trust-facts page-width" aria-label="Über die Top Clean Gebäudeservice GmbH">
      <dl>
        {facts.map((fact) => (
          <div key={fact.term}>
            <dt>{fact.term}</dt>
            <dd>{fact.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
