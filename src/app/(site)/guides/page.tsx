import type { Metadata } from "next";
import { LinkCard, PageHead } from "@/components/ui";
import { GUIDES } from "@/content/guides";

export const metadata: Metadata = {
  title: "Guides: the Science Behind Your Scores",
  description: "Short, sourced guides to reaction time, aim, typing speed, digit span memory and colour vision: what the research found and how to improve.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <>
      <PageHead
        crumbs={[{ name: "Guides", href: "/guides" }]}
        title="The science behind your scores"
        lead="What the research says about each test, what moves your number, and how to practise. Every study is linked."
      />
      <ul className="wrap-page mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {GUIDES.map((g) => (
          <li key={g.slug}>
            <LinkCard href={`/guides/${g.slug}`} title={g.title} line={g.summary} label={g.navLabel} />
          </li>
        ))}
      </ul>
    </>
  );
}
