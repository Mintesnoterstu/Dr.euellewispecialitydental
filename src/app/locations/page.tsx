import type { Metadata } from "next";
import Link from "next/link";
import { Clock, MapPin, ParkingCircle, Phone } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { locations, clinic } from "@/lib/clinic";

export const metadata: Metadata = {
  title: "Locations",
  description:
    "Visit Lewi Speciality Dental Clinic in Bole (Getu Commercial Center) or Urael/Atlas (AB Zone Business Centre), Addis Ababa.",
};

export default function LocationsPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary to-accent py-16 text-white md:py-20">
        <div className="container-narrow">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
            Find Us
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold md:text-5xl">
            Our Locations
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85">
            Two conveniently located branches in Addis Ababa — both wheelchair
            accessible with flexible hours, including Sundays.
          </p>
        </div>
      </section>

      <section className="section-padding bg-section-fade">
        <div className="container-narrow space-y-12">
          {locations.map((location, index) => (
            <FadeIn key={location.id} delay={index * 0.08}>
              <article className="overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-soft">
                <div className="grid lg:grid-cols-2">
                  <div className="relative min-h-[320px]">
                    <iframe
                      title={`Google Map — ${location.name}`}
                      src={location.mapEmbed}
                      className="absolute inset-0 h-full w-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                  </div>
                  <div className="p-6 md:p-10">
                    <h2 className="font-display text-3xl font-bold text-accent">
                      {location.name}
                    </h2>
                    <ul className="mt-6 space-y-4 text-ink/80">
                      <li className="flex gap-3">
                        <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <div>
                          <p className="font-medium text-accent">{location.address}</p>
                          <p className="text-sm text-ink/60">{location.landmark}</p>
                          <p className="text-sm text-ink/60">{location.city}</p>
                        </div>
                      </li>
                      <li className="flex gap-3">
                        <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <a
                          href={`tel:${location.phoneTel}`}
                          className="font-medium text-primary hover:underline"
                        >
                          {location.phone}
                        </a>
                      </li>
                      <li className="flex gap-3">
                        <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span>{location.hours}</span>
                      </li>
                      <li className="flex gap-3">
                        <ParkingCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span>{location.parking}</span>
                      </li>
                    </ul>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <a
                        href={location.mapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline"
                      >
                        Open in Google Maps
                      </a>
                      <Link href="/book" className="btn-primary">
                        Book at This Branch
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        <div className="container-narrow mt-12 rounded-2xl bg-accent px-6 py-8 text-center text-white">
          <p className="text-lg">
            Need help choosing a branch? Call{" "}
            <a href={`tel:${clinic.phonesTel[0]}`} className="font-semibold text-secondary underline">
              {clinic.phones[0]}
            </a>{" "}
            or{" "}
            <a href={`tel:${clinic.phonesTel[1]}`} className="font-semibold text-secondary underline">
              {clinic.phones[1]}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
