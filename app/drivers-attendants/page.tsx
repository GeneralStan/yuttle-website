import type { Metadata } from "next";
import { CheckList } from "@/components/Blocks";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { PhoneTrip } from "@/components/Mocks";
import { faqs } from "@/lib/faq";
import { routes } from "@/lib/site";

export const metadata: Metadata = { title: "Drivers & attendants" };

const actions = [
  { n: "01", title: "Start the trip", body: "Open the app, start the run and follow the route" },
  { n: "02", title: "Confirm each child", body: "Tap to record who boards and gets off. Parents are told automatically" },
  { n: "03", title: "Close the route", body: "The trip is saved for the school, with no paperwork" },
];

export default function DriversPage() {
  return (
    <>
      <section className="bg-cream">
        <div className="page py-14 text-center md:py-20">
          <h1 className="display whitespace-pre-line text-[40px] leading-[44px] text-ink md:text-[64px] md:leading-[70px]">
            {"Verify every student\non the bus"}
          </h1>
          <p className="mx-auto mt-5 max-w-[640px] text-base leading-[25px] text-ink/80 md:text-xl md:leading-[30px]">
            A simple app on your own phone. Start the trip, follow the route and record who gets on and off in a few taps
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button href={routes.demo} size="lg" icon>
              Get the app
            </Button>
            <Button href={routes.contact} variant="secondary" size="lg">
              Ask for your login
            </Button>
          </div>
        </div>
      </section>
      <section className="bg-white">
        <div className="page py-16 md:py-[100px]">
          <h2 className="display max-w-[14ch] text-[34px] leading-9 text-ink md:text-[56px] md:leading-[62px]">
            Three actions, one accurate record
          </h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-3 md:gap-6">
            {actions.map((action) => (
              <li key={action.n} className="rounded-3xl bg-well p-6 md:p-8">
                <p className="display text-[40px] leading-none text-ultramarine md:text-[56px]">{action.n}</p>
                <h3 className="display mt-4 text-[22px] leading-[26px] md:text-[26px] md:leading-[30px]">{action.title}</h3>
                <p className="mt-2 text-base leading-[25px] text-body">{action.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="bg-cream">
        <div className="page grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <h2 className="display text-[34px] leading-9 text-ink md:text-[56px] md:leading-[62px]">Your phone and a login, that’s it</h2>
            <div className="mt-6">
              <CheckList
                items={[
                  "Your own Android or iPhone, no special hardware",
                  "A login from your school or bus company’s transport admin",
                  "Training during the free trial",
                ]}
              />
            </div>
          </div>
          <div className="flex justify-center">
            <PhoneTrip />
          </div>
        </div>
      </section>
      <CtaBand />
      <Faq title="Questions from drivers and attendants" items={faqs.drivers} />
    </>
  );
}
