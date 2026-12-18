"use client";

import { useLayoutEffect, useRef, useState } from "react";

const stats = [
  { to: 30, label: "Schools" },
  { to: 5000, label: "Families" },
  { to: 4, label: "Countries" },
  { to: 10, label: "Cities" },
];

const COUNT_MS = 2500; // count-up duration per number
const TRIGGER = 0.35; // start when ~35% of the card is in view

function fmt(v: number, to: number) {
  const s = String(Math.round(v));
  return to >= 1000 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, ",") : s;
}

/** cubic-bezier(0.33, 0, 0.2, 1) easing for the count-up */
function bezier(x1: number, y1: number, x2: number, y2: number) {
  const cx = (t: number) => 3 * x1 * t * (1 - t) * (1 - t) + 3 * x2 * t * t * (1 - t) + t * t * t;
  const cy = (t: number) => 3 * y1 * t * (1 - t) * (1 - t) + 3 * y2 * t * t * (1 - t) + t * t * t;
  const dx = (t: number) => 3 * x1 * (1 - t) * (1 - 3 * t) + 3 * x2 * (2 * t - 3 * t * t) + 3 * t * t;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const d = dx(t);
      if (Math.abs(d) < 1e-6) break;
      t -= (cx(t) - x) / d;
    }
    if (!(t >= 0 && t <= 1)) {
      let lo = 0, hi = 1;
      t = x;
      for (let j = 0; j < 30; j++) {
        if (cx(t) < x) lo = t;
        else hi = t;
        t = (lo + hi) / 2;
      }
    }
    return cy(t);
  };
}
const easeCount = bezier(0.33, 0, 0.2, 1);

/**
 * Homepage metrics: layout D (statement left, stacked stat rows right)
 * in the navy palette. Motion starts when about 35% of the card is in view;
 * with prefers-reduced-motion the final state is shown straight away.
 */
export function MetricsNavy() {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(true); // server render = final state
  const [armed, setArmed] = useState(false); // transitions start only after the closed state
  const [values, setValues] = useState(stats.map((s) => s.to));

  useLayoutEffect(() => {
    const sec = ref.current;
    if (!sec) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setShown(false);
    setValues(stats.map(() => 0));
    let armRaf = 0;
    let armedNow = false;
    armRaf = requestAnimationFrame(() => {
      armRaf = requestAnimationFrame(() => {
        armedNow = true;
        setArmed(true);
        check();
      });
    });
    let raf = 0;
    const run = () => {
      setShown(true);
      const t0 = performance.now();
      const frame = (now: number) => {
        let done = true;
        const next = stats.map((s, i) => {
          const d = 450 + i * 130;
          const t = Math.min(1, Math.max(0, (now - t0 - d) / COUNT_MS));
          if (t < 1) done = false;
          return s.to * easeCount(t);
        });
        setValues(next);
        if (!done) raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    };

    // Trigger on the card itself: fraction of the card's height inside the viewport.
    const card = (sec.querySelector(".mn-card") as HTMLElement | null) ?? sec;
    let fired = false;
    let checkRaf = 0;
    const cleanupTrigger = () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    const check = () => {
      checkRaf = 0;
      if (fired || !armedNow) return;
      const b = card.getBoundingClientRect();
      if (b.height <= 0) return; // hidden (e.g. display:none)
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const vis = Math.max(0, Math.min(b.bottom, vh) - Math.max(b.top, 0));
      if (vis / b.height >= TRIGGER) {
        fired = true;
        cleanupTrigger();
        run();
      }
    };
    function onScroll() {
      if (!checkRaf) checkRaf = requestAnimationFrame(check);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      fired = true;
      cleanupTrigger();
      cancelAnimationFrame(checkRaf);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(armRaf);
    };
  }, []);

  return (
    <section ref={ref} className={"metrics-navy hidden bg-white md:block" + (shown ? " in" : "") + (armed ? " mn-armed" : "")}>
      <div className="page py-12 md:py-[60px]">
        <div className="mn-card">
          <p className="mn-say mn-rise" style={{ ["--d" as string]: 200 }}>
            Trusted by schools and families
          </p>
          <div className="mn-rows">
            {stats.map((s, i) => {
              const d = 350 + i * 130;
              return (
                <div className="mn-row" key={s.label} style={{ ["--d" as string]: d }}>
                  <span className="mn-n mn-rise" style={{ ["--d" as string]: d }}>
                    <span className="mn-nw">
                      <span className="mn-ghost" aria-hidden="true">
                        {fmt(s.to, s.to)}
                      </span>
                      <span className="mn-num">{fmt(values[i], s.to)}</span>
                    </span>
                  </span>
                  <span className="mn-lb mn-rise" style={{ ["--d" as string]: d + 80 }}>
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
