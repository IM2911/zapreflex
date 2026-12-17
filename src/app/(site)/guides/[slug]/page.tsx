import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/ads/AdSlot";
import { JsonLd, PageHead } from "@/components/ui";
import { getGuide, GUIDES } from "@/content/guides";
import { TESTS } from "@/content/tests";
import { absoluteUrl, SITE } from "@/lib/site";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  return {
    title: g.metaTitle,
    description: g.description,
    alternates: { canonical: `/guides/${g.slug}` },
    openGraph: { type: "article", title: g.metaTitle, description: g.description, url: `/guides/${g.slug}`, publishedTime: g.published, modifiedTime: g.updated },
  };
}

const longDate = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const test = TESTS.find((t) => t.slug === g.test);
  const others = GUIDES.filter((o) => o.slug !== g.slug).slice(0, 3);

  return (
    <>
      <PageHead crumbs={[{ name: "Guides", href: "/guides" }, { name: g.navLabel, href: `/guides/${g.slug}` }]} title={g.title} lead={g.summary}>
        <p className="mt-6 text-sm text-ink-muted">
          By {SITE.operator.name} · Updated <time dateTime={g.updated}>{longDate(g.updated)}</time>
        </p>
      </PageHead>

      <div className="wrap-page mt-12 grid gap-16 lg:grid-cols-12">
        <article className="prose-eb lg:col-span-8">
          {g.sections.map((s, i) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.paragraphs?.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
                            {s.list &&
                (s.ordered ? (
                  <ol>
                    {s.list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ol>
                ) : (
                  <ul>
                    {s.list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                ))}
              {s.table && (
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        {s.table.head.map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map((r) => (
                        <tr key={r.join("|")}>
                          {r.map((c, j) => (
                            <td key={j} className="tabular">
                              {c}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {i === 2 && <AdSlot placement="in-article" />}
            </section>
          ))}
          {g.sources.length > 0 && (
            <section>
              <h2>Sources</h2>
              <ul>
                {g.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} rel="noopener" target="_blank">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <p className="text-[15px] text-ink-muted">This guide is general information for fun and practice, not medical advice.</p>
        </article>

        <aside className="lg:col-span-4">
          {test && (
            <div className="card glow p-7 lg:sticky lg:top-24">
              <p className="label">Try it now</p>
              <p className="mt-2 text-2xl font-medium tracking-tight">{test.name}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{test.line}</p>
              <Link href={`/${test.slug}`} className="btn btn-primary mt-6 w-full">
                Start the test
              </Link>
            </div>
          )}
        </aside>
      </div>

      <section className="wrap-page mt-20" aria-labelledby="more-h">
        <h2 id="more-h" className="text-[32px] sm:text-[40px]">
          More guides
        </h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/guides/${o.slug}`} className="card group flex h-full flex-col p-6">
                <span className="text-xl font-medium tracking-tight">{o.title}</span>
                <span className="mt-2 text-base leading-relaxed text-ink-muted">{o.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: g.title,
          description: g.description,
          datePublished: g.published,
          dateModified: g.updated,
          mainEntityOfPage: absoluteUrl(`/guides/${g.slug}`),
          author: { "@type": "Organization", name: SITE.name, url: SITE.url },
          publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
        }}
      />
    </>
  );
}
