import { images } from "./images";

export const testimonials = [
  {
    id: 1,
    name: "Sara T.",
    treatment: "Orthodontics",
    rating: 5,
    quote:
      "My braces journey at Lewi Speciality Dental was smooth and professional. The team explained every step and my smile has never looked better.",
  },
  {
    id: 2,
    name: "Daniel M.",
    treatment: "Cosmetic Dentistry",
    rating: 5,
    quote:
      "I got zirconia crowns and the result looks completely natural. Dr. Euel and the staff made me feel comfortable throughout.",
  },
  {
    id: 3,
    name: "Hanna G.",
    treatment: "Consultation",
    rating: 5,
    quote:
      "The consultation was thorough and honest. They took time to plan my treatment and answered all my questions clearly.",
  },
  {
    id: 4,
    name: "Yonas K.",
    treatment: "General Oral Health",
    rating: 5,
    quote:
      "I had gum issues that other clinics overlooked. Here I finally got proper care and lasting relief. Highly recommend both branches.",
  },
  {
    id: 5,
    name: "Meron A.",
    treatment: "Orthodontics",
    rating: 5,
    quote:
      "Flexible Sunday appointments made it easy to fit visits into my schedule. Professional care in a calm, modern clinic.",
  },
] as const;

export const team = [
  {
    name: "Dr. Euel Lewi",
    role: "Founder & Lead Dentist",
    bio: "Specialist in orthodontics and cosmetic dentistry with a passion for transforming smiles across Addis Ababa.",
    image: images.drPortrait,
  },
  {
    name: "Clinic Care",
    role: "Treatment Room",
    bio: "Modern chairs and equipment for comfortable orthodontic and cosmetic procedures at both branches.",
    image: images.dentalRoom,
  },
  {
    name: "Dr. Euel Lewi",
    role: "In Clinic",
    bio: "Welcoming patients every day with clear guidance and specialist attention from consultation to smile results.",
    image: images.drInOffice,
  },
] as const;

export const galleryItems = [
  {
    id: 1,
    category: "before-after" as const,
    title: "Braces Alignment",
    image: images.beforeAfter.braces,
  },
  {
    id: 2,
    category: "before-after" as const,
    title: "Invisalign Smile",
    image: images.beforeAfter.invisalign,
  },
  {
    id: 3,
    category: "before-after" as const,
    title: "Smile Restoration",
    image: images.beforeAfter.restoration,
  },
  {
    id: 4,
    category: "before-after" as const,
    title: "Implant — Urael",
    image: images.beforeAfter.implantUrael,
  },
  {
    id: 5,
    category: "before-after" as const,
    title: "Treatment Result 1",
    image: images.beforeAfter.ba01,
  },
  {
    id: 6,
    category: "before-after" as const,
    title: "Treatment Result 2",
    image: images.beforeAfter.ba02,
  },
  {
    id: 7,
    category: "before-after" as const,
    title: "Treatment Result 3",
    image: images.beforeAfter.ba03,
  },
  {
    id: 8,
    category: "before-after" as const,
    title: "Treatment Result 4",
    image: images.beforeAfter.ba04,
  },
  {
    id: 9,
    category: "before-after" as const,
    title: "Treatment Result 5",
    image: images.beforeAfter.ba05,
  },
  {
    id: 10,
    category: "before-after" as const,
    title: "Treatment Result 6",
    image: images.beforeAfter.ba06,
  },
  {
    id: 11,
    category: "before-after" as const,
    title: "Treatment Result 7",
    image: images.beforeAfter.ba07,
  },
  {
    id: 12,
    category: "before-after" as const,
    title: "Treatment Result 8",
    image: images.beforeAfter.ba08,
  },
  {
    id: 13,
    category: "before-after" as const,
    title: "Treatment Result 9",
    image: images.beforeAfter.ba09,
  },
  {
    id: 14,
    category: "before-after" as const,
    title: "Treatment Result 10",
    image: images.beforeAfter.ba10,
  },
  {
    id: 15,
    category: "facility" as const,
    title: "Treatment Room",
    image: images.dentalRoom,
  },
  {
    id: 16,
    category: "facility" as const,
    title: "Clinic Interior",
    image: images.drInOffice,
  },
  {
    id: 17,
    category: "facility" as const,
    title: "Clear Aligners",
    image: images.clearAligners,
  },
  {
    id: 18,
    category: "team" as const,
    title: "Dr. Euel Lewi",
    image: images.drPortrait,
  },
  {
    id: 19,
    category: "team" as const,
    title: "Dr. Euel in Clinic",
    image: images.drInOffice,
  },
  {
    id: 20,
    category: "team" as const,
    title: "At the Chair",
    image: images.dentalRoom,
  },
];

export const blogPosts = [
  {
    slug: "caring-for-braces-at-home",
    title: "Caring for Braces at Home",
    excerpt:
      "Simple daily habits that keep your orthodontic treatment on track between appointments.",
    date: "2026-06-12",
    category: "Orthodontics",
    readTime: "4 min read",
  },
  {
    slug: "zirconia-crowns-explained",
    title: "Zirconia Crowns Explained",
    excerpt:
      "Why zirconia crowns are a popular choice for natural-looking, durable smile restoration.",
    date: "2026-05-28",
    category: "Cosmetic Dentistry",
    readTime: "5 min read",
  },
  {
    slug: "why-regular-dental-checkups-matter",
    title: "Why Regular Dental Checkups Matter",
    excerpt:
      "How preventive visits catch issues early and protect your oral health long term.",
    date: "2026-05-10",
    category: "Oral Health",
    readTime: "3 min read",
  },
] as const;

export const whyChooseUs = [
  {
    title: "Specialist Expertise",
    description:
      "Focused care in orthodontics and cosmetic dentistry led by Dr. Euel Lewi.",
  },
  {
    title: "Two Convenient Branches",
    description:
      "Visit us in Bole or Urael/Atlas — both wheelchair accessible with flexible hours.",
  },
  {
    title: "Modern Technology",
    description:
      "Advanced equipment and techniques for precise diagnostics and comfortable treatment.",
  },
  {
    title: "Patient-First Philosophy",
    description:
      "Clear explanations, honest planning, and a calm environment for every visit.",
  },
] as const;
