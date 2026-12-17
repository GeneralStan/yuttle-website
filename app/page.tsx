import type { Metadata } from "next";
import { Bento } from "@/components/Bento";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { HeroHome } from "@/components/HeroHome";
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
      <section className="hidden bg-white md:block">
        <div className="page py-[60px]">
          <div className="rounded-[40px] bg-mist px-8 py-16 text-center md:px-16 md:py-[100px]">
            <p className="display text-[28px] leading-tight text-ink md:text-[40px]">
              Over <span className="text-[40px] text-navy md:text-[64px]">30 schools</span> and{" "}
              <span className="text-[40px] text-navy md:text-[64px]">5,000 families</span>
            </p>
            <p className="display mt-4 text-[28px] leading-tight text-ink md:text-[40px]">
              across <span className="text-[40px] text-navy md:text-[64px]">4 countries</span> and{" "}
              <span className="text-[40px] text-navy md:text-[64px]">10 cities</span>
            </p>
            <p className="display mt-4 text-[28px] leading-tight text-ink md:text-[40px]">
              trust <span className="text-[40px] text-navy md:text-[64px]">Yuttle</span> daily
            </p>
          </div>
        </div>
      </section>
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
