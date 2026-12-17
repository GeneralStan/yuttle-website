import Link from "next/link";
import type { ReactNode } from "react";
import { IconArrow } from "./Icons";

type Variant = "primary" | "secondary";
type Size = "lg" | "md" | "sm";

const sizes: Record<Size, string> = {
  lg: "h-[52px] px-6 text-[15px] gap-2",
  md: "h-11 px-5 text-[15px] gap-2",
  sm: "h-[38px] px-4 text-sm gap-1.5",
};

const variants: Record<Variant, string> = {
  primary: "bg-blue text-white hover:bg-[#002080]",
  secondary: "bg-transparent text-ink border border-[#e4e8f0] hover:bg-white",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  icon = false,
  className = "",
  type = "button",
  onClick,
}: {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: boolean;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
}) {
  const cls = `inline-flex items-center justify-center rounded-full font-medium leading-5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue ${sizes[size]} ${variants[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {icon ? <IconArrow size={size === "sm" ? 14 : 16} /> : null}
    </>
  );
  if (href) {
    return (
      <Link href={href} className={cls} onClick={onClick}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} className={cls} onClick={onClick}>
      {inner}
    </button>
  );
}
