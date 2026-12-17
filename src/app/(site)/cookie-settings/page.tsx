import type { Metadata } from "next";
import { CookieSettingsPanel } from "@/components/CookieSettingsPanel";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Cookie Settings",
  description: "Change your consent for advertising cookies and delete the scores Zapreflex saved in this browser.",
  alternates: { canonical: "/cookie-settings" },
  robots: { index: false, follow: true },
};

export default function CookieSettingsPage() {
  return (
    <LegalPage title="Cookie settings" path="/cookie-settings">
      <CookieSettingsPanel />
    </LegalPage>
  );
}
