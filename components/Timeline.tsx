"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { art } from "@/lib/site";
import { DelayNotice, PhoneTrip, TripReport } from "./Mocks";

type Step = {
  time: string;
  title: string;
  body: string;
  mobileBody?: string;
  visual: "dropoff" | "headsup" | "droppedoff" | "morning" | "boarding" | "phone" | "delay" | "report";
};

const dropoff: Step[] = [
  {
    time: "15:30",
    title: "Every child checked aboard",
    body: "The attendant confirms each child as they get on, so the school knows who left on which bus",
    visual: "dropoff",
  },
  {
    time: "15:52",
    title: "A heads-up before the bus arrives",
    body: "Parents get an alert when the bus is close to their stop, so no one waits at the roadside",
    visual: "headsup",
  },
  {
    time: "16:04",
    title: "Dropped off and confirmed",
    body: "Each child is marked as dropped off at their stop, caretakers & parents are notified.",
    mobileBody: "Each child is marked as dropped off at their stop, and their parents are told",
    visual: "droppedoff",
  },
  {
    time: "16:40",
    title: "The afternoon run, on record",
    body: "The trip is logged automatically, with who got off where and when, for the school’s records",
    visual: "phone",
  },
];

const pickup: Step[] = [
  {
    time: "06:38",
    title: "Parents stay in the loop",
    body: "Alerts when the bus is close, when their child boards and when they arrive, in the app or on WhatsApp",
    visual: "morning",
  },
  {
    time: "06:42",
    title: "One-tap boarding",
    body: "Attendants confirm each child as they board, and every boarding is timestamped",
    visual: "boarding",
  },
  {
    time: "06:51",
    title: "Delays handled for you",
    body: "When a route runs late, parents with children on that school route are automatically notified.",
    visual: "delay",
  },
  {
    time: "07:15",
    title: "Get a summary for every trip",
    body: "Receive daily trip summaries, attendance records and incident logs",
    visual: "report",
  },
];

const RAIL_LIGHT = "#e4e4e7";
const RAIL_INK = "#101218";
const RAIL_LG = 1024;
const RAIL_DESKTOP_STICKY_TOP = 112; // lg:top-28
const RAIL_DESKTOP_HEADING_HALF = 62; // md heading leading 62px, two lines at lg

type RailSeg = { el: HTMLElement; top: number; bottom: number };

/**
 * Timeline rail scroll-fill (approved v2 timing).
 * The black fill follows scroll exactly and moves back up when scrolling up.
 * It reaches step k's dot (k >= 2) when step k's time label centre crosses the anchor line:
 * the vertical middle of the sticky left heading on desktop (lg), and below lg the same px
 * distance from the top of the viewport. Before step 2 the fill starts at the bottom of dot 1
 * when step 1's time label centre crosses the anchor, then interpolates linearly to dot 2.
 * Dots turn black when reached and stay black. Reduced motion keeps the static look.
 */
