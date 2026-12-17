import type { Metadata } from "next";
import { CheckList } from "@/components/Blocks";
import { CtaBand } from "@/components/CtaBand";
import { art } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <section className="bg-cream">
        <div className="page py-16 text-center md:py-24">
          <h1 className="display whitespace-pre-line text-[40px] leading-[44px] text-ink md:text-[80px] md:leading-[84px]">
            {"Built for how school\ntransport really works"}
          </h1>
          <p className="mx-auto mt-6 max-w-[720px] text-base leading-[25px] text-ink/80 md:text-xl md:leading-[30px]">
            Yuttle started in Nairobi, Kenya, to bring the school, the bus team and parents into one verified journey
          </p>
        </div>
      </section>
      <section className="bg-white">
        <div className="page grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <h2 className="display text-[34px] leading-9 text-ink md:text-[56px] md:leading-[62px]">Safety should be visible, not assumed</h2>
            <div className="mt-6">
              <CheckList
                items={[
                  "Every child should get to school and home safely, and every parent deserves to know it",
                  "Safety should be visible and provable, not assumed",
                  "Good technology should make busy school staff’s days lighter, not add work",
                ]}
              />
            </div>
          </div>
          <div className="flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/photos/about-shield.png" alt="Shield with a locked check mark" className="w-full max-w-[420px]" />
          </div>
        </div>
      </section>
      <section className="bg-cream">
        <div className="page grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <div className="max-w-[520px] space-y-5 text-lg leading-7 text-[#5c5c5c]">
            <h2 className="display text-[34px] leading-9 text-ink md:text-[56px] md:leading-[62px]">Every ride, accounted for</h2>
            <p>
              Yuttle is for schools and transport operators to plan routes, buses, drivers and students in one portal. Drivers and attendants follow the route and confirm each child on and off the bus from their own phone. Parents and guardians get alerts when the bus is close, when their child boards and when they arrive, in the app or on WhatsApp. Every run ends as a searchable trip record.
            </p>
            <p>
              We built Yuttle so that every pickup, boarding, arrival and parent update becomes one verified journey that the school, the bus team and the family can all see.
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={art.aboutBus} alt="Line drawing of students seated on a school bus" className="w-full" />
        </div>
      </section>
      <section className="bg-white">
        <div className="page grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={art.aboutSchool} alt="Line drawing of a school and students arriving" className="w-full" />
          <div>
            <h2 className="display text-[34px] leading-9 text-ink md:text-[56px] md:leading-[62px]">From Nairobi to schools across Africa</h2>
            <p className="mt-5 text-lg leading-7 text-body">
              We started in Kenya, with Nairobi as home base and test bed. Next: schools across Africa and international schools in other regions
            </p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
