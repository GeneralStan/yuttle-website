"use client";

import { useId, useState } from "react";
import type { FaqItem } from "@/lib/site";
import { IconPlus } from "./Icons";

export function Faq({
  title = "Frequently asked questions",
  items,
}: {
  title?: string;
  items: FaqItem[];
}) {
  const [open, setOpen] = useState<number | null>(null);
  const base = useId();
  return (
    <section className="bg-white">
      <div className="page grid gap-6 py-14 md:grid-cols-[minmax(280px,420px)_minmax(0,680px)] md:items-start md:gap-16 md:py-[120px]">
        <h2 className="display max-w-[16ch] text-[34px] leading-9 text-ink md:text-[56px] md:leading-[62px]">{title}</h2>
        <div>
          {items.map((item, index) => {
            const expanded = open === index;
            const panelId = `${base}-panel-${index}`;
            const buttonId = `${base}-button-${index}`;
            return (
              <div key={item.q} className="border-b border-[#e4e8f0]">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    className="flex w-full items-center justify-between gap-4 py-6 text-left font-medium text-[15px] leading-[22px] text-ink md:py-[26px] md:text-lg md:leading-[26px]"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setOpen(expanded ? null : index)}
                  >
                    <span>{item.q}</span>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#e4e8f0] text-ink md:h-9 md:w-9">
                      <IconPlus size={16} className={`transition-transform ${expanded ? "rotate-45" : ""}`} />
                    </span>
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!expanded} className="pb-6 pr-12 text-[15px] leading-6 text-body">
                  <p>{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
