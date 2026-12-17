import type { Metadata } from "next";
import { TestPage } from "@/components/TestPage";
import { ReactionTest } from "@/components/tests/ReactionTest";
import { TEST_COPY } from "@/content/testCopy";

const c = TEST_COPY.reaction;

export const metadata: Metadata = {
  title: { absolute: c.metaTitle },
  description: c.description,
  alternates: { canonical: "/reaction-time-test" },
};

export default function Page() {
  return (
    <TestPage id="reaction">
      <ReactionTest />
    </TestPage>
  );
}
