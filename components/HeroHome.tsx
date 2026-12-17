import Image from "next/image";
import { photos, routes } from "@/lib/site";
import { Button } from "./Button";

const tiles = [...photos.hero, photos.hero[0]];

export function HeroHome() {
  return (
    <section className="bg-cream">
      <div className="page pb-0 pt-10 text-center md:pt-[88px]">
        <h1 className="display text-[36px] leading-10 text-ink md:text-[80px] md:leading-[84px]">
          Follow school runs
          <span className="hero-line-2 block">with peace of mind</span>
        </h1>
        <p className="mx-auto mt-4 max-w-[720px] text-base leading-[25px] text-ink/80 md:mt-6 md:text-xl md:leading-[30px]">
          Live tracking and verified boarding for schools and the transport operators who supply their buses
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 md:mt-9">
          <Button href={routes.demo} size="lg" icon>
            Start a free trial
          </Button>
          <Button href={routes.demo} variant="secondary" size="lg">
            Book a demo
          </Button>
        </div>
      </div>
      <div className="relative mt-10 md:mt-16">
        <div className="no-scrollbar flex snap-x gap-3 overflow-x-auto px-4 pb-2 md:justify-center md:overflow-hidden md:px-0">
          {tiles.map((tile, index) => (
            <div key={`${tile.src}-${index}`} className="relative h-[300px] w-[240px] shrink-0 snap-start overflow-hidden rounded-[20px] md:h-[430px] md:w-[360px] md:rounded-3xl">
              <Image src={tile.src} alt={index === 4 ? "" : tile.alt} fill className="object-cover" sizes="(max-width: 768px) 240px, 360px" />
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute left-[18%] top-[18%] hidden items-center gap-2.5 rounded-2xl bg-white px-3 py-2.5 shadow-chip md:flex">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-mist text-xs font-semibold text-blue">●</span>
          <span>
            <span className="block text-sm font-semibold leading-[18px] text-ink">Bus arriving</span>
            <span className="block text-xs leading-4 text-body">Stop 4 · 4 min away</span>
          </span>
        </div>
        <div className="pointer-events-none absolute left-[58%] top-[28%] hidden items-center gap-2.5 rounded-2xl bg-white px-3 py-2.5 shadow-chip md:flex">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-[#eaf7f1] text-xs font-semibold text-verified">●</span>
          <span>
            <span className="block text-sm font-semibold leading-[18px] text-ink">Student boarded</span>
            <span className="block text-xs leading-4 text-body">Verified by attendant · 06:42</span>
          </span>
        </div>
        <div className="hero-fade" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
    </section>
  );
}
