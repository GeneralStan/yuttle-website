"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Scroll-in reveal: as each heading, paragraph, button row, card, illustration and
 * timeline step comes into view, it sharpens, fades in and rises into place.
 * Matches the approved scroll-in preview. The navy metrics card is excluded
 * because it has its own opening.
 */

const DUR = 750;
const STAGGER = 90;
const MAX_STAGGER = 5;

type Item = HTMLElement;

function vis(el: Element) {
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== "hidden";
}
function inside(el: Element, sel: string) {
  return !!el.parentElement && !!el.parentElement.closest(sel);
}

function collect(section: Element): Item[] {
  const out: Item[] = [];
  const add = (el: Element | null, kind?: string) => {
    if (el && vis(el) && out.indexOf(el as Item) < 0) out.push(el as Item);
    if (kind && el) el.setAttribute("data-sr-kind", kind);
  };
  const isHero = !!section.querySelector(".hero-rail");
  // hero photo rail: fade + unblur only (no movement), so the marquee is untouched
  if (isHero) add(section.querySelector(".hero-rail"), "fade");

  section.querySelectorAll(".bento-card, figure").forEach((el) => add(el));
  section.querySelectorAll("li").forEach((li) => {
    if (inside(li, "form") || !vis(li)) return;
    const cls = typeof li.className === "string" ? li.className : "";
    const parent = li.parentElement!;
    if (parent.tagName === "OL" && li.children[0] && li.children[0].querySelector("span.rounded-full")) {
      // timeline step: animate the text + illustration column, leave the rail itself alone
      add(li.children[1]);
    } else if (/(^|\s)(rounded-3xl|rounded-\[)/.test(cls) || li.parentElement!.matches("ul.grid, ol.grid")) {
      add(li); // card-style list items
    }
  });
  // FAQ rows
  section.querySelectorAll("div.border-b").forEach((el) => {
    if (el.querySelector("button[aria-expanded]")) add(el);
  });
  // forms as one block
  section.querySelectorAll("form").forEach((el) => add(el));

  const marked = (el: Element) => out.some((u) => u !== el && u.contains(el));
  section.querySelectorAll("h1, h2, h3, p, blockquote, ul, ol, img").forEach((el) => {
    if (!vis(el) || marked(el) || out.indexOf(el as Item) >= 0) return;
    if (el.closest(".hero-rail") || el.closest("form")) return;
    if (el.tagName === "IMG") {
      // standalone illustrations / photos not already in a card
      if (el.closest("button, a")) return;
    }
    if (el.tagName === "UL" || el.tagName === "OL") {
      // lists: reveal each item if they are plain text rows, otherwise the list
      const lis = Array.prototype.filter.call(el.children, (c: Element) => c.tagName === "LI" && vis(c)) as Element[];
      if (
        el.tagName === "OL" &&
        el.children[0] &&
        el.children[0].children[0] &&
        el.children[0].children[0].querySelector("span.rounded-full")
      )
        return; // timeline: its steps are handled above
      if (lis.length) {
        lis.forEach((li) => {
          if (!marked(li) && out.indexOf(li as Item) < 0) add(li);
        });
        return;
      }
    }
    if (inside(el, "li")) return;
    add(el);
  });
  // button rows (hero / section CTAs)
  section.querySelectorAll("div, p").forEach((el) => {
    if (!vis(el) || marked(el) || el.closest("form")) return;
    if (el.matches('[role="radiogroup"], [role="tablist"]')) return; // timeline Pickup/Drop-off toggle stays put
    const kids = Array.prototype.filter.call(el.children, vis) as Element[];
    if (kids.length && kids.every((k) => k.matches("a, button")) && !out.some((u) => u.contains(el))) add(el);
  });
  // document order
  out.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
  return out;
}

export function ScrollReveal() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const main = document.querySelector("main");
    const releaseBoot = () => root.classList.remove("sr-boot");
    if (!main || reduce.matches) {
      releaseBoot();
      return;
    }

    let items: Item[] = [];
    let disposed = false;
    let started = false;
    const timers: number[] = [];
    const processed = new WeakSet<Element>();

    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).map((e) => e.target as Item);
        hit.sort((a, b) => items.indexOf(a) - items.indexOf(b));
        hit.forEach((el, i) => {
          const delay = Math.min(i, MAX_STAGGER) * STAGGER;
          el.style.setProperty("--sr-delay", delay + "ms");
          el.classList.add("sr-in");
          io.unobserve(el);
          timers.push(window.setTimeout(() => el.classList.add("sr-done"), delay + DUR + 80));
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.01 },
    );

    const sections = () =>
      Array.prototype.slice
        .call(main.querySelectorAll("section"))
        .filter(
          (s: Element) => !s.classList.contains("metrics-navy") && !s.querySelector(".metrics-navy"),
        ) as Element[];

    const register = (el: Item, shown: boolean) => {
      el.classList.add("sr-item");
      if (el.getAttribute("data-sr-kind") === "fade") el.classList.add("sr-fade");
      items.push(el);
      if (shown) {
        // content that appeared after the page was set up (e.g. a timeline tab switch)
        // shows straight away if it is already on screen, so it is never left invisible
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          el.classList.add("sr-in", "sr-done");
          return;
        }
      }
      io.observe(el);
    };

    const setup = () => {
      sections().forEach((section) => {
        processed.add(section);
        collect(section).forEach((el) => {
          if (!el.classList.contains("sr-item")) register(el, false);
        });
      });
    };

    // Items added later (Pickup/Drop-off tab switch) or sections swapped in.
    const scanNew = () => {
      if (!started || disposed) return;
      const known = new Set(items);
      // drop detached items
      items = items.filter((el) => el.isConnected);
      sections().forEach((section) => {
        const fresh = !processed.has(section);
        processed.add(section);
        collect(section).forEach((el) => {
          if (el.classList.contains("sr-item") || known.has(el)) return;
          // don't hide anything that sits inside an item that is already revealed
          const owner = el.parentElement?.closest(".sr-item");
          if (owner && owner.classList.contains("sr-in")) return;
          const rr = el.getBoundingClientRect();
          if (el.tagName === "IMG" && rr.top < window.innerHeight && rr.bottom > 0) return; // never blink out a visible image
          register(el, !fresh);
        });
      });
    };
    const mo = new MutationObserver(() => scanNew());
    // Images that had not loaded when the page was set up (common on client-side
    // navigation) have no size yet, so they are skipped. Pick them up once loaded,
    // while they are still below the screen.
    const onImgLoad = (e: Event) => {
      const t = e.target as Element | null;
      if (t && t.tagName === "IMG") scanNew();
    };
    main.addEventListener("load", onImgLoad, true);

    const onScroll = () => {
      items.forEach((el) => {
        if (!el.classList.contains("sr-in") && el.getBoundingClientRect().bottom < 0) {
          el.classList.add("sr-in", "sr-done");
          io.unobserve(el);
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const start = () => {
      if (disposed) return;
      started = true;
      setup();
      mo.observe(main, { childList: true, subtree: true });
      releaseBoot();
      (window as unknown as { __srItems?: Item[] }).__srItems = items;
    };

    // First load: wait for window load + 50ms, like the approved preview, while the
    // boot style keeps sections hidden. Later client-side navigations set up at once,
    // before paint, so the new page never flashes in.
    let onLoad: (() => void) | null = null;
    const firstLoad = root.classList.contains("sr-boot");
    if (firstLoad && document.readyState !== "complete") {
      onLoad = () => {
        timers.push(window.setTimeout(start, 50));
      };
      window.addEventListener("load", onLoad);
    } else if (firstLoad) {
      timers.push(window.setTimeout(start, 50));
    } else {
      start();
    }

    return () => {
      disposed = true;
      if (onLoad) window.removeEventListener("load", onLoad);
      mo.disconnect();
      main.removeEventListener("load", onImgLoad, true);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      timers.forEach((t) => clearTimeout(t));
      releaseBoot();
    };
  }, [pathname]);

  return null;
}
