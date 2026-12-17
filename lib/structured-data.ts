import { SERVICE_PILLARS, SITE, SOCIAL_LINKS, TEAM, type ServicePillar } from "@/lib/site-config";

/**
 * schema.org structured data, so search engines and AI agents can answer
 * questions about the business without guessing. Pages reference the
 * business by ORG_ID instead of repeating it.
 */

const abs = (path: string) => `${SITE.url}${path}`;

export const ORG_ID = abs("/#organization");
const WEBSITE_ID = abs("/#website");

const founder = TEAM.find((member) => /founder/i.test(member.title));

/**
 * The business, rendered once in the root layout as its own top-level block.
 * Plain "LocalBusiness" on purpose: some checkers only recognise the exact
 * types Organization/LocalBusiness and don't look inside @graph, and
 * schema.org no longer recommends the ProfessionalService subtype.
 */
export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": ORG_ID,
  name: SITE.name,
  url: SITE.url,
  logo: { "@type": "ImageObject", url: abs("/logo.png") },
  image: abs("/logo.png"),
  description: SITE.description,
  email: SITE.email,
  telephone: SITE.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.state,
    postalCode: SITE.address.zip,
    addressCountry: "IN",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: SITE.openingHours.days,
    opens: SITE.openingHours.opens,
    closes: SITE.openingHours.closes,
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: SITE.phone,
    email: SITE.email,
    contactType: "sales",
  },
  ...(founder ? { founder: { "@type": "Person", name: founder.name, jobTitle: founder.title } } : {}),
  knowsAbout: SERVICE_PILLARS.map((service) => service.name),
  sameAs: SOCIAL_LINKS.map((link) => link.href),
};

/** The website itself, also rendered in the root layout. */
export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE.url,
  name: SITE.name,
  description: SITE.description,
  inLanguage: "en",
  publisher: { "@id": ORG_ID },
};

/** BreadcrumbList from [name, path] pairs, starting at Home. */
export function breadcrumbJsonLd(trail: [name: string, path: string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"] as const, ...trail].map(([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: abs(path),
    })),
  };
}

export function serviceJsonLd(service: ServicePillar) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.shortDescription,
    url: abs(`/services/${service.slug}`),
    provider: { "@id": ORG_ID },
  };
}

export const servicesListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: `${SITE.name} services`,
  itemListElement: SERVICE_PILLARS.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: service.name,
    url: abs(`/services/${service.slug}`),
  })),
};

/** AboutPage / ContactPage: says what the page is and whose it is. */
export function webPageJsonLd(type: "AboutPage" | "ContactPage", name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    name,
    url: abs(path),
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
  };
}
