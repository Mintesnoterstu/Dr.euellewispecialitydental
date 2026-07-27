import { clinic, locations } from "./clinic";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://lewispecialitydental.com";

export function absoluteUrl(path = "") {
  return `${siteUrl.replace(/\/$/, "")}${path.startsWith("/") ? path : `/${path}`}`;
}

export const defaultMetadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${clinic.name} | Dr. Euel Lewi | Addis Ababa`,
    template: `%s | ${clinic.name}`,
  },
  description: clinic.description,
  keywords: [
    "dentist Addis Ababa",
    "orthodontics Ethiopia",
    "cosmetic dentistry",
    "dental clinic Bole",
    "dental clinic Urael",
    "Lewi Speciality Dental",
    "Dr. Euel Lewi",
  ],
  openGraph: {
    type: "website" as const,
    locale: "en_US",
    url: siteUrl,
    siteName: clinic.name,
    title: `${clinic.name} | Dr. Euel Lewi`,
    description: clinic.description,
    images: [
      {
        url: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: clinic.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: clinic.name,
    description: clinic.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: clinic.name,
    alternateName: clinic.tagline,
    description: clinic.description,
    url: siteUrl,
    telephone: clinic.phones,
    email: clinic.email,
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
    priceRange: "$$",
    openingHours: "Mo-Su",
    paymentAccepted: clinic.paymentMethods.join(", "),
    sameAs: Object.values(clinic.social),
    address: locations.map((location) => ({
      "@type": "PostalAddress",
      streetAddress: location.address,
      addressLocality: "Addis Ababa",
      addressCountry: "ET",
    })),
    location: locations.map((location) => ({
      "@type": "Place",
      name: location.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: `${location.address}, ${location.landmark}`,
        addressLocality: "Addis Ababa",
        addressCountry: "ET",
      },
      telephone: location.phone,
    })),
  };
}