function useTimelineRail(
  sectionRef: React.RefObject<HTMLElement | null>,
  olRef: React.RefObject<HTMLOListElement | null>,
  mode: string,
) {
  const reached = useRef(0);
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const ol = olRef.current;
    if (!section || !ol) return;
    reached.current = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    type Part = { dot: HTMLElement; line: HTMLElement | null; label: HTMLElement | null };
    const parts = (): Part[] =>
      (Array.from(ol.children) as HTMLElement[])
        .filter((c) => c.tagName === "LI")
        .map((li) => {
          const col = li.children[0] as HTMLElement;
          const content = li.children[1] as HTMLElement | undefined;
          return {
            dot: col.children[0] as HTMLElement,
            line: (col.children[1] as HTMLElement | undefined) ?? null,
            label: content ? content.querySelector("p") : null,
          };
        });

    let ps: Part[] = [];
    let centres: { y: number; x: number; h: number }[] = [];
    let labels: number[] = [];
    let segs: RailSeg[] = [];
    let overlay: HTMLDivElement | null = null;
    let built = false;
    let maxProbe = -Infinity; // furthest scroll probe seen while the step layout was settled
    const settled = () =>
      (Array.from(ol.querySelectorAll("img")) as HTMLImageElement[]).every((img) => img.complete && img.naturalWidth > 0);

    const clearInline = () => {
      ps.forEach((p) => {
        p.dot.style.transition = "";
        p.dot.style.backgroundColor = "";
        if (p.line) p.line.style.backgroundColor = "";
      });
    };
    const removeOverlay = () => {
      if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
      overlay = null;
      segs = [];
    };

    const build = () => {
      ps = parts();
      removeOverlay();
      if (reduce.matches || ps.length < 2) {
        clearInline();
        built = false;
        return;
      }
      const olRect = ol.getBoundingClientRect();
      centres = ps.map((p) => {
        const r = p.dot.getBoundingClientRect();
        return { y: r.top + r.height / 2 - olRect.top, x: r.left + r.width / 2 - olRect.left, h: r.height };
      });
      labels = ps.map((p) => {
        const el = p.label ?? p.dot;
        const r = el.getBoundingClientRect();
        // Ignore any temporary scroll-in translate on the step (or its ancestors), so the
        // cached label positions match the settled layout and the approved rail timing.
        let dy = 0;
        for (let n: HTMLElement | null = el; n && n !== document.body; n = n.parentElement) {
          const t = getComputedStyle(n).transform;
          if (t && t !== "none") dy += new DOMMatrixReadOnly(t).m42;
        }
        return r.top - dy + r.height / 2 + window.scrollY;
      });
      ps.forEach((p, i) => {
        p.dot.style.transition = "background-color 220ms ease";
        if (p.line) p.line.style.backgroundColor = RAIL_LIGHT;
        p.dot.style.backgroundColor = i <= reached.current ? RAIL_INK : RAIL_LIGHT;
      });
      const ov = document.createElement("div");
      ov.setAttribute("aria-hidden", "true");
      ov.className = "tl-rail-fill";
      for (let i = 0; i < ps.length - 1; i++) {
        const top = centres[i].y + centres[i].h / 2;
        const bottom = centres[i + 1].y - centres[i + 1].h / 2;
        const s = document.createElement("span");
        s.style.cssText = `position:absolute;width:1px;background:${RAIL_INK};transform-origin:top;transform:scaleY(0);left:${centres[i].x - 0.5}px;top:${top}px;height:${bottom - top}px;`;
        ov.appendChild(s);
        segs.push({ el: s, top, bottom });
      }
      ol.appendChild(ov);
      overlay = ov;
      built = true;
    };

    // Anchor: viewport y of the vertical middle of the sticky heading at lg; below lg, the same px distance.
    const anchorY = () => {
      const h2 = section.querySelector("h2");
      const block = h2?.parentElement;
      if (window.innerWidth >= RAIL_LG && h2 && block) {
        const top = parseFloat(getComputedStyle(block).top);
        const off = h2.getBoundingClientRect().top - block.getBoundingClientRect().top;
        return (Number.isNaN(top) ? RAIL_DESKTOP_STICKY_TOP : top) + off + h2.getBoundingClientRect().height / 2;
      }
      // Below lg the heading is not sticky and can be a different size, so measure a hidden
      // copy of the heading block laid out at the desktop column width (440px).
      if (block) {
        const clone = block.cloneNode(true) as HTMLElement;
        clone.setAttribute("aria-hidden", "true");
        clone.style.cssText =
          "position:fixed;left:-10000px;top:0;width:440px;visibility:hidden;pointer-events:none;margin:0;";
        document.body.appendChild(clone);
        const ch2 = clone.querySelector("h2");
        // Below md the heading uses the mobile type size; force the desktop (md+) size for this measurement.
        if (ch2 && window.innerWidth < 768) {
          ch2.style.fontSize = "56px";
          ch2.style.lineHeight = "62px";
        }
        let anchor: number | null = null;
        if (ch2) {
          const off = ch2.getBoundingClientRect().top - clone.getBoundingClientRect().top;
          anchor = RAIL_DESKTOP_STICKY_TOP + off + ch2.getBoundingClientRect().height / 2;
        }
        clone.remove();
        if (anchor != null) return anchor;
      }
      return RAIL_DESKTOP_STICKY_TOP + 60 + RAIL_DESKTOP_HEADING_HALF;
    };

    // Fill front (in ol coordinates). At step k's moment (k >= 2) the front sits at the top edge of dot k;
    // at step 1's moment it sits at the bottom edge of dot 1.
    const frontFor = (probe: number) => {
      const keys = centres.map((c, i) => (i === 0 ? c.y + c.h / 2 : c.y - c.h / 2));
      const n = labels.length;
      if (probe <= labels[0]) return keys[0];
      for (let k = 0; k < n - 1; k++) {
        if (probe <= labels[k + 1]) {
          const t = (probe - labels[k]) / (labels[k + 1] - labels[k]);
          return keys[k] + t * (keys[k + 1] - keys[k]);
        }
      }
      return keys[n - 1];
    };

    const update = () => {
      if (reduce.matches) return;
      if (!built) build();
      if (!built) return;
      const probe = window.scrollY + anchorY();
      const f = frontFor(probe);
      // Right after a tab switch the new step illustrations may not be loaded yet, so the steps are
      // temporarily shorter. Judge reached dots only on a settled layout, using the furthest probe seen.
      const ok = settled();
      if (ok) maxProbe = Math.max(maxProbe, probe);
      const fm = ok ? frontFor(maxProbe) : -Infinity;
      segs.forEach((s, i) => {
        let p = (f - s.top) / (s.bottom - s.top);
        p = Math.max(0, Math.min(1, p));
        s.el.style.transform = `scaleY(${p})`;
        if (fm >= s.bottom - 0.5 && reached.current < i + 1) reached.current = i + 1;
      });
      ps.forEach((pt, i) => {
        pt.dot.style.backgroundColor = i <= reached.current ? RAIL_INK : RAIL_LIGHT;
      });
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        update();
      });
    };
    const rebuild = () => {
      build();
      update();
    };
    const onReduce = () => {
      reached.current = 0;
      rebuild();
    };

    build();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", rebuild);
    window.addEventListener("load", rebuild);
    reduce.addEventListener?.("change", onReduce);
    const ro = new ResizeObserver(() => rebuild());
    ro.observe(ol);
    const onImgLoad = () => rebuild();
    const imgs = Array.from(ol.querySelectorAll("img")) as HTMLImageElement[];
    imgs.forEach((img) => img.addEventListener("load", onImgLoad));
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) rebuild();
    });
    return () => {
      cancelled = true;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", rebuild);
      window.removeEventListener("load", rebuild);
      reduce.removeEventListener?.("change", onReduce);
      ro.disconnect();
      imgs.forEach((img) => img.removeEventListener("load", onImgLoad));
      ps = parts();
      removeOverlay();
      clearInline();
    };
  }, [sectionRef, olRef, mode]);
}

