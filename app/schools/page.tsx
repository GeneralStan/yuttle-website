import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { CheckList, ProblemGrid, StepGrid } from "@/components/Blocks";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { IconCone, IconEye, IconNotebook, IconPhone } from "@/components/Icons";
import { SafetyPortraits } from "@/components/SafetyPortraits";
import { QuoteBand } from "@/components/Testimonial";
import { faqs } from "@/lib/faq";
import { photos, routes, steps, testimonials } from "@/lib/site";

export const metadata: Metadata = { title: "Schools" };

export default function SchoolsPage() {
  return (
    <>
      <section className="bg-cream">
        <div className="page py-14 text-center md:py-20">
          <h1 className="display whitespace-pre-line text-[40px] leading-[44px] text-ink md:text-[80px] md:leading-[84px]">
            {"School transport,\nunder control"}
          </h1>
          <p className="mx-auto mt-5 max-w-[640px] text-base leading-[25px] text-ink/80 md:text-xl md:leading-[30px]">
            Yuttle gives transport teams live route visibility, verified boarding records and automated parent updates from one dashboard
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button href={routes.demo} size="lg" icon>
              Start a free trial
            </Button>
            <Button href={routes.demo} variant="secondary" size="lg">
              Book a demo
            </Button>
          </div>
        </div>
      </section>
      <ProblemGrid
        title="Running school transport on paper and phone calls"
        cards={[
          {
            title: "Repeated calls from parents for updates",
            body: "The front office answers the same question until the last bus arrives. Yuttle answers it before parents ask.",
            icon: <IconPhone size={26} />,
          },
          {
            title: "Registers and WhatsApp are not reliable",
            body: "You can’t prove who boarded from a paper list. Yuttle keeps a verified record of every trip.",
            icon: <IconNotebook size={26} />,
          },
          {
            title: "No visibility on who boarded the bus",
            body: "When a child is missing from class, nobody knows what happened. Yuttle knows the moment they board.",
            icon: <IconEye size={26} />,
          },
          {
            title: "Children waiting at the roadside for a late bus",
            body: "Yuttle provides real-time data to families to help them plan for pickups when the bus is nearby.",
            icon: <IconCone size={26} />,
          },
        ]}
      />
      <section className="bg-white">
        <div className="page grid items-center gap-6 py-16 lg:grid-cols-2 lg:gap-10 lg:py-[120px]">
          <div>
            <h2 className="display text-[34px] leading-9 text-ink md:text-[56px] md:leading-[62px]">
              Built for student safety, not fleet management
            </h2>
            <p className="mt-5 max-w-[560px] text-base leading-7 text-body md:text-lg">
              GPS trackers show where a vehicle is. Yuttle shows who boarded, when, and tells their parents. It runs on the phones your drivers already carry, with no extra hardware
            </p>
            <div className="mt-6">
              <CheckList
                items={[
                  "Verified boarding, not just a dot on a map",
                  "Parents told automatically, not by the front office",
                  "A record of every trip if anything goes wrong",
                ]}
              />
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={routes.demo} icon>
                Start a free trial
              </Button>
              <Button href={routes.demo} variant="secondary">
                Book a demo
              </Button>
            </div>
          </div>
          <SafetyPortraits girlSrc={photos.portraits.girl1} boySrc={photos.portraits.boyGreen} />
        </div>
      </section>
      <StepGrid title="Start small and prove it fast" steps={steps} />
      <QuoteBand {...testimonials.coordinator} />
      <CtaBand />
      <Faq items={faqs.schools} />
    </>
  );
}
