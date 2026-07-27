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
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Clinical Assistant",
    role: "Patient Care",
    bio: "Dedicated to making every visit comfortable, organized, and welcoming from check-in to follow-up.",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Hygiene Specialist",
    role: "Preventive Care",
    bio: "Focused on cleanings, gum health, and helping patients build lasting oral hygiene habits.",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=800&q=80",
  },
] as const;

export const galleryItems = [
  {
    id: 1,
    category: "before-after" as const,
    title: "Smile Alignment",
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 2,
    category: "before-after" as const,
    title: "Cosmetic Enhancement",
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 3,
    category: "facility" as const,
    title: "Treatment Room",
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 4,
    category: "facility" as const,
    title: "Modern Clinic Interior",
    image:
      "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 5,
    category: "team" as const,
    title: "Care Team",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 6,
    category: "team" as const,
    title: "Patient Consultation",
    image:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 7,
    category: "before-after" as const,
    title: "Whitening Result",
    image:
      "https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 8,
    category: "facility" as const,
    title: "Reception Area",
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80",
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