function Visual({ kind }: { kind: Step["visual"] }) {
  if (kind === "phone") {
    return (
      <div className="mt-3 flex justify-center overflow-hidden rounded-[28px] bg-[#fcf9f6] py-8">
        <PhoneTrip />
      </div>
    );
  }
  if (kind === "delay") {
    return (
      <div className="mt-3 h-[240px] overflow-hidden rounded-[28px] md:h-[320px]">
        <DelayNotice window="07:20 – 07:25" />
      </div>
    );
  }
  if (kind === "report") {
    return (
      <div className="mt-3 h-[240px] overflow-hidden rounded-[28px] md:h-[320px]">
        <TripReport />
      </div>
    );
  }
  const src =
    kind === "boarding"
      ? art.timelineBoarding
      : kind === "morning"
      ? art.timelineMorning
      : kind === "headsup"
        ? art.timelineHeadsUp
        : kind === "droppedoff"
          ? art.timelineDroppedOff
          : art.timelineDropoff;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" className="mt-3 w-full rounded-[28px]" />
  );
}

export function Timeline({
  initial = "dropoff",
  lock,
}: {
  initial?: "dropoff" | "pickup";
  lock?: "dropoff" | "pickup";
}) {
  const [mode, setMode] = useState<"dropoff" | "pickup">(lock ?? initial);
  const sectionRef = useRef<HTMLElement>(null);
  const olRef = useRef<HTMLOListElement>(null);
  const active = lock ?? mode;
  const steps = active === "pickup" ? pickup : dropoff;
  const heading = active === "pickup" ? "From the home to the school gate" : "From the school to the front door";
  const ledeDesktop = "Every moment of the run, verified and shared with the right people.";
  const ledeMobile = "Every moment of the run, verified and shared with the right people";
  useTimelineRail(sectionRef, olRef, active);

  return (
    <section ref={sectionRef} className="bg-white">
      <div className="page grid gap-10 py-16 lg:grid-cols-[minmax(260px,440px)_minmax(0,1fr)] lg:gap-[76px] lg:py-[120px]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="inline-flex rounded-full bg-track p-1" role="radiogroup" aria-label="Run">
            {(["pickup", "dropoff"] as const).map((value) => {
              const selected = active === value;
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  disabled={Boolean(lock)}
                  onClick={() => setMode(value)}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize ${selected ? "bg-white text-ink shadow-seg" : "text-body"}`}
                >
                  {value === "pickup" ? "Pickup" : "Drop-off"}
                </button>
              );
            })}
          </div>
          <h2 className="display mt-5 text-[34px] leading-9 text-ink md:text-[56px] md:leading-[62px]">{heading}</h2>
          <p className="mt-4 hidden text-lg leading-7 text-body md:block">{ledeDesktop}</p>
          <p className="mt-3 text-[15px] leading-[22px] text-body md:hidden">{ledeMobile}</p>
        </div>
        <ol ref={olRef} className="tl-rail relative">
          {steps.map((step, index) => (
            <li key={step.time} className="grid grid-cols-[14px_1fr] gap-4 md:gap-7">
              <div className="flex flex-col items-center">
                <span className={`mt-1.5 h-2 w-2 rounded-full ${index === 0 ? "bg-ink" : "tl-dot bg-[#bdbdbd]"}`} />
                {index < steps.length - 1 ? <span className="tl-line mt-1 w-px flex-1 bg-[#bdbdbd]" /> : null}
              </div>
              <div className={index < steps.length - 1 ? "pb-10" : ""}>
                <p className="inline-flex rounded-md bg-[#f7f1e6] px-2.5 py-1 font-mono text-xs font-medium text-mono md:text-[13px]">
                  {step.time}
                </p>
                <h3 className="display mt-3 text-[22px] leading-[26px] text-ink md:text-[30px] md:leading-9">{step.title}</h3>
                {step.mobileBody ? (
                  <>
                    <p className="mt-2 hidden text-base leading-[25px] text-body md:block">{step.body}</p>
                    <p className="mt-2 text-[15px] leading-[22px] text-body md:hidden">{step.mobileBody}</p>
                  </>
                ) : (
                  <p className="mt-2 text-[15px] leading-[22px] text-body md:text-base md:leading-[25px]">{step.body}</p>
                )}
                <Visual kind={step.visual} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
