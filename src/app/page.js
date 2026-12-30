import { Portfolio } from "@/config/design";
import { site } from "@/config/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: site.url,
  name: site.seo.title,
  mainEntity: {
    "@type": "Person",
    name: site.name,
    url: site.url,
    jobTitle: site.seo.jobTitle,
    description: site.seo.description,
    alumniOf: { "@type": "CollegeOrUniversity", name: site.seo.alumniOf },
    knowsAbout: site.seo.knowsAbout,
    knowsLanguage: site.seo.knowsLanguage,
    sameAs: Object.values(site.links),
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Portfolio />
    </>
  );
}
