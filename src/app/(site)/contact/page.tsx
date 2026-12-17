import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { Breadcrumbs } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Report a bug in a test, suggest a new test, or get in touch with Zapreflex.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="wrap-page pt-8 sm:pt-10">
      <Breadcrumbs items={[{ name: "Contact", href: "/contact" }]} />
      <div className="mt-6 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h1 className="text-[40px] sm:text-[60px]">Contact Zapreflex</h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted">Found a bug, have an idea for a test, or spotted a mistake in a guide? The most useful reports say which test, which device and browser, and what happened.</p>
          <ul className="mt-8 space-y-3 text-[16px] leading-relaxed">
            <li>We cannot give medical advice. For questions about your eyesight, memory or reflexes, see a doctor or an eye care professional.</li>
            <li>
              Messages are kept for {SITE.contactRetention} and handled as the <Link href="/privacy-policy" className="link">privacy policy</Link> describes.
            </li>
          </ul>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <ContactForm endpoint={SITE.contactFormEndpoint} />
        </div>
      </div>
    </div>
  );
}
