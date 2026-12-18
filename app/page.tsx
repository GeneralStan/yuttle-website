import type { Metadata } from "next";
import { Bento } from "@/components/Bento";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { HeroHome } from "@/components/HeroHome";
import { MetricsNavy } from "@/components/MetricsNavy";
import { LivePhone } from "@/components/Mocks";
import { TestimonialCard } from "@/components/Testimonial";
import { Timeline } from "@/components/Timeline";
import { faqs } from "@/lib/faq";
import { art, testimonials } from "@/lib/site";

export const metadata: Metadata = {
  title: "Yuttle — Follow school runs with peace of mind",
};

const homeCards = [
  {
    title: "Routes and fleet in one place",
    body: "Create routes, stops and buses, then assign students, drivers and attendants",
    media: (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={art.bentoRoutes} alt="" className="h-auto max-h-[210px] w-auto object-contain" />
    ),
  },
  {
    title: "Caretakers get notified as well",
    body: "Guardians and caregivers get their own alerts through WhatsApp, no app needed.",
    media: (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={art.bentoCaretakers} alt="" className="h-auto max-h-[210px] w-auto object-contain" />
    ),
  },
  {
    title: "Track every bus in real time",
    body: "See every active bus, stop and arrival window on one live map",
    media: <LivePhone className="max-h-[230px] w-auto object-contain object-top" />,
  },
];

export default function HomePage() {
  const cards = [testimonials.coordinator, testimonials.owner, testimonials.parent];
  const more = [testimonials.dispatcher, testimonials.bursar, testimonials.head];
  return (
    <>
      <HeroHome />
      <Timeline />
      <section className="bg-cream">
        <div className="page py-16 md:py-[120px]">
          <h2 className="display text-[34px] leading-9 text-ink md:text-[56px] md:leading-[62px]">Every ride, accounted for</h2>
          <div className="mt-8 md:mt-10">
            <Bento layout="trio" cards={homeCards} />
          </div>
        </div>
      </section>
      <MetricsNavy />
      <section className="bg-white">
        <div className="page py-16 md:py-[120px]">
          <h2 className="display max-w-[14ch] text-[34px] leading-9 text-ink md:text-[56px] md:leading-[62px]">
            What people say about Yuttle
          </h2>
          <div className="mt-8 grid gap-4 md:mt-12 md:grid-cols-3 md:gap-6">
            {cards.map((card) => (
              <TestimonialCard key={card.role} {...card} />
            ))}
            {more.map((card) => (
              <div key={card.role} className="md:hidden">
                <TestimonialCard {...card} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
      <Faq items={faqs.home} />
    </>
  );
}
