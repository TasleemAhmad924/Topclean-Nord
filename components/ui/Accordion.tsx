"use client";

import { useEffect, useId, useRef, useState, type HTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";

export interface AccordionItem {
  question: string;
  answer: string;
}

// Closed answers use hidden="until-found": they stay in the HTML for crawlers and are revealed by
// find-in-page and by text-fragment links (#:~:text=…) that AI answers and Google use to cite a passage.
// Browsers without support treat it like plain `hidden`.
// React 19.2 coerces `hidden` on built-in elements to a boolean, but passes attributes of custom
// elements through unchanged, so the panel is a (never-defined) <faq-answer> element.
declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "faq-answer": Omit<HTMLAttributes<HTMLElement>, "hidden"> & { hidden?: "until-found"; "data-index"?: number };
    }
  }
}

export function Accordion({ items }: { items: AccordionItem[] }) {
  const [openItems, setOpenItems] = useState<ReadonlySet<number>>(() => new Set([0]));
  const baseId = useId();
  const rootRef = useRef<HTMLDivElement>(null);

  // The browser opens a matched panel itself; mirror that into React state so the button stays in sync.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const onBeforeMatch = (event: Event) => {
      const index = Number((event.target as HTMLElement).dataset.index);
      if (Number.isNaN(index)) return;
      setOpenItems((current) => new Set(current).add(index));
    };
    root.addEventListener("beforematch", onBeforeMatch);

    // A text-fragment link can reveal a panel before hydration, so adopt panels the browser already opened.
    const alreadyOpen = Array.from(root.querySelectorAll<HTMLElement>("faq-answer:not([hidden])"), (panel) =>
      Number(panel.dataset.index),
    );
    if (alreadyOpen.length) setOpenItems((current) => new Set([...current, ...alreadyOpen]));

    return () => root.removeEventListener("beforematch", onBeforeMatch);
  }, []);

  const toggle = (index: number) =>
    setOpenItems((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });

  return (
    <div ref={rootRef} className="accordion divide-y divide-border border-t border-b border-border">
      {items.map((item, index) => {
        const isOpen = openItems.has(index);
        const panelId = `${baseId}-panel-${index}`;
        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="accordion-trigger group flex w-full items-center justify-between gap-6 py-7 text-left text-[17px] font-semibold text-ink"
              >
                <span className="transition-opacity duration-200 group-hover:opacity-70">{item.question}</span>
                <ChevronDown
                  aria-hidden
                  className="h-5 w-5 shrink-0 text-muted transition-transform duration-300 motion-reduce:transition-none"
                  style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                />
              </button>
            </h3>
            {/* Only `display: block` here (content-visibility needs a block box); never display:none/visibility. */}
            <faq-answer id={panelId} data-index={index} className="block" hidden={isOpen ? undefined : "until-found"}>
              <p className="accordion-answer pb-6 text-[15px] leading-relaxed text-muted">{item.answer}</p>
            </faq-answer>
          </div>
        );
      })}
    </div>
  );
}
