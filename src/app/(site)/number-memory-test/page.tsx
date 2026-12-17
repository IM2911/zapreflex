import type { Metadata } from "next";
import { TestPage } from "@/components/TestPage";
import { NumberMemory } from "@/components/tests/NumberMemory";
import { TEST_COPY } from "@/content/testCopy";

const c = TEST_COPY.memory;

export const metadata: Metadata = {
  title: { absolute: c.metaTitle },
  description: c.description,
  alternates: { canonical: "/number-memory-test" },
};

export default function Page() {
  return (
    <TestPage id="memory">
      <NumberMemory />
    </TestPage>
  );
}
