export function TestimonialCard({ quote }: { quote: string; role?: string; place?: string }) {
  return (
    <figure className="flex h-full flex-col justify-start rounded-3xl bg-[#16181f] px-7 pb-8 pt-7">
      <span
        aria-hidden
        className="mb-4 block h-11 text-[72px] font-bold leading-[0.8] text-[#f2b632]" style={{ fontFamily: "Georgia, 'Noto Serif', serif" }}
      >
        “
      </span>
      <blockquote className="text-[22px] font-semibold leading-[31px] text-white">{quote}</blockquote>
    </figure>
  );
}

export function QuoteBand({ quote, role, place }: { quote: string; role: string; place: string }) {
  return (
    <section className="bg-[#fffaf3]">
      <figure className="page py-16 text-center md:py-24">
        <blockquote className="display mx-auto max-w-[920px] text-[22px] leading-[30px] text-ink md:text-[32px] md:leading-10">
          “{quote}”
        </blockquote>
        <figcaption className="mt-6 inline-flex items-center gap-3 text-left">
          <span className="h-10 w-10 rounded-full bg-[#d9dde6]" aria-hidden />
          <span>
            <span className="block text-sm font-semibold text-ink">{role}</span>
            <span className="block text-[13px] text-body">{place}</span>
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
