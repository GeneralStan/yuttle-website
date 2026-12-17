"use client";

import { useEffect } from "react";

export function ScrollEdges() {
  useEffect(() => {
    const root = document.documentElement;
    const update = () => {
      root.classList.toggle("is-scrolled", window.scrollY > 8);
      const more = window.scrollY + window.innerHeight < document.documentElement.scrollHeight - 24;
      root.classList.toggle("has-more", more);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      <div className="scroll-edge scroll-edge--top" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="scroll-edge scroll-edge--bottom" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </>
  );
}
