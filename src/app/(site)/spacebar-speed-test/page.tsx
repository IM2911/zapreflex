import type { Metadata } from "next";
import { TestPage } from "@/components/TestPage";
import { SpeedTest } from "@/components/tests/SpeedTest";
import { TEST_COPY } from "@/content/testCopy";

const c = TEST_COPY.spacebar;

export const metadata: Metadata = {
  title: { absolute: c.metaTitle },
  description: c.description,
  alternates: { canonical: "/spacebar-speed-test" },
};

export default function Page() {
  return (
    <TestPage id="spacebar">
      <SpeedTest mode="spacebar" />
    </TestPage>
  );
}
