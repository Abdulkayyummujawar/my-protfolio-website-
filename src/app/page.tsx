import Site from "@/components/site/Site";
import { profile } from "@/data/profile";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "AI Engineer",
  email: `mailto:${profile.email}`,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  sameAs: [profile.github, profile.companyUrl],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "AITM, Belagavi",
  },
  worksFor: {
    "@type": "Organization",
    name: "BitBoundPay",
    url: profile.companyUrl,
  },
  knowsAbout: [
    "AI Agents",
    "Agentic AI",
    "Prompt Engineering",
    "API Integration",
    "Software Development",
  ],
};

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:border focus:border-sage focus:bg-void focus:px-3 focus:py-2 focus:font-label focus:text-[11px] focus:uppercase focus:tracking-[0.2em] focus:text-cream"
      >
        Skip to content
      </a>
      <Site />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
