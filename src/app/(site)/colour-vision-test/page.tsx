import type { Metadata } from "next";
import { TestPage } from "@/components/TestPage";
import { ColourTest } from "@/components/tests/ColourTest";
import { TEST_COPY } from "@/content/testCopy";

const c = TEST_COPY.colour;

export const metadata: Metadata = {
  title: { absolute: c.metaTitle },
  description: c.description,
  alternates: { canonical: "/colour-vision-test" },
};

export default function Page() {
  return (
    <TestPage id="colour">
      <ColourTest />
    </TestPage>
  );
}
