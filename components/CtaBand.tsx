import { art, routes } from "@/lib/site";
import { Button } from "./Button";

export function CtaBand() {
  return (
    <section className="bg-white" style={{ padding: "40px var(--page-pad) 60px" }}>
      <div className="relative mx-auto flex h-[360px] max-w-page items-center justify-center overflow-hidden rounded-[28px] bg-mist px-6 md:h-[446px] md:rounded-[40px] md:py-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={art.ctaLeft} alt="" className="pointer-events-none absolute left-0 top-0 hidden w-[136px] md:block" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={art.ctaRight} alt="" className="pointer-events-none absolute bottom-0 right-0 hidden w-[280px] md:block" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={art.ctaLeftMobile} alt="" className="pointer-events-none absolute left-0 top-0 w-[57px] md:hidden" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={art.ctaRightMobile} alt="" className="pointer-events-none absolute bottom-0 right-0 w-[142px] md:hidden" />
        <div className="relative z-10 mx-auto max-w-[640px] text-center">
          <h2 className="display text-[34px] leading-9 text-ink md:text-[64px] md:leading-[70px]">Try Yuttle for free</h2>
          <p className="mx-auto mt-2 max-w-[420px] text-sm md:max-w-none leading-5 text-body md:text-lg md:leading-7">
            Free 2-week trial on one route. No contract, no payment details
          </p>
          <div className="mt-5 flex justify-center md:mt-6">
            <Button href={routes.demo} size="lg" icon>
              Start a free trial
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
