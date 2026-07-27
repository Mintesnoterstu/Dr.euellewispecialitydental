import type { Metadata } from "next";
import { CreditCard, MapPin, Phone, Accessibility } from "lucide-react";
import { ClinicForm } from "@/components/forms/ClinicForm";
import { FadeIn } from "@/components/ui/FadeIn";
import { clinic, locations } from "@/lib/clinic";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Lewi Speciality Dental Clinic. Call, message, or visit our Bole and Urael/Atlas branches in Addis Ababa.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary to-accent py-16 text-white md:py-20">
        <div className="container-narrow">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
            Get in Touch
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold md:text-5xl">
            Contact Us
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85">
            Send a message, call us, or visit either branch. We&apos;re here to help
            you start your smile journey.
          </p>
        </div>
      </section>

      <section className="section-padding bg-section-fade">
        <div className="container-narrow grid gap-10 lg:grid-cols-5">
          <FadeIn className="lg:col-span-3">
            <div className="rounded-2xl border border-primary/10 bg-white p-6 shadow-soft md:p-8">
              <h2 className="font-display text-2xl font-bold text-accent">
                Send a Message
              </h2>
              <p className="mt-2 text-sm text-ink/60">
                We typically respond within one business day.
              </p>
              <div className="mt-6">
                <ClinicForm type="contact" />
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl border border-primary/10 bg-white p-6 shadow-soft">
              <h2 className="font-display text-xl font-semibold text-accent">
                Phone
              </h2>
              <ul className="mt-4 space-y-3">
                {clinic.phones.map((phone, index) => (
                  <li key={phone}>
                    <a
                      href={`tel:${clinic.phonesTel[index]}`}
                      className="inline-flex items-center gap-2 font-medium text-primary hover:underline"
                    >
                      <Phone className="h-4 w-4" />
                      {phone}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-ink/60">{clinic.hoursDetail}</p>
            </div>

            <div className="rounded-2xl border border-primary/10 bg-white p-6 shadow-soft">
              <h2 className="font-display text-xl font-semibold text-accent">
                Branches
              </h2>
              <ul className="mt-4 space-y-4">
                {locations.map((location) => (
                  <li key={location.id} className="flex gap-2 text-sm text-ink/70">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <div>
                      <p className="font-medium text-accent">{location.name}</p>
                      <p>{location.address}</p>
                      <p className="text-ink/50">{location.landmark}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-primary/10 bg-white p-6 shadow-soft">
              <h2 className="mb-3 flex items-center gap-2 font-display text-xl font-semibold text-accent">
                <CreditCard className="h-5 w-5 text-primary" />
                Payment Methods
              </h2>
              <p className="text-sm text-ink/70">
                {clinic.paymentMethods.join(" · ")}
              </p>
              <h2 className="mb-3 mt-6 flex items-center gap-2 font-display text-xl font-semibold text-accent">
                <Accessibility className="h-5 w-5 text-primary" />
                Accessibility
              </h2>
              <p className="text-sm text-ink/70">{clinic.accessibility}</p>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
