import type { Metadata } from "next";
import localFont from "next/font/local";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { ScrollEdges } from "@/components/ScrollEdges";
import { ScrollReveal } from "@/components/ScrollReveal";
import "./globals.css";

const calSans = localFont({
  src: "../public/fonts/CalSans-SemiBold.woff2",
  variable: "--font-cal",
  weight: "600",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Yuttle — Follow school runs with peace of mind",
    template: "%s · Yuttle",
  },
  description:
    "Live tracking and verified boarding for schools and the transport operators who supply their buses.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} ${calSans.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* Scroll-in reveal: hide page sections until the reveal is set up, so nothing flashes in.
            Removed once set up, or after 3s if the script never runs. Skipped for reduced motion. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('sr-boot');setTimeout(function(){document.documentElement.classList.remove('sr-boot')},3000)}}catch(e){}",
          }}
        />
        <style
          dangerouslySetInnerHTML={{
            __html: "html.sr-boot main section:not(.metrics-navy){opacity:0}",
          }}
        />
        <noscript>
          <style
            dangerouslySetInnerHTML={{
              __html: "html.sr-boot main section:not(.metrics-navy){opacity:1}",
            }}
          />
        </noscript>
      </head>
      <body className="font-sans antialiased">
        <ScrollEdges />
        <ScrollReveal />
        <Nav />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
