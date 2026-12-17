import Link from "next/link";
import { art } from "@/lib/site";

export function Logo({ size = "md" }: { size?: "md" | "sm" }) {
  const mark = size === "sm" ? 40 : 45;
  const word = size === "sm" ? "text-[22px] leading-[26px]" : "text-[24px] leading-7";
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue" aria-label="Yuttle home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={art.logoMark} alt="" width={mark} height={18} className="h-[18px] w-auto" />
      <span className={`font-sans font-bold tracking-[-0.03em] text-ink ${word}`}>
        yuttle<span className="text-ultramarine">.</span>
      </span>
    </Link>
  );
}
