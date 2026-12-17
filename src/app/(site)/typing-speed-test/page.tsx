import type { Metadata } from "next";
import { TestPage } from "@/components/TestPage";
import { TypingTest } from "@/components/tests/TypingTest";
import { TEST_COPY } from "@/content/testCopy";

const c = TEST_COPY.typing;

export const metadata: Metadata = {
  title: { absolute: c.metaTitle },
  description: c.description,
  alternates: { canonical: "/typing-speed-test" },
};

export default function Page() {
  return (
    <TestPage id="typing">
      <TypingTest />
    </TestPage>
  );
}
