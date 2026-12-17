import type { Metadata } from "next";
import { PageHead } from "@/components/ui";
import { Profile } from "@/components/tests/Profile";

export const metadata: Metadata = {
  title: "Your Profile",
  description: "Your best scores on all five Zapreflex tests on one chart, with your recent runs. Saved in your browser only.",
  alternates: { canonical: "/profile" },
};

export default function ProfilePage() {
  return (
    <>
      <PageHead crumbs={[{ name: "Profile", href: "/profile" }]} title="Your profile" lead="Your best on each test, on one chart. Everything is saved in this browser only." />
      <div className="wrap-page mt-10">
        <Profile />
      </div>
    </>
  );
}
