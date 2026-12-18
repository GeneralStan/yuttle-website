"use client";

import { useState } from "react";
import { art } from "@/lib/site";
import { DelayNotice, PhoneTrip, TripReport } from "./Mocks";

type Step = {
  time: string;
  title: string;
  body: string;
  mobileBody?: string;
  visual: "dropoff" | "headsup" | "droppedoff" | "morning" | "boarding" | "phone" | "delay" | "report";
};

const dropoff: Step[] = [
  {
    time: "15:30",
    title: "Every child checked aboard",
    body: "The attendant confirms each child as they get on, so the school knows who left on which bus",
    visual: "dropoff",
  },
  {
    time: "15:52",
    title: "A heads-up before the bus arrives",
    body: "Parents get an alert when the bus is close to their stop, so no one waits at the roadside",
    visual: "headsup",
  },
  {
    time: "16:04",
    title: "Dropped off and confirmed",
    body: "Each child is marked as dropped off at their stop, caretakers & parents are notified.",
    mobileBody: "Each child is marked as dropped off at their stop, and their parents are told",
    visual: "droppedoff",
  },
  {
    time: "16:40",
    title: "The afternoon run, on record",
    body: "The trip is logged automatically, with who got off where and when, for the school’s records",
    visual: "phone",
  },
];

const pickup: Step[] = [
  {
    time: "06:38",
    title: "Parents stay in the loop",
    body: "Alerts when the bus is close, when their child boards and when they arrive, in the app or on WhatsApp",
    visual: "morning",
  },
  {
    time: "06:42",
    title: "One-tap boarding",
    body: "Attendants confirm each child as they board, and every boarding is timestamped",
    visual: "boarding",
  },
  {
    time: "06:51",
    title: "Delays handled for you",
    body: "When a route runs late, parents with children on that school route are automatically notified.",
    visual: "delay",
  },
  {
    time: "07:15",
    title: "Get a summary for every trip",
    body: "Receive daily trip summaries, attendance records and incident logs",
    visual: "report",
  },
];

function Visual({ kind }: { kind: Step["visual"] }) {
  if (kind === "phone") {
    return (
      <div className="mt-3 flex justify-center overflow-hidden rounded-[28px] bg-[#fcf9f6] py-8">
        <PhoneTrip />
      </div>
    );
  }
  if (kind === "delay") {
    return (
      <div className="mt-3 h-[240px] overflow-hidden rounded-[28px] md:h-[320px]">
        <DelayNotice window="07:20 – 07:25" />
      </div>
    );
  }
  if (kind === "report") {
    return (
      <div className="mt-3 h-[240px] overflow-hidden rounded-[28px] md:h-[320px]">
        <TripReport />
      </div>
    );
  }
  const src =
    kind === "boarding"
      ? art.timelineBoarding
      : kind === "morning"
      ? art.timelineMorning
      : kind === "headsup"
        ? art.timelineHeadsUp
        : kind === "droppedoff"
          ? art.timelineDroppedOff
          : art.timelineDropoff;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" className="mt-3 w-full rounded-[28px]" />
  );
}

export function Timeline({
  initial = "dropoff",
  lock,
}: {
  initial?: "dropoff" | "pickup";
  lock?: "dropoff" | "pickup";
}) {
  const [mode, setMode] = useState<"dropoff" | "pickup">(lock ?? initial);
  const active = lock ?? mode;
  const steps = active === "pickup" ? pickup : dropoff;
  const heading = active === "pickup" ? "From the home to the school gate" : "From the school to the front door";
  const ledeDesktop = "Every moment of the run, verified and shared with the right people.";
  const ledeMobile = "Every moment of the run, verified and shared with the right people";

  return (
    <section className="bg-white">
      <div className="page grid gap-10 py-16 lg:grid-cols-[minmax(260px,440px)_minmax(0,1fr)] lg:gap-[76px] lg:py-[120px]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="inline-flex rounded-full bg-track p-1" role="radiogroup" aria-label="Run">
            {(["pickup", "dropoff"] as const).map((value) => {
              const selected = active === value;
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  disabled={Boolean(lock)}
                  onClick={() => setMode(value)}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize ${selected ? "bg-white text-ink shadow-seg" : "text-body"}`}
                >
                  {value === "pickup" ? "Pickup" : "Drop-off"}
                </button>
              );
            })}
          </div>
          <h2 className="display mt-5 text-[34px] leading-9 text-ink md:text-[56px] md:leading-[62px]">{heading}</h2>
          <p className="mt-4 hidden text-lg leading-7 text-body md:block">{ledeDesktop}</p>
          <p className="mt-3 text-[15px] leading-[22px] text-body md:hidden">{ledeMobile}</p>
        </div>
        <ol>
          {steps.map((step, index) => (
            <li key={step.time} className="grid grid-cols-[14px_1fr] gap-4 md:gap-7">
              <div className="flex flex-col items-center">
                <span className={`mt-1.5 h-2 w-2 rounded-full ${index === 0 ? "bg-ink" : "bg-[#bdbdbd]"}`} />
                {index < steps.length - 1 ? <span className="mt-1 w-px flex-1 bg-[#bdbdbd]" /> : null}
              </div>
              <div className={index < steps.length - 1 ? "pb-10" : ""}>
                <p className="inline-flex rounded-md bg-[#f7f1e6] px-2.5 py-1 font-mono text-xs font-medium text-mono md:text-[13px]">
                  {step.time}
                </p>
                <h3 className="display mt-3 text-[22px] leading-[26px] text-ink md:text-[30px] md:leading-9">{step.title}</h3>
                {step.mobileBody ? (
                  <>
                    <p className="mt-2 hidden text-base leading-[25px] text-body md:block">{step.body}</p>
                    <p className="mt-2 text-[15px] leading-[22px] text-body md:hidden">{step.mobileBody}</p>
                  </>
                ) : (
                  <p className="mt-2 text-[15px] leading-[22px] text-body md:text-base md:leading-[25px]">{step.body}</p>
                )}
                <Visual kind={step.visual} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
