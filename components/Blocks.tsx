import type { ReactNode } from "react";
import { IconCheck } from "./Icons";

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  size = "h2",
}: {
  eyebrow?: ReactNode;
  title: string;
  lede?: string;
  align?: "left" | "center";
  size?: "display" | "h2" | "h1";
}) {
  const scale =
    size === "display"
      ? "text-[36px] leading-10 md:text-[80px] md:leading-[84px]"
      : size === "h1"
        ? "text-[40px] leading-[44px] md:text-[64px] md:leading-[70px]"
        : "text-[34px] leading-9 md:text-[56px] md:leading-[62px]";
  return (
    <div className={align === "center" ? "mx-auto max-w-[860px] text-center" : "max-w-[860px]"}>
      {eyebrow}
      <h1 className={`display text-ink ${scale} whitespace-pre-line`}>{title}</h1>
      {lede ? (
        <p className="mt-4 text-base leading-[25px] text-ink/80 md:mt-6 md:text-xl md:leading-[30px]">{lede}</p>
      ) : null}
    </div>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-base font-medium leading-6 text-ink">
          <IconCheck size={22} className="mt-0.5 shrink-0 text-ultramarine" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function StepGrid({
  title,
  steps,
  tone = "cream",
}: {
  title: string;
  steps: readonly { n: string; title: string; body: string }[];
  tone?: "cream" | "white";
}) {
  return (
    <section className={tone === "cream" ? "bg-cream" : "bg-white"}>
      <div className="page py-16 md:py-[120px]">
        <h2 className="display max-w-[16ch] text-[34px] leading-9 text-ink md:text-[56px] md:leading-[62px]">{title}</h2>
        <ol className="mt-10 grid gap-4 md:mt-12 md:grid-cols-4 md:gap-6">
          {steps.map((step) => (
            <li key={step.n} className="rounded-3xl bg-white p-6 md:min-h-[220px]">
              <p className="display text-[40px] leading-none text-ultramarine md:text-[56px]">{step.n}</p>
              <h3 className="display mt-4 text-[22px] leading-[26px] text-ink md:text-[26px] md:leading-[30px]">{step.title}</h3>
              <p className="mt-2 text-[15px] leading-6 text-body md:text-base md:leading-[25px]">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ProblemGrid({
  title,
  cards,
  titleClassName = "max-w-[18ch]",
}: {
  title: string;
  cards: { title: string; body: string; icon: ReactNode }[];
  titleClassName?: string;
}) {
  return (
    <section className="bg-white">
      <div className="page py-16 md:py-[120px]">
        <h2 className={`display ${titleClassName} text-[34px] leading-9 text-ink md:text-[56px] md:leading-[62px]`}>{title}</h2>
        <ul className="mt-10 grid gap-4 md:mt-12 md:grid-cols-2 md:gap-6">
          {cards.map((card) => (
            <li key={card.title} className="rounded-3xl border border-line bg-white p-6 md:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-mist text-ultramarine">{card.icon}</span>
              <h3 className="display mt-5 text-[22px] leading-[26px] text-ink md:text-[26px] md:leading-[30px]">{card.title}</h3>
              <p className="mt-2 text-[15px] leading-6 text-body md:text-base md:leading-[25px]">{card.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function NumberedNotes({ items }: { items: { n: string; title: string; body: string }[] }) {
  return (
    <ol className="mt-8 space-y-5">
      {items.map((item) => (
        <li key={item.n} className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5">
          <span className="row-span-2 mt-0.5 font-mono text-[13px] font-medium text-mono">{item.n}</span>
          <p className="font-semibold text-ink">{item.title}</p>
          <p className="text-[15px] leading-[22px] text-body">{item.body}</p>
        </li>
      ))}
    </ol>
  );
}
