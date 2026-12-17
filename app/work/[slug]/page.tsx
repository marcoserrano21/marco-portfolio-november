import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/CaseStudyView";
import { ReadingProgress } from "@/components/ReadingProgress";
import { getProject, projects } from "@/content/projects";
import { siteUrl } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const title = `${project.title} case study | Marco Serrano`;
  return {
    title: { absolute: title },
    description: project.summary,
    alternates: { canonical: `${siteUrl}/work/${project.slug}/` },
    openGraph: {
      title,
      description: project.summary,
      url: `${siteUrl}/work/${project.slug}/`,
      images: project.visual
        ? [{ url: project.visual, width: 1200, height: 675, alt: `${project.title} preview` }]
        : undefined,
    },
    twitter: { card: "summary_large_image", title, description: project.summary },
  };
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return (
    <main className="mesh min-h-screen pb-20">
      <ReadingProgress slug={project.slug} />
      <nav className="glass sticky top-0 z-30">
        <div className="mx-auto flex min-h-[72px] max-w-5xl items-center justify-between px-4">
          <Link href="/#work" className="min-h-11 py-3 font-semibold">
            ‹ Back to chat
          </Link>
          <span className="text-sm text-[var(--muted)]">Case study</span>
        </div>
      </nav>
      <article className="mx-auto max-w-[760px] px-5 pt-16">
        <CaseStudyView project={project} heading="h1" />
        <Link href="/#work" className="mt-8 inline-flex min-h-11 items-center font-semibold">
          Back to chat
        </Link>
      </article>
    </main>
  );
}
