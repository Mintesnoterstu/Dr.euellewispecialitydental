import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { team, whyChooseUs } from "@/lib/content";
import { clinic } from "@/lib/clinic";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Dr. Euel Lewi and the Lewi Speciality Dental Clinic team. Learn our philosophy, technology, and commitment to smile excellence in Addis Ababa.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary to-accent py-16 text-white md:py-20">
        <div className="container-narrow">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
            Our Story
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold md:text-5xl">
            About {clinic.name}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85">
            Where expertise meets aesthetic excellence — caring for smiles across
            Addis Ababa with specialist orthodontic and cosmetic dentistry.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-narrow grid items-center gap-10 lg:grid-cols-2">
          <FadeIn>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-lift">
              <Image
                src={images.drPortrait}
                alt="Dr. Euel Lewi"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Founder
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-accent md:text-4xl">
              Dr. Euel Lewi
            </h2>
            <p className="mt-4 leading-relaxed text-ink/70">
              Dr. Euel Lewi founded Lewi Speciality Dental Clinic to bring advanced
              orthodontic and cosmetic dental care to Addis Ababa. With a focus on
              precision, aesthetics, and patient comfort, the clinic helps people
              achieve healthier, more confident smiles.
            </p>
            <p className="mt-4 leading-relaxed text-ink/70">
              Our philosophy is simple: listen carefully, diagnose thoroughly, explain
              clearly, and treat with excellence. Whether you need braces, zirconia
              crowns, or a routine consultation, you receive specialist attention at
              every step.
            </p>
            <Link href="/book" className="btn-primary mt-8">
              Book a Consultation
            </Link>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding bg-section-fade">
        <div className="container-narrow">
          <SectionHeading
            eyebrow="Our Clinic"
            title="People & Place Behind Your Smile"
            description="Meet Dr. Euel Lewi and see the modern treatment environment at Lewi Speciality Dental."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member, index) => (
              <FadeIn key={`${member.name}-${member.role}`} delay={index * 0.08}>
                <article className="overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-soft">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-xl font-semibold text-accent">
                      {member.name}
                    </h3>
                    <p className="text-sm font-medium text-primary">{member.role}</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink/70">
                      {member.bio}
                    </p>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-narrow">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Care Built Around You"
          />
          <div className="grid gap-6 sm:grid-cols-2">
            {whyChooseUs.map((item, index) => (
              <FadeIn key={item.title} delay={index * 0.08}>
                <div className="rounded-2xl border border-primary/10 bg-surface p-6">
                  <h3 className="font-display text-xl font-semibold text-accent">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-ink/70">{item.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-primary/5">
        <div className="container-narrow grid gap-10 lg:grid-cols-2">
          <FadeIn>
            <SectionHeading
              align="left"
              eyebrow="Technology"
              title="Modern Equipment, Comfortable Care"
              description="We invest in tools and techniques that support precise diagnostics and smoother treatment experiences."
            />
            <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-2xl shadow-soft">
              <Image
                src={images.dentalRoom}
                alt="Modern dental treatment room at Lewi Speciality Dental"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <ul className="space-y-4 text-ink/80">
              {[
                "Digital diagnostics for clearer treatment planning",
                "Aesthetic materials including zirconia restorations",
                "Modern orthodontic systems for effective alignment",
                "Comfort-focused chairs and sterilized clinical environments",
                "Accessible facilities with wheelchair-friendly parking and restrooms",
              ].map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-primary/10 bg-white px-5 py-4 shadow-soft"
                >
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
