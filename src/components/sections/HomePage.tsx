import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import {
  Facebook,
  Instagram,
  Send,
} from "lucide-react";
import { clinic, locations } from "@/lib/clinic";
import { galleryItems, whyChooseUs } from "@/lib/content";
import { services } from "@/lib/services";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { TestimonialsCarousel } from "@/components/sections/TestimonialsCarousel";
import { HeroSection } from "@/components/sections/HeroSection";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15z" />
    </svg>
  );
}

const social = [
  { href: clinic.social.facebook, label: "Facebook", Icon: Facebook },
  { href: clinic.social.instagram, label: "Instagram", Icon: Instagram },
  { href: clinic.social.tiktok, label: "TikTok", Icon: TikTokIcon },
  { href: clinic.social.telegram, label: "Telegram", Icon: Send },
];

export function HomePage() {
  const beforeAfter = galleryItems
    .filter((item) => item.category === "before-after")
    .slice(0, 6);

  return (
    <>
      <HeroSection />

      <section className="border-b border-primary/10 bg-white py-10">
        <div className="container-narrow grid gap-6 sm:grid-cols-3">
          {clinic.trustBadges.map((badge, index) => (
            <FadeIn key={badge.label} delay={index * 0.08}>
              <div className="text-center">
                <p className="font-display text-3xl font-bold text-primary md:text-4xl">
                  {badge.value}
                </p>
                <p className="mt-1 text-sm font-medium text-ink/70">{badge.label}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="section-padding bg-section-fade">
        <div className="container-narrow">
          <SectionHeading
            eyebrow="Our Care"
            title="Speciality Services"
            description="From orthodontics to cosmetic dentistry, we help you achieve a healthier, more confident smile."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <ServiceCard key={service.slug} service={service} index={index} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/services" className="btn-outline">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-narrow">
          <SectionHeading
            eyebrow="Visit Us"
            title="Two Branches in Addis Ababa"
            description="Convenient care in Bole and Urael/Atlas — both wheelchair accessible."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {locations.map((location, index) => (
              <FadeIn key={location.id} delay={index * 0.1}>
                <article className="h-full overflow-hidden rounded-2xl border border-primary/10 bg-surface shadow-soft">
                  <div className="relative h-48">
                    <iframe
                      title={`Map of ${location.name}`}
                      src={location.mapEmbed}
                      className="absolute inset-0 h-full w-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-semibold text-accent">
                      {location.name}
                    </h3>
                    <p className="mt-2 flex gap-2 text-sm text-ink/70">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {location.address}
                    </p>
                    <p className="mt-1 pl-6 text-sm text-ink/50">{location.landmark}</p>
                    <a
                      href={`tel:${location.phoneTel}`}
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                    >
                      <Phone className="h-4 w-4" />
                      {location.phone}
                    </a>
                    <div className="mt-5">
                      <Link href="/locations" className="text-sm font-semibold text-highlight hover:underline">
                        Get Directions
                      </Link>
                    </div>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-primary/5">
        <div className="container-narrow">
          <SectionHeading
            eyebrow="Patient Stories"
            title="What Our Patients Say"
            description="Real experiences from smiles we've helped transform."
          />
          <TestimonialsCarousel />
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-narrow">
          <SectionHeading
            eyebrow="Results"
            title="Before & After Gallery"
            description="See the difference specialist care can make."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {beforeAfter.map((item, index) => (
              <FadeIn key={item.id} delay={index * 0.08}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-500 hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-accent/80 to-transparent p-4">
                    <p className="text-sm font-medium text-white">{item.title}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/gallery" className="btn-outline">
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-accent text-white">
        <div className="container-narrow">
          <SectionHeading
            eyebrow="Connect"
            title="Follow Our Smile Journey"
            description="Tips, transformations, and clinic updates across social media."
            light
          />
          <div className="flex flex-wrap items-center justify-center gap-4">
            {social.map(({ href, label, Icon }, index) => (
              <FadeIn key={label} delay={index * 0.06}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 font-medium transition hover:bg-secondary hover:text-accent"
                >
                  <Icon className="h-5 w-5" />
                  {label}
                </a>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-section-fade">
        <div className="container-narrow">
          <SectionHeading
            eyebrow="Why Lewi"
            title="Expertise Meets Aesthetic Excellence"
            description="A patient-first clinic built around specialist care and modern comfort."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item, index) => (
              <FadeIn key={item.title} delay={index * 0.08}>
                <div className="h-full rounded-2xl border border-primary/10 bg-white p-6 shadow-soft">
                  <h3 className="font-display text-lg font-semibold text-accent">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">
                    {item.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
          <div className="mt-12 rounded-2xl bg-primary px-6 py-10 text-center text-white md:px-10">
            <h3 className="font-display text-2xl font-bold md:text-3xl">
              Start Your Smile Journey
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-white/85">
              Book your consultation today at our Bole or Urael/Atlas branch.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/book" className="btn-primary">
                Schedule Your Visit
              </Link>
              <a href={`tel:${clinic.phonesTel[0]}`} className="btn-secondary">
                Call {clinic.phones[0]}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
