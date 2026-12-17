import Link from "next/link";
import { AdSlot } from "@/components/ads/AdSlot";
import { JsonLd, PageHead } from "@/components/ui";
import { getGuide } from "@/content/guides";
import { TEST_COPY } from "@/content/testCopy";
import { getTest, TESTS, type TestId } from "@/content/tests";
import { absoluteUrl } from "@/lib/site";

/** The frame every test page shares: heading, the test, how it works, tips, FAQ and related links. */
export function TestPage({ id, children }: { id: TestId; children: React.ReactNode }) {
  const t = getTest(id);
  const c = TEST_COPY[id];
  const guide = getGuide(t.guide);
  const others = TESTS.filter((o) => o.id !== id);
  return (
    <>
      <PageHead crumbs={[{ name: "Tests", href: "/tests" }, { name: t.name, href: `/${t.slug}` }]} title={c.title} lead={c.lead} />
      <div className="wrap-page mt-10">{children}</div>
      <div className="wrap-page">
        <AdSlot placement="below-tool" />
      </div>
      <div className="wrap-page mt-16 grid gap-14 lg:grid-cols-12">
        <article className="prose-eb lg:col-span-7">
          <h2>How the {t.name.toLowerCase()} works</h2>
          <ul>
            {c.how.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <h2>How to get a better score</h2>
          <ul>
            {c.tips.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <h2>Questions</h2>
          {c.faq.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
          {guide && (
            <p>
              Want the science? Read <Link href={`/guides/${guide.slug}`}>{guide.title.toLowerCase()}</Link>.
            </p>
          )}
        </article>
        <aside className="lg:col-span-4 lg:col-start-9">
          <div className="lg:sticky lg:top-24">
            <h2 className="text-[13px] font-medium text-ink-muted">More tests</h2>
            <ul className="mt-3 grid gap-3">
              {others.map((o) => (
                <li key={o.id}>
                  <Link href={`/${o.slug}`} className="card group block p-5">
                    <span className="block text-[17px] font-medium tracking-tight">{o.name}</span>
                    <span className="mt-1 block text-[15px] leading-relaxed text-ink-muted">{o.line}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebApplication", name: c.title, url: absoluteUrl(`/${t.slug}`), applicationCategory: "GameApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }} />
    </>
  );
}
