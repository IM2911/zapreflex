import type { Metadata } from "next";
import { TestPage } from "@/components/TestPage";
import { AimTrainer } from "@/components/tests/AimTrainer";
import { TEST_COPY } from "@/content/testCopy";

const c = TEST_COPY.aim;

export const metadata: Metadata = {
  title: { absolute: c.metaTitle },
  description: c.description,
  alternates: { canonical: "/aim-trainer" },
};

export default function Page() {
  return (
    <TestPage id="aim">
      <AimTrainer />
    </TestPage>
  );
}
