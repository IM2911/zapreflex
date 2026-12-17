import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { GUIDES } from "@/content/guides";
import { TESTS } from "@/content/tests";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Who makes Zapreflex, how the tests measure you, why there are no fake rankings, how the site is funded and how to report a bug.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <LegalPage title="About Zapreflex" path="/about">
      <p>
        {SITE.name} is a set of {TESTS.length} free browser tests for your reflexes and memory: reaction time, aim, typing speed, number memory and colour vision. Each takes a minute or
        two, saves your best, and adds to a profile you can share. {GUIDES.length} guides explain the science behind each one.
      </p>

      <h2>How the tests measure you</h2>
      <ul>
        <li>Every test runs in your browser and times you with the browser&apos;s high-resolution clock.</li>
        <li>Scores average several tries where one lucky try would mislead (reaction time, aim).</li>
        <li>Each test page explains exactly how its score is counted, so you can check it.</li>
        <li>Your screen, mouse and browser are part of every result. Compare yourself on the same device.</li>
      </ul>

      <h2>No fake rankings</h2>
      <p>
        Many test sites tell you that you beat a certain percentage of people. We do not, because we do not collect anyone&apos;s scores. You are compared with your own best, and, where a
        published study gives one, with that study&apos;s figure and a link to it. The 0–100 profile chart is our own scale for putting five tests on one picture, and it says so.
      </p>

      <h2>Who makes it</h2>
      <p>
        {SITE.name} is an independent project made by {SITE.operator.name}, based in {SITE.operator.location}. The tests are games for fun and practice, not medical or psychological
        assessments.
      </p>

      <h2>How the site is paid for</h2>
      <p>
        The site is free and may show advertising through Google AdSense in clearly marked spaces, never inside a test while you play. See the <Link href="/privacy-policy">privacy policy</Link>{" "}
        and the <Link href="/cookie-policy">cookie policy</Link>.
      </p>

      <h2>Found a bug?</h2>
      <p>
        <Link href="/contact">Tell us</Link> which test, which device and browser, and what happened.
      </p>
    </LegalPage>
  );
}
