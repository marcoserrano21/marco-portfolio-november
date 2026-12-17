import type { Metadata } from "next";
import Link from "next/link";
import { ResumeView } from "@/components/ResumeView";
import { siteUrl } from "@/lib/site";

const title = "Resume | Marco Serrano";
const description =
  "Marco Serrano, Orlando. Product design, websites, workflow tools, and Full Sail University Digital Marketing (expected 2027).";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${siteUrl}/resume/` },
  openGraph: { title, description, url: `${siteUrl}/resume/` },
  twitter: { card: "summary_large_image", title, description },
};

export default function ResumePage() {
  return (
    <main className="mesh min-h-screen px-5 py-16">
      <div className="mx-auto max-w-[760px]">
        <Link href="/" className="print-hide mb-8 inline-flex min-h-11 items-center font-semibold">
          ‹ Back
        </Link>
        <ResumeView />
      </div>
    </main>
  );
}
