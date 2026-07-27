import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  Check,
  Shield,
  Smile,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Orthodontics, cosmetic dentistry, general oral health, and consultations at Lewi Speciality Dental Clinic in Addis Ababa.",
};

const icons: Record<string, LucideIcon> = {
  Smile,
  Sparkles,
  Shield,
  CalendarDays,
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary to-accent py-16 text-white md:py-20">
        <div className="container-narrow">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
            What We Offer
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold md:text-5xl">
            Our Dental Services
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85">
            Specialist care designed around your smile — from alignment and aesthetics
            to everyday oral health and clear treatment planning.
          </p>
        </div>
      </section>

      <section className="section-padding bg-section-fade">
        <div className="container-narrow space-y-16">
          {services.map((service, index) => {
            const Icon = icons[service.icon] ?? Smile;
            const reversed = index % 2 === 1;

            return (
              <FadeIn key={service.slug}>
                <article
                  id={service.slug}
                  className={`grid items-center gap-8 overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-soft lg:grid-cols-2 ${
                    reversed ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className="relative min-h-[260px] lg:min-h-[360px]">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                  <div className="p-6 md:p-10">
                    <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3 text-primary">
                      <Icon className="h-6 w-6" aria-hidden />
                    </div>
                    <h2 className="font-display text-3xl font-bold text-accent">
                      {service.title}
                    </h2>
                    <p className="mt-3 leading-relaxed text-ink/70">
                      {service.description}
                    </p>
                    <ul className="mt-6 space-y-2">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex gap-2 text-sm text-ink/80">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-highlight" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <Link href="/book" className="btn-primary">
                        Book Now
                      </Link>
                      <Link href="/contact" className="btn-outline">
                        Ask a Question
                      </Link>
                    </div>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </section>
    </>
  );
}
