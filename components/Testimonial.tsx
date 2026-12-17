export function TestimonialCard({
  quote,
  role,
  place,
}: {
  quote: string;
  role: string;
  place: string;
}) {
  return (
    <figure className="flex h-full flex-col justify-between gap-5 rounded-3xl bg-cream p-6 md:p-7">
      <blockquote className="text-base leading-[25px] text-ink md:text-lg md:leading-7">“{quote}”</blockquote>
      <figcaption className="flex items-center gap-3">
        <span className="h-9 w-9 shrink-0 rounded-full bg-[#d9dde6] md:h-10 md:w-10" aria-hidden />
        <span>
          <span className="block text-[13px] font-semibold leading-[18px] text-ink md:text-sm md:leading-5">{role}</span>
          <span className="block text-xs leading-4 text-body md:text-[13px] md:leading-[18px]">{place}</span>
        </span>
      </figcaption>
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
