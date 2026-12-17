import type { Metadata } from "next";
import { Bento } from "@/components/Bento";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { DelayNotice, LivePhone } from "@/components/Mocks";
import { QuoteBand } from "@/components/Testimonial";
import { faqs } from "@/lib/faq";
import { art, routes, testimonials } from "@/lib/site";

export const metadata: Metadata = { title: "Parents" };

export default function ParentsPage() {
  return (
    <>
      <section className="bg-cream">
        <div className="page py-14 text-center md:py-20">
          <h1 className="display text-[40px] leading-[44px] text-ink md:text-[64px] md:leading-[70px]">Know they’re safe</h1>
          <p className="mx-auto mt-5 max-w-[640px] text-base leading-[25px] text-ink/80 md:text-xl md:leading-[30px]">
            Track the school bus, get boarding alerts and know when your child arrives, without calling the school office
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button href={routes.contact} size="lg" icon>
              Share Yuttle with my school
            </Button>
            <Button href={routes.demo} variant="secondary" size="lg">
              Get the app
            </Button>
          </div>
        </div>
      </section>
      <section className="bg-white">
        <div className="page py-16 md:py-[120px]">
          <h2 className="display max-w-[16ch] whitespace-pre-line text-[34px] leading-9 text-ink md:text-[56px] md:leading-[62px]">
            {"The moments that matter,\nclearly confirmed"}
          </h2>
          <div className="mt-8 md:mt-12">
            <Bento
              layout="parents"
              tone="muted"
              cards={[
                {
                  title: "Live bus location",
                  body: "See where the bus is and how close it is to your stop",
                  media: (
                    <div className="flex h-full items-end justify-center overflow-hidden pt-6">
                      <LivePhone />
                    </div>
                  ),
                },
                {
                  title: "Boarding confirmation",
                  body: "Know the moment your children board the right bus",
                  media: (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={art.parentsBoarding} alt="" className="h-full w-full object-contain" />
                  ),
                },
                {
                  title: "Arrival alerts",
                  body: "A simple confirmation when the ride reaches school or home",
                  media: <DelayNotice />,
                },
                {
                  title: "Trusted guardians",
                  body: "Share visibility with the people who help with pickup and drop-off",
                  media: (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={art.parentsGuardians} alt="" className="h-full w-full object-contain object-bottom" />
                  ),
                },
              ]}
            />
          </div>
        </div>
      </section>
      <section className="bg-cream">
        <div className="page grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={art.parentsSplit} alt="" className="w-full" />
          <div>
            <h2 className="display text-[34px] leading-9 text-ink md:text-[56px] md:leading-[62px]">Want Yuttle at your school?</h2>
            <p className="mt-5 text-lg leading-7 text-body">
              Send your school’s transport team a ready-made note by email or WhatsApp. Schools can start with a small free trial
            </p>
            <div className="mt-8">
              <Button href={routes.contact} icon>
                Share Yuttle with my school
              </Button>
            </div>
          </div>
        </div>
      </section>
      <QuoteBand {...testimonials.parent} />
      <CtaBand />
      <Faq title="Questions parents ask" items={faqs.parents} />
    </>
  );
}
