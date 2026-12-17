"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { audiences, companyLinks, productLinks, routes } from "@/lib/site";
import { Button } from "./Button";
import { IconCaret, IconClose, IconMenu, IconPlus } from "./Icons";
import { Logo } from "./Logo";

type Group = "who" | "product" | "company";

const groups: { id: Group; label: string; items: readonly { label: string; href: string }[] }[] = [
  { id: "who", label: "Who it's for", items: audiences },
  { id: "product", label: "Product", items: productLinks },
  { id: "company", label: "Company", items: companyLinks },
];

export function Nav() {
  const [open, setOpen] = useState<Group | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<Group | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const baseId = useId();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    const onPointer = (event: MouseEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  useEffect(() => {
    if (!mobile) return;
    const root = menuRef.current;
    if (!root) return;
    const focusable = root.querySelectorAll<HTMLElement>("a, button");
    focusable[0]?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    root.addEventListener("keydown", onKey);
    return () => root.removeEventListener("keydown", onKey);
  }, [mobile]);

  const onMenuKey = (event: React.KeyboardEvent<HTMLDivElement>, id: Group) => {
    const items = event.currentTarget.querySelectorAll<HTMLAnchorElement>("a");
    const index = Array.from(items).indexOf(document.activeElement as HTMLAnchorElement);
    if (event.key === "ArrowDown") {
      event.preventDefault();
      items[Math.min(index + 1, items.length - 1)]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (index <= 0) {
        document.getElementById(`${baseId}-${id}`)?.focus();
      } else {
        items[index - 1]?.focus();
      }
    } else if (event.key === "Home") {
      event.preventDefault();
      items[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      items[items.length - 1]?.focus();
    }
  };

  return (
    <header className="site-nav" ref={navRef}>
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[80] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <div className="flex h-14 items-center justify-between lg:h-[84px]" style={{ paddingInline: "var(--nav-pad)" }}>
        <Logo size="sm" />
        <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
          {groups.map((group) => {
            const expanded = open === group.id;
            return (
              <div key={group.id} className="relative">
                <button
                  id={`${baseId}-${group.id}`}
                  type="button"
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 font-medium text-[15px] leading-5 text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue ${expanded ? "bg-[#e2e2e0]" : "hover:bg-[#f4eee3]"}`}
                  aria-expanded={expanded}
                  aria-controls={`${baseId}-panel-${group.id}`}
                  onClick={() => setOpen(expanded ? null : group.id)}
                  onKeyDown={(event) => {
                    if (event.key === "ArrowDown") {
                      event.preventDefault();
                      setOpen(group.id);
                      requestAnimationFrame(() => {
                        document.querySelector<HTMLAnchorElement>(`#${CSS.escape(`${baseId}-panel-${group.id}`)} a`)?.focus();
                      });
                    }
                  }}
                >
                  {group.label}
                  <IconCaret size={16} className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
                </button>
                <div
                  id={`${baseId}-panel-${group.id}`}
                  role="region"
                  aria-labelledby={`${baseId}-${group.id}`}
                  hidden={!expanded}
                  onKeyDown={(event) => onMenuKey(event, group.id)}
                  className="absolute left-0 top-[calc(100%+10px)] z-50 w-60 rounded-2xl border border-[#e4e8f0] bg-white p-2 shadow-menu"
                >
                  <ul className="flex flex-col gap-0.5">
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="block rounded-[10px] px-3.5 py-2.5 text-[15px] leading-5 text-ink hover:bg-well focus-visible:bg-well focus-visible:outline-none"
                          onClick={() => setOpen(null)}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </nav>
        <div className="flex items-center gap-3.5 lg:gap-6">
          <Link href={routes.login} className="hidden rounded-full px-6 py-3 font-medium text-[15px] leading-5 text-ink hover:bg-white lg:inline-flex">
            Log in
          </Link>
          <Button href={routes.demo} size="sm" icon className="lg:hidden">
            Start a free trial
          </Button>
          <Button href={routes.demo} size="md" icon className="hidden lg:inline-flex">
            Start a free trial
          </Button>
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue lg:hidden"
            aria-expanded={mobile}
            aria-controls="mobile-menu"
            onClick={() => setMobile(true)}
          >
            <span className="sr-only">Open menu</span>
            <IconMenu size={24} />
          </button>
        </div>
      </div>

      {mobile ? (
        <div className="fixed inset-0 z-[70] lg:hidden" role="presentation">
          <button type="button" className="absolute inset-0 bg-[#101218]/30" aria-label="Close menu" onClick={() => setMobile(false)} />
          <div
            ref={menuRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="absolute inset-x-0 top-0 max-h-[100dvh] overflow-y-auto bg-cream shadow-menu"
          >
            <div className="flex h-14 items-center justify-between px-4">
              <Logo size="sm" />
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full"
                onClick={() => {
                  setMobile(false);
                  menuButtonRef.current?.focus();
                }}
              >
                <span className="sr-only">Close menu</span>
                <IconClose size={22} />
              </button>
            </div>
            <div className="px-4 pb-8">
              <div className="overflow-hidden rounded-3xl bg-white">
                {groups.map((group) => {
                  const expanded = mobileGroup === group.id;
                  return (
                    <div key={group.id} className="border-b border-[#eef1f5]">
                      <button
                        type="button"
                        className="flex w-full items-center justify-between px-5 py-4 text-left font-medium text-ink"
                        aria-expanded={expanded}
                        onClick={() => setMobileGroup(expanded ? null : group.id)}
                      >
                        {group.label}
                        <IconPlus size={16} className={`text-body transition-transform ${expanded ? "rotate-45" : ""}`} />
                      </button>
                      {expanded ? (
                        <ul className="space-y-1 px-3 pb-4">
                          {group.items.map((item) => (
                            <li key={item.href}>
                              <Link
                                href={item.href}
                                className="block rounded-xl px-3 py-3 text-[15px] text-ink hover:bg-well"
                                onClick={() => setMobile(false)}
                              >
                                {item.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 flex flex-col gap-3">
                <Button href={routes.demo} size="lg" icon className="w-full" onClick={() => setMobile(false)}>
                  Start a free trial
                </Button>
                <Button href={routes.demo} variant="secondary" size="lg" className="w-full" onClick={() => setMobile(false)}>
                  Book a demo
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
