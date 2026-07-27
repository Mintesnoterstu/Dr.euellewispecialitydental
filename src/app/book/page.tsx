import type { Metadata } from "next";
import { ClinicForm } from "@/components/forms/ClinicForm";
import { FadeIn } from "@/components/ui/FadeIn";
import { clinic } from "@/lib/clinic";

export const metadata: Metadata = {
  title: "Book Appointment",
  description:
    "Book a dental consultation at Lewi Speciality Dental Clinic in Bole or Urael/Atlas, Addis Ababa.",
};

export default function BookPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary to-accent py-16 text-white md:py-20">
        <div className="container-narrow">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
            Appointments
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold md:text-5xl">
            Book Your Consultation Today
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85">
            Choose your preferred branch, service, and time. We&apos;ll confirm your
            appointment shortly.
          </p>
        </div>
      </section>

      <section className="section-padding bg-section-fade">
        <div className="container-narrow grid gap-10 lg:grid-cols-5">
          <FadeIn className="lg:col-span-3">
            <div className="rounded-2xl border border-primary/10 bg-white p-6 shadow-soft md:p-8">
              <h2 className="font-display text-2xl font-bold text-accent">
                Appointment Request
              </h2>
              <p className="mt-2 text-sm text-ink/60">
                Flexible schedule available, including Sundays.
              </p>
              <div className="mt-6">
                <ClinicForm type="book" />
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="lg:col-span-2">
            <div className="rounded-2xl bg-primary p-6 text-white shadow-lift md:p-8">
              <h2 className="font-display text-2xl font-bold">
                Prefer to call?
              </h2>
              <p className="mt-3 text-white/85">
                Speak with our team directly to schedule your visit.
              </p>
              <ul className="mt-6 space-y-3">
                {clinic.phones.map((phone, index) => (
                  <li key={phone}>
                    <a
                      href={`tel:${clinic.phonesTel[index]}`}
                      className="block rounded-xl bg-white/10 px-4 py-3 font-semibold transition hover:bg-white/20"
                    >
                      {phone}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={`https://wa.me/${clinic.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-6 w-full bg-[#25D366] hover:bg-green-600"
              >
                Chat on WhatsApp
              </a>
              <p className="mt-6 text-sm text-white/70">{clinic.hoursDetail}</p>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
