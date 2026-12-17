import type { ReactNode } from "react";

export type BentoLayout = "default" | "mirrored" | "five" | "four" | "parents" | "quad" | "trio";
export type BentoKind = "portrait" | "split" | "split-reverse" | "overlay" | "feature";

export type BentoCard = {
  title: string;
  body: string;
  media?: ReactNode;
  kind?: BentoKind;
};

const areas = ["a", "b", "c", "d", "e", "f"] as const;

const defaultKinds: Record<BentoLayout, BentoKind[]> = {
  default: ["portrait", "split", "overlay", "portrait", "split-reverse", "overlay"],
  mirrored: ["portrait", "split", "overlay", "portrait", "split-reverse", "overlay"],
  five: ["portrait", "split", "overlay", "portrait", "split"],
  four: ["portrait", "split", "overlay", "overlay"],
  parents: ["portrait", "split", "portrait", "portrait"],
  quad: ["portrait", "portrait", "portrait", "portrait"],
  trio: ["feature", "feature", "feature"],
};

export function Bento({
  layout,
  cards,
  tone = "white",
}: {
  layout: BentoLayout;
  cards: BentoCard[];
  tone?: "white" | "muted";
}) {
  const kinds = defaultKinds[layout];
  return (
    <div className={`bento bento--${layout} ${tone === "muted" ? "bento--muted" : ""}`}>
      {cards.map((card, index) => {
        const kind = card.kind ?? kinds[index] ?? "portrait";
        const area = areas[index] ?? "a";
        return (
          <article key={card.title} className={`bento-card kind-${kind} area-${area}`}>
            {kind === "feature" ? (
              <>
                <div className="bento-card__copy">
                  <h3 className="display">{card.title}</h3>
                  <p>{card.body}</p>
                </div>
                <div className="bento-card__media">{card.media}</div>
              </>
            ) : kind === "split" || kind === "split-reverse" ? (
              <>
                <div className="bento-card__copy">
                  <h3 className="display">{card.title}</h3>
                  <p>{card.body}</p>
                </div>
                <div className="bento-card__media">{card.media}</div>
              </>
            ) : (
              <>
                <div className="bento-card__media">{card.media}</div>
                <div className="bento-card__copy">
                  <h3 className="display">{card.title}</h3>
                  <p>{card.body}</p>
                </div>
              </>
            )}
          </article>
        );
      })}
    </div>
  );
}
