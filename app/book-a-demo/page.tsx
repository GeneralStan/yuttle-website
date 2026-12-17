import type { Metadata } from "next";
import { Faq } from "@/components/Faq";
import { DemoForm } from "@/components/Forms";
import { faqs } from "@/lib/faq";

export const metadata: Metadata = { title: "Book a demo" };

export default function DemoPage() {
  return (
    <>
      <DemoForm />
      <Faq title="Before you book" items={faqs.demo} />
    </>
  );
}
