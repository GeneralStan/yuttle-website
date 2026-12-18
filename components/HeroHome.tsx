import Image from "next/image";
import { photos, routes } from "@/lib/site";
import { Button } from "./Button";

const heroPhotos = photos.hero;

/**
 * Repeats inside each half keep the row wider than a 5K viewport
 * (4 sets × (360px card + 12px gap) = 5952px). Two identical halves
 * make a translateX(-50%) loop land on the exact same frame.
 */
const SETS_PER_HALF = 4;
const railPhotos = Array.from({ length: SETS_PER_HALF }, () => heroPhotos).flat();

function HeroRailHalf({ labelled }: { labelled: boolean }) {
  return (
    <div className="hero-rail-group" aria-hidden={labelled ? undefined : true}>
      {railPhotos.map((photo, index) => {
        const primary = labelled && index < heroPhotos.length;
        const slot = index % heroPhotos.length;
        return (
          <div
            key={`${photo.src}-${index}`}
            className={`relative shrink-0${labelled && !primary ? " hero-rail-extra" : ""}`}
          >
          <div
            className="relative h-[300px] w-[240px] overflow-hidden rounded-[20px] md:h-[430px] md:w-[360px] md:rounded-3xl"
          >
            <Image
              src={photo.src}
              alt={primary ? photo.alt : ""}
              fill
              priority={primary}
              className="object-cover"
              sizes="(max-width: 768px) 240px, 360px"
            />
          </div>
          {slot === 1 && (
            <div className="pointer-events-none absolute left-[-113px] top-[79px] z-10 hidden items-center gap-2.5 rounded-2xl bg-white px-3 py-2.5 shadow-chip md:flex">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-mist text-xs font-semibold text-blue">●</span>
              <span>
                <span className="block whitespace-nowrap text-sm font-semibold leading-[18px] text-ink">Bus arriving</span>
                <span className="block whitespace-nowrap text-xs leading-4 text-body">Stop 4 · 4 min away</span>
              </span>
            </div>
          )}
          {slot === 2 && (
            <div className="pointer-events-none absolute left-[91px] top-[123px] z-10 hidden items-center gap-2.5 rounded-2xl bg-white px-3 py-2.5 shadow-chip md:flex">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[#eaf7f1] text-xs font-semibold text-verified">●</span>
              <span>
                <span className="block whitespace-nowrap text-sm font-semibold leading-[18px] text-ink">Student boarded</span>
                <span className="block whitespace-nowrap text-xs leading-4 text-body">Verified by attendant · 06:42</span>
              </span>
            </div>
          )}
          </div>
        );
      })}
    </div>
  );
}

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
      <div className="hero-rail mt-10 md:mt-16">
        <div className="hero-rail-viewport pb-2" tabIndex={0} role="group" aria-label="School run photos">
          <div className="hero-rail-track">
            <HeroRailHalf labelled />
            <HeroRailHalf labelled={false} />
          </div>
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
