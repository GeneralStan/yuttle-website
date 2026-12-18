import type { Metadata } from "next";
import { CheckList, ProblemGrid, StepGrid } from "@/components/Blocks";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { IconClipboard, IconCompass, IconFuel, IconSignpost } from "@/components/Icons";
import { QuoteBand } from "@/components/Testimonial";
import { faqs } from "@/lib/faq";
import { operatorSteps, routes, testimonials } from "@/lib/site";

export const metadata: Metadata = { title: "Transport operators" };

export default function OperatorsPage() {
  return (
    <>
      <section className="bg-cream">
        <div className="page py-14 text-center md:py-20">
          <h1 className="display whitespace-pre-line text-[40px] leading-[44px] text-ink md:text-[64px] md:leading-[70px]">
            {"Run school routes\nparents can trust"}
          </h1>
          <p className="mx-auto mt-5 max-w-[760px] text-base leading-[25px] text-ink/80 md:text-xl md:leading-[30px]">
            Plan routes, buses, drivers and students in one place, show schools and families that every ride is accounted for, and keep fuel costs in check with the fuel add-on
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
        title="Proving you’re accountable is hard on paper"
        titleClassName="md:max-w-[20ch]"
        cards={[
          {
            title: "Schools and parents want proof",
            body: "You need to show you’re professional and accountable, but registers and calls leave no record.",
            icon: <IconClipboard size={26} />,
          },
          {
            title: "Fuel is your biggest running cost",
            body: "Incidents of fuel theft become harder to prove without receipts and readings in one place.",
            icon: <IconFuel size={26} />,
          },
          {
            title: "Routes live in spreadsheets and group chats",
            body: "Changes, delays and driver swaps are hard to track across buses and schools.",
            icon: <IconSignpost size={26} />,
          },
          {
            title: "Trackers to fit and maintain",
            body: "Plain GPS boxes cost money to install and still say nothing about who is on board.",
            icon: <IconCompass size={26} />,
          },
        ]}
      />
      <section className="bg-white">
        <div className="page grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <h2 className="display text-[34px] leading-9 text-ink md:text-[56px] md:leading-[62px]">Fuel logs you can actually check</h2>
            <p className="mt-5 max-w-[520px] text-lg leading-7 text-body">
              Fuel is the biggest running cost for most fleets. The fuel module puts every refuel on record
            </p>
          </div>
          <CheckList
            items={[
              "Drivers log each refuel with a receipt photo and odometer reading",
              "Fleet admins approve each entry",
              "See fuel use per vehicle",
              "Get flagged when something looks off",
            ]}
          />
        </div>
      </section>
      <StepGrid title="Get your fleet running in four steps" steps={operatorSteps} />
      <QuoteBand {...testimonials.owner} />
      <CtaBand />
      <Faq title="Questions operators ask" items={faqs.operators} />
    </>
  );
}
