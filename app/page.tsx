import { PortfolioShell } from "@/components/PortfolioShell";
import { projects } from "@/content/projects";
import { siteDescription, siteUrl } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "Marco Serrano",
      url: siteUrl,
      jobTitle: "Product and web designer",
      description: siteDescription,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Orlando",
        addressRegion: "FL",
        addressCountry: "US",
      },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Full Sail University" },
      sameAs: [
        "https://www.linkedin.com/in/marco-serrano25/",
        "https://github.com/marcoserrano21",
        "https://www.figma.com/@marcoserrano2",
        "https://x.com/marco_x0001",
        "https://www.instagram.com/maaaaarrcoooo/",
      ],
    },
    {
      "@type": "WebSite",
      name: "Marco Serrano",
      url: siteUrl,
      description: siteDescription,
    },
    {
      "@type": "ItemList",
      name: "Projects by Marco Serrano",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.title,
        url: `${siteUrl}/work/${project.slug}/`,
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PortfolioShell />
    </>
  );
}
