"use client";

import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { StoryPanel } from "@/lib/servicePageContent";

export function PropertyStory({
  panels,
  headingId,
  lead = "Treppenhausreinigung, Winterdienst, Hausmeisterservice und Glasreinigung – für ein einzelnes Haus oder einen ganzen Wohnungsbestand.",
  cta,
}: {
  panels: StoryPanel[];
  headingId: string;
  lead?: string;
  cta?: { label: string; href: string };
}) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const hoverTimer = useRef<number | undefined>(undefined);
  const baseId = useId();

  function select(index: number, focus = false) {
    const next = (index + panels.length) % panels.length;
    setActive(next);
    if (focus) {
      const tab = tabRefs.current[next];
      tab?.focus();
      tab?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const keys: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowDown: active + 1,
      ArrowLeft: active - 1,
      ArrowUp: active - 1,
      Home: 0,
      End: panels.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    select(keys[event.key], true);
  }

  const current = panels[active];

  return (
    <section className="objects" aria-labelledby={headingId}>
      <div className="page-width objects-layout">
        <div className="objects-rail">
          <h2 id={headingId} data-reveal="head">
            <span>Ein Ansprechpartner.</span> <span>Mehrere Objekte.</span>
          </h2>
          <p className="objects-lead">{lead}</p>

          <div className="objects-tabs" role="tablist" aria-label="Objektservices" onKeyDown={onKeyDown}>
            {panels.map((panel, index) => {
              const selected = index === active;
              return (
                <button
                  key={panel.id}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  id={`${baseId}-tab-${index}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  className="objects-tab"
                  onClick={() => {
                    window.clearTimeout(hoverTimer.current);
                    select(index);
                  }}
                  onMouseEnter={() => {
                    if (!window.matchMedia("(hover: hover)").matches) return;
                    // Short hover intent, so passing over the list on the way to the link does not switch tabs.
                    window.clearTimeout(hoverTimer.current);
                    hoverTimer.current = window.setTimeout(() => select(index), 180);
                  }}
                  onMouseLeave={() => window.clearTimeout(hoverTimer.current)}
                >
                  <span className="objects-tab-label">{panel.title}</span>
                  <ArrowUpRight aria-hidden size={18} strokeWidth={1.5} />
                </button>
              );
            })}
          </div>

          {cta && (
            <Link className="action-link action-link-light objects-cta" href={cta.href}>
              {cta.label} <ArrowUpRight aria-hidden size={18} strokeWidth={1.75} />
            </Link>
          )}
        </div>

        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${active}`}
          className="objects-stage"
          data-reveal="mask"
        >
          {panels.map((panel, index) => (
            <div
              key={panel.id}
              className={`objects-image${index === active ? " is-active" : ""}`}
              style={{ "--zoom": panel.image.zoom ?? 1 } as CSSProperties}
              aria-hidden={index !== active}
            >
              <Image
                src={panel.image.src}
                alt={panel.image.alt}
                fill
                sizes="(min-width: 1000px) 56vw, 100vw"
                style={{ objectPosition: panel.image.position }}
              />
            </div>
          ))}

          <span className="objects-caption">{current.image.caption}</span>

          <article className="objects-card" key={current.id}>
            <p className="objects-count">
              {active + 1} / {panels.length}
            </p>
            <h3>
              <Link href={current.href}>{current.title}</Link>
            </h3>
            {current.summary && <p>{current.summary}</p>}
            <ul>
              {current.points.map((point) => (
                <li key={point}>
                  <Check aria-hidden size={16} strokeWidth={2} />
                  {point}
                </li>
              ))}
            </ul>
            <Link className="objects-card-link" href={current.href}>
              {current.title} ansehen <ArrowUpRight aria-hidden size={16} strokeWidth={1.75} />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
