import { images } from "./images";

export const services = [
  {
    slug: "orthodontics",
    title: "Orthodontics",
    shortDescription:
      "Braces and tooth alignment for a confident, healthy smile.",
    description:
      "Our orthodontic care straightens teeth and corrects bite issues using modern braces and alignment techniques tailored to adults and teens.",
    benefits: [
      "Custom treatment plans for every smile",
      "Traditional and aesthetic brace options",
      "Improved bite function and oral health",
      "Regular progress monitoring",
    ],
    icon: "Smile",
    image: images.beforeAfter.braces,
  },
  {
    slug: "cosmetic-dentistry",
    title: "Cosmetic Dentistry",
    shortDescription:
      "Zirconia crowns and aesthetic solutions that look natural.",
    description:
      "Enhance the shape, color, and harmony of your smile with zirconia crowns, veneers, and other aesthetic treatments designed for lasting beauty.",
    benefits: [
      "Natural-looking zirconia crowns",
      "Smile makeovers with lasting results",
      "Color matching for seamless aesthetics",
      "Minimally invasive techniques when possible",
    ],
    icon: "Sparkles",
    image: images.beforeAfter.restoration,
  },
  {
    slug: "general-oral-health",
    title: "General Oral Health",
    shortDescription:
      "Gum care, tooth complications, and everyday dental wellness.",
    description:
      "From gum therapy to managing tooth complications, we provide comprehensive oral health care that keeps your smile strong for years to come.",
    benefits: [
      "Preventive cleanings and checkups",
      "Gum disease treatment and care",
      "Relief for tooth pain and complications",
      "Personalized home-care guidance",
    ],
    icon: "Shield",
    image: images.beforeAfter.implantUrael,
  },
  {
    slug: "consultations",
    title: "Consultations",
    shortDescription:
      "Checkups, diagnostics, and clear treatment planning.",
    description:
      "Start with a thorough consultation. We diagnose carefully, explain options clearly, and build a treatment plan that fits your goals and lifestyle.",
    benefits: [
      "Comprehensive oral examinations",
      "Clear diagnostics and imaging",
      "Transparent treatment planning",
      "No-pressure guidance on next steps",
    ],
    icon: "CalendarDays",
    image: images.dentalRoom,
  },
] as const;

export type ServiceSlug = (typeof services)[number]["slug"];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
