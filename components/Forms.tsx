"use client";

import { useState } from "react";
import { Button } from "./Button";
import { NumberedNotes } from "./Blocks";

const demoNotes = [
  { n: "01", title: "Book a demo or start a free trial", body: "Tell us about your routes" },
  { n: "02", title: "We help load your data", body: "Bulk upload from your spreadsheets" },
  { n: "03", title: "Start a free trial on one route", body: "With drivers, attendants and a parent group" },
  { n: "04", title: "Roll out school-wide", body: "When you’re ready" },
];

const contactNotes = [
  { n: "01", title: "Schools and operators", body: "Book a demo, or email info@yuttle.app" },
  { n: "02", title: "Parents", body: "Ask your school to join from the Parents page" },
  { n: "03", title: "Security and data", body: "security@yuttle.app · privacy@yuttle.app" },
  { n: "04", title: "Support", body: "support@yuttle.app" },
];

function Label({ children, htmlFor }: { children: string; htmlFor: string }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-ink">
      {children}
    </label>
  );
}

export function DemoForm() {
  const [sent, setSent] = useState(false);
  return (
    <section className="bg-cream">
      <div className="page grid items-start gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(420px,560px)] lg:gap-16 lg:py-20">
        <div>
          <h1 className="display whitespace-pre-line text-[40px] leading-[44px] text-ink md:text-[64px] md:leading-[70px]">
            {"See Yuttle on your\nown routes"}
          </h1>
          <p className="mt-5 max-w-[460px] text-base leading-[25px] text-ink/80 md:text-xl md:leading-[30px]">
            Book a 30-minute walkthrough built around how you run transport today, or start a free trial on one route
          </p>
          <NumberedNotes items={demoNotes} />
        </div>
        <form
          className="rounded-[28px] bg-white p-6 shadow-card md:p-8"
          onSubmit={(event) => {
            event.preventDefault();
            setSent(true);
          }}
        >
          <h2 className="display text-[26px] leading-[30px] text-ink">Tell us about your transport</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="name">Full name</Label>
              <input id="name" name="name" required autoComplete="name" placeholder="Your name" className="field" />
            </div>
            <div>
              <Label htmlFor="email">Work email</Label>
              <input id="email" name="email" type="email" required autoComplete="email" placeholder="name@school.ac.ke" className="field" />
            </div>
            <div>
              <Label htmlFor="phone">Phone or WhatsApp</Label>
              <input id="phone" name="phone" required autoComplete="tel" placeholder="+254" className="field" />
            </div>
            <div>
              <Label htmlFor="from">I’m from a</Label>
              <select id="from" name="from" required defaultValue="" className="field">
                <option value="" disabled>
                  School or transport operator
                </option>
                <option>School</option>
                <option>Transport operator</option>
              </select>
            </div>
            <div>
              <Label htmlFor="org">School or company name</Label>
              <input id="org" name="org" required placeholder="Name" className="field" />
            </div>
            <div>
              <Label htmlFor="role">Your role</Label>
              <input id="role" name="role" required placeholder="e.g. Bursar or transport manager" className="field" />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="buses">Number of buses</Label>
              <select id="buses" name="buses" required defaultValue="" className="field">
                <option value="" disabled>
                  Choose a range
                </option>
                <option>1–5</option>
                <option>6–15</option>
                <option>16–40</option>
                <option>More than 40</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="notes">Anything we should know</Label>
              <textarea id="notes" name="notes" placeholder="Routes, campuses, current set-up" className="field" />
            </div>
          </div>
          <label className="mt-4 flex items-start gap-3 text-sm leading-5 text-ink">
            <input type="checkbox" required className="mt-1 h-4 w-4 accent-blue" />
            I agree to be contacted about Yuttle
          </label>
          <Button type="submit" size="lg" icon className="mt-5 w-full">
            Book a demo
          </Button>
          <p className="mt-3 text-center text-[13px] leading-[18px] text-body">
            Prefer to start straight away? Choose a free trial on one route and we’ll set it up with you
          </p>
          {sent ? (
            <p className="mt-4 rounded-2xl bg-mist px-4 py-3 text-sm text-ink" role="status">
              Thanks. This preview form doesn’t send yet — your details stay in the browser.
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}

export function ContactForm() {
  const [topic, setTopic] = useState<"general" | "demo">("general");
  const [sent, setSent] = useState(false);
  return (
    <section className="bg-cream">
      <div className="page grid items-start gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(420px,560px)] lg:gap-16 lg:py-20">
        <div>
          <h1 className="display whitespace-pre-line text-[40px] leading-[44px] text-ink md:text-[64px] md:leading-[70px]">
            {"Talk to the\nYuttle team"}
          </h1>
          <p className="mt-5 max-w-[480px] text-base leading-[25px] text-ink/80 md:text-xl md:leading-[30px]">
            Questions about Yuttle for your school, your buses or your child’s school run? We’ll get back to you
          </p>
          <NumberedNotes items={contactNotes} />
          <p className="mt-6 text-sm text-body">Yuttle Limited, Nairobi, Kenya</p>
        </div>
        <form
          className="rounded-[28px] bg-white p-6 shadow-card md:p-8"
          onSubmit={(event) => {
            event.preventDefault();
            setSent(true);
          }}
        >
          <h2 className="display text-[26px] leading-[30px] text-ink">Send us a message</h2>
          <div className="mt-5 inline-flex rounded-full bg-[#f4eee3] p-1" role="radiogroup" aria-label="Topic">
            {(
              [
                ["general", "General question"],
                ["demo", "Demo request"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={topic === value}
                onClick={() => setTopic(value)}
                className={`rounded-full px-4 py-2 text-sm font-medium ${topic === value ? "bg-white text-ink shadow-seg" : "text-body"}`}
              >
                {label}
              </button>
            ))}
          </div>
          <input type="hidden" name="topic" value={topic} />
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="cname">Full name</Label>
              <input id="cname" name="name" required autoComplete="name" placeholder="Your name" className="field" />
            </div>
            <div>
              <Label htmlFor="cemail">Email</Label>
              <input id="cemail" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className="field" />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="who">I’m a</Label>
              <select id="who" name="who" required defaultValue="" className="field">
                <option value="" disabled>
                  School, operator, parent, driver or attendant
                </option>
                <option>School</option>
                <option>Operator</option>
                <option>Parent</option>
                <option>Driver</option>
                <option>Attendant</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="message">Message</Label>
              <textarea id="message" name="message" required placeholder="How can we help?" className="field" />
            </div>
          </div>
          <label className="mt-4 flex items-start gap-3 text-sm leading-5 text-ink">
            <input type="checkbox" required className="mt-1 h-4 w-4 accent-blue" />
            I agree to be contacted about my question
          </label>
          <Button type="submit" size="lg" icon className="mt-5 w-full">
            Send message
          </Button>
          <p className="mt-3 text-sm text-body">We reply by email</p>
          {sent ? (
            <p className="mt-4 rounded-2xl bg-mist px-4 py-3 text-sm text-ink" role="status">
              Thanks. This preview form doesn’t send yet — your message stays in the browser.
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
