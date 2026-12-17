import Link from "next/link";
import { art, footer, routes } from "@/lib/site";

function Col({ title, links }: { title: string; links: readonly { label: string; href: string }[] }) {
  return (
    <div>
      <p className="font-semibold text-sm leading-5 text-white">{title}</p>
      <ul className="mt-3 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="text-sm leading-5 text-on-dark hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy text-on-dark">
      <div className="page flex flex-col gap-10 py-14 md:gap-16 md:pb-10 md:pt-20">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col gap-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={art.footerLockup} alt="Yuttle" className="hidden h-[50px] w-auto self-start md:block" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={art.footerLockupMobile} alt="Yuttle" className="h-[35px] w-auto self-start md:hidden" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={art.badges} alt="Download on the App Store and Google Play" className="h-10 w-auto self-start" />
          </div>
          <div className="grid grid-cols-2 gap-x-10 gap-y-8 sm:grid-cols-3 lg:w-[588px] lg:gap-6">
            <Col title="Product" links={footer.product} />
            <Col title="Company" links={footer.company} />
            <Col title="Get started" links={footer.start} />
          </div>
        </div>
        <div className="border-t border-white/15 pt-5 text-[13px] leading-[18px]">
          <p>
            © Yuttle ·{" "}
            <Link href={routes.privacy} className="hover:text-white">
              Privacy
            </Link>{" "}
            ·{" "}
            <Link href={routes.terms} className="hover:text-white">
              Terms
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
