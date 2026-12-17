import type { Metadata } from "next";
import { Bento } from "@/components/Bento";
import { Button } from "@/components/Button";
import { StepGrid } from "@/components/Blocks";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Timeline } from "@/components/Timeline";
import { faqs } from "@/lib/faq";
import { appScreenshots, routes, steps } from "@/lib/site";

export const metadata: Metadata = { title: "How it works" };

const apps = [
  {
    key: "schoolPortal" as const,
    title: "School and operator portal",
    body: "Set up routes, stops, vehicles, staff and students. Watch every bus live, send announcements and review trip history",
    alt: "Yuttle Portal showing term invoices and which families have paid",
    device: true,
  },
  {
    key: "driverApp" as const,
    title: "Driver and attendant app",
    body: "Start the trip, follow the provided pickup and drop-off routes. Record who boards and gets off the bus.",
    alt: "",
    device: false,
  },
  {
    key: "caregiverApp" as const,
    title: "Caregiver app",
    body: "Live location and arrival time, boarding and arrival alerts, school updates and guardian sharing",
    alt: "Student details in the caregiver app, with pickup and drop-off",
    device: true,
  },
  {
    key: "fuelModule" as const,
    title: "Fuel module (add-on)",
    body: "Refuel logs with receipts and odometer readings, approvals, and flags when something looks off",
    alt: "Odometer photo schedule and fuel gauge setting in the fuel module",
    device: false,
    float: true,
  },
];

export default function HowPage() {
  return (
    <>
      <section className="bg-cream">
        <div className="page py-14 text-center md:py-20">
          <h1 className="display whitespace-pre-line text-[40px] leading-[44px] text-ink md:text-[80px] md:leading-[84px]">
            {"One platform,\nfour connected apps"}
          </h1>
          <p className="mx-auto mt-5 max-w-[760px] text-base leading-[25px] text-ink/80 md:text-xl md:leading-[30px]">
            Schools and transport operators plan routes in Yuttle. Drivers and attendants use a simple app on the bus. Parents get alerts. Every trip is recorded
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
      <section className="bg-white">
        <div className="page py-16 md:py-[120px]">
          <h2 className="display text-[34px] leading-9 text-ink md:text-[56px] md:leading-[62px]">Each person gets the app they need</h2>
          <div className="mt-8 md:mt-12">
            <Bento
              layout="quad"
              tone="muted"
              cards={apps.map((app) => ({
                title: app.title,
                body: app.body,
                media: (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={appScreenshots[app.key]}
                    alt={app.alt}
                    className={
                      "float" in app && app.float
                        ? "app-shot app-shot--float"
                        : app.device
                          ? "app-shot app-shot--device"
                          : "app-shot"
                    }
                  />
                ),
              }))}
            />
          </div>
        </div>
      </section>
      <Timeline lock="pickup" />
      <StepGrid title="From demo to school-wide in four steps" steps={steps} />
      <CtaBand />
      <Faq items={faqs.how} />
    </>
  );
}
