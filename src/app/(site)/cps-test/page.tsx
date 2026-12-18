import type { Metadata } from "next";
import { TestPage } from "@/components/TestPage";
import { SpeedTest } from "@/components/tests/SpeedTest";
import { TEST_COPY } from "@/content/testCopy";

const c = TEST_COPY.cps;

export const metadata: Metadata = {
  title: { absolute: c.metaTitle },
  description: c.description,
  alternates: { canonical: "/cps-test" },
};

export default function Page() {
  return (
    <TestPage id="cps">
      <SpeedTest mode="cps" />
    </TestPage>
  );
}
