import type { Metadata } from "next";
import { TestPage } from "@/components/TestPage";
import { SequenceMemory } from "@/components/tests/SequenceMemory";
import { TEST_COPY } from "@/content/testCopy";

const c = TEST_COPY.sequence;

export const metadata: Metadata = {
  title: { absolute: c.metaTitle },
  description: c.description,
  alternates: { canonical: "/sequence-memory-test" },
};

export default function Page() {
  return (
    <TestPage id="sequence">
      <SequenceMemory  />
    </TestPage>
  );
}
