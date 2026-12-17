import type { Metadata } from "next";
import Image from "next/image";
import { CheckList, ProblemGrid } from "@/components/Blocks";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { IconHeadset, IconId, IconMegaphone, IconStudent } from "@/components/Icons";
import { faqs } from "@/lib/faq";
import { photos, routes } from "@/lib/site";

export const metadata: Metadata = { title: "Security & privacy" };

export default function SecurityPage() {
  return (
    <>
      <section className="bg-cream">
        <div className="page py-14 text-center md:py-20">
          <h1 className="display text-[40px] leading-[44px] text-ink md:text-[64px] md:leading-[70px]">Built for school transport data</h1>
          <p className="mx-auto mt-5 max-w-[720px] text-base leading-[25px] text-ink/80 md:text-xl md:leading-[30px]">
            Yuttle protects student, parent and route information with school-controlled access, clear records and data used only for transport
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button href={routes.contact} size="lg" icon>
              Book a security review
            </Button>
            <Button href={routes.privacy} variant="secondary" size="lg">
              Read the privacy policy
            </Button>
          </div>
        </div>
      </section>
      <ProblemGrid
        title="What we collect and why"
        cards={[
          {
            title: "Student records",
            body: "Transport enrolment, route assignment, boarding verification.",
            icon: <IconStudent size={26} />,
          },
          {
            title: "Parent contact details",
            body: "Trip notifications, status updates, school-authorised messages.",
            icon: <IconId size={26} />,
          },
          {
            title: "Route events",
            body: "Live operations, audit history, issue review.",
            icon: <IconMegaphone size={26} />,
          },
          {
            title: "Support access",
            body: "Limited troubleshooting with school authorisation.",
            icon: <IconHeadset size={26} />,
          },
        ]}
      />
      <section className="bg-cream">
        <div className="page grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <h2 className="display text-[34px] leading-9 text-ink md:text-[56px] md:leading-[62px]">Who can see a child’s location?</h2>
            <p className="mt-5 text-lg leading-7 text-body">
              Only linked guardians see a child’s bus, and only during the trip. School admins control staff, attendant and parent access
            </p>
            <div className="mt-6">
              <CheckList
                items={[
                  "Role-based access for admins, staff, attendants and parents",
                  "Each school’s data kept separate",
                  "Access can be revoked at any time",
                ]}
              />
            </div>
          </div>
          <div className="relative aspect-[528/504] overflow-hidden rounded-[28px] bg-white">
            <Image
              src={photos.security}
              alt="School dashboard with a route map and a boarding list"
              fill
              className="object-cover object-center scale-105"
              sizes="(max-width: 1024px) 100vw, 528px"
            />
          </div>
        </div>
      </section>
      <section className="bg-white">
        <div className="page py-16 md:py-[100px]">
          <h2 className="display text-[34px] leading-9 text-ink md:text-[56px] md:leading-[62px]">Safeguards built in</h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              ["Role-based permissions", "Each user sees only what they need"],
              ["School data kept separate", "Route, student and parent records stay in the right school’s workspace"],
              ["Audit trail", "Boarding, trip events and admin changes are kept on record"],
              ["Incident response", "Issues are triaged with clear owners and communication to schools"],
              ["Help with reviews", "Support for procurement, security questionnaires and data reviews"],
            ].map(([title, body]) => (
              <li key={title} className="rounded-3xl border border-line bg-white p-6">
                <h3 className="display text-[22px] leading-[26px] md:text-[26px] md:leading-[30px]">{title}</h3>
                <p className="mt-2 text-base leading-[25px] text-body">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-cream">
        <div className="page grid gap-8 py-16 md:grid-cols-2 md:items-start md:py-24">
          <h2 className="display text-[34px] leading-9 text-ink md:text-[56px] md:leading-[62px]">Security review without the ceremony</h2>
          <p className="text-lg leading-7 text-body">
            Available during review: data processing summary, subprocessor and hosting overview, security questionnaire answers, retention and deletion process, and parent data handling notes.
          </p>
        </div>
      </section>
      <CtaBand />
      <Faq title="Security FAQs" items={faqs.security} />
    </>
  );
}
