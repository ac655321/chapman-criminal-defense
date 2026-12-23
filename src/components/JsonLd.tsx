import { SITE } from "@/lib/site";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function buildFirmSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LegalService",
        "@id": `${SITE.url}/#organization`,
        name: SITE.name,
        url: SITE.url,
        logo: `${SITE.url}/images/ac-law-logo.png`,
        telephone: SITE.phoneDisplay,
        priceRange: "Flat Fee",
        description:
          "Houston criminal defense law firm founded by former Harris County Chief Prosecutor Aaron Chapman, defending misdemeanors, serious felonies, DWI, domestic violence, and white-collar crimes across Harris and Montgomery Counties.",
        areaServed: SITE.citiesServed.map((city) => ({
          "@type": "AdministrativeArea",
          name: `${city}, TX`,
        })),
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
          },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: SITE.googleRating.toFixed(1),
          reviewCount: SITE.googleReviewCount,
          bestRating: "5",
          worstRating: "1",
        },
        sameAs: [SITE.googleMapsUrl, SITE.texasBarUrl],
        founder: {
          "@id": `${SITE.url}/#attorney`,
        },
      },
      {
        "@type": "Person",
        "@id": `${SITE.url}/#attorney`,
        name: SITE.attorneyName,
        jobTitle: SITE.attorneyTitle,
        url: `${SITE.url}/about`,
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: SITE.lawSchool,
        },
        worksFor: {
          "@id": `${SITE.url}/#organization`,
        },
        sameAs: [SITE.texasBarUrl, SITE.googleMapsUrl],
      },
    ],
  };
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
