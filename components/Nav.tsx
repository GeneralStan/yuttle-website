"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { audiences, companyLinks, productLinks, routes } from "@/lib/site";
import { Button } from "./Button";
import { IconCaret, IconClose, IconMenu } from "./Icons";
import { CaretRight } from "@phosphor-icons/react";
import { Logo } from "./Logo";

type Group = "who" | "product" | "company";

type NavGroup = { id: Group; label: string; items: readonly { label: string; href: string }[] };

const groups: NavGroup[] = [
  { id: "who", label: "Who it's for", items: audiences },
  { id: "product", label: "Product", items: productLinks },
  { id: "company", label: "Company", items: companyLinks },
];

// The approved mobile menu design lists Security under Company; the desktop dropdown stays as is.
const mobileCompanyLinks = [
  { label: "About", href: routes.about },
  { label: "Security", href: routes.security },
  { label: "Contact", href: routes.contact },
] as const;

const mobileGroups: NavGroup[] = groups.map((group) =>
  group.id === "company" ? { ...group, items: mobileCompanyLinks } : group,
);

export function Nav() {
  const [open, setOpen] = useState<Group | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<Group | null>("who");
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
    // Focus the dialog itself so opening the menu does not draw a focus ring on the logo.
    root.focus({ preventScroll: true });
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || focusable.length === 0) return;
      if (document.activeElement === root) {
        if (event.shiftKey) {
          event.preventDefault();
          focusable[focusable.length - 1].focus();
        }
        return;
      }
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
            onClick={() => {
              setMobileGroup("who");
              setMobile(true);
            }}
          >
            <span className="sr-only">Open menu</span>
            <IconMenu size={24} />
          </button>
        </div>
      </div>

      {mobile ? (
        <div
          ref={menuRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          tabIndex={-1}
          className="fixed inset-0 z-[70] flex flex-col outline-none lg:hidden"
        >
          <div
            className="absolute inset-0 bg-[#0a0a0a]/35"
            aria-hidden="true"
            onClick={() => {
              setMobile(false);
              menuButtonRef.current?.focus();
            }}
          />
          <div
            className="relative flex h-14 shrink-0 items-center justify-between bg-cream"
            style={{ paddingInline: "var(--nav-pad)" }}
          >
            <Logo size="sm" />
            <div className="flex items-center gap-5">
              <Link
                href={routes.login}
                className="rounded-md font-medium text-[14px] leading-5 text-[#111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
                onClick={() => setMobile(false)}
              >
                Log in
              </Link>
              <button
                type="button"
                className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded-full text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue"
                onClick={() => {
                  setMobile(false);
                  menuButtonRef.current?.focus();
                }}
              >
                <span className="sr-only">Close menu</span>
                <IconClose size={24} weight="regular" />
              </button>
            </div>
          </div>
          <div className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain">
            <div className="relative h-[512px] rounded-b-[24px] bg-white px-5 pb-6 pt-2 shadow-[0_5px_20px_rgba(0,0,0,0.09)]">
              {mobileGroups.map((group) => {
                const expanded = mobileGroup === group.id;
                const panelId = `${baseId}-mobile-panel-${group.id}`;
                return (
                  <div key={group.id} className={expanded ? "border-b border-[#e2e2e0]" : ""}>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-3.5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue"
                      aria-expanded={expanded}
                      aria-controls={panelId}
                      onClick={() => setMobileGroup(expanded ? null : group.id)}
                    >
                      <span className="display text-[22px] leading-[25px] text-[#111]">{group.label}</span>
                      <IconCaret size={24} weight="regular" className={`shrink-0 text-[#111] ${expanded ? "rotate-180" : ""}`} />
                    </button>
                    {expanded ? (
                      <ul id={panelId} className="pb-2.5">
                        {group.items.map((item) => (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              className="flex h-[46px] items-center justify-between text-[16px] leading-[23px] text-[#5c5c5c] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue"
                              onClick={() => setMobile(false)}
                            >
                              {item.label}
                              <CaretRight size={24} aria-hidden className="shrink-0 text-[#8a8a8a]" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                );
              })}
              <div className="absolute inset-x-5 top-[362px] flex flex-col gap-2.5 pt-10">
                <Button href={routes.demo} size="sm" className="w-full" onClick={() => setMobile(false)}>
                  Start a free trial
                </Button>
                <Button href={routes.demo} variant="secondary" size="sm" className="w-full" onClick={() => setMobile(false)}>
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
