import Image from "next/image";
import Link from "next/link";
import {
  Clock,
  Facebook,
  Instagram,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { clinic, locations } from "@/lib/clinic";
import { images } from "@/lib/images";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15z" />
    </svg>
  );
}

const socialLinks = [
  { href: clinic.social.facebook, label: "Facebook", Icon: Facebook },
  { href: clinic.social.instagram, label: "Instagram", Icon: Instagram },
  { href: clinic.social.tiktok, label: "TikTok", Icon: TikTokIcon },
  { href: clinic.social.telegram, label: "Telegram", Icon: Send },
];

export function Footer() {
  return (
    <footer className="bg-accent text-white">
      <div className="container-narrow section-padding grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <Image
              src={images.logo}
              alt="Lewi Dental Clinic logo"
              width={52}
              height={52}
              className="h-12 w-12 rounded-lg bg-white object-contain p-1"
            />
            <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
              {clinic.name}
            </h2>
          </div>
          <p className="mt-2 text-sm text-white/70">{clinic.tagline}</p>
          <p className="mt-4 text-sm leading-relaxed text-white/80">
            {clinic.headline}
          </p>
          <div className="mt-5 flex gap-3">
            {socialLinks.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="rounded-full bg-white/10 p-2.5 transition hover:bg-secondary hover:text-accent"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-display text-lg font-semibold">Quick Links</h3>
          <ul className="space-y-2 text-sm text-white/80">
            {[
              ["Services", "/services"],
              ["About", "/about"],
              ["Locations", "/locations"],
              ["Gallery", "/gallery"],
              ["Blog", "/blog"],
              ["Contact", "/contact"],
              ["Book Appointment", "/book"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="hover:text-secondary">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-display text-lg font-semibold">Locations</h3>
          <ul className="space-y-4 text-sm text-white/80">
            {locations.map((location) => (
              <li key={location.id} className="flex gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                <div>
                  <p className="font-medium text-white">{location.name}</p>
                  <p>{location.address}</p>
                  <p className="text-white/60">{location.landmark}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-display text-lg font-semibold">Contact</h3>
          <ul className="space-y-3 text-sm text-white/80">
            {clinic.phones.map((phone, index) => (
              <li key={phone}>
                <a
                  href={`tel:${clinic.phonesTel[index]}`}
                  className="inline-flex items-center gap-2 hover:text-secondary"
                >
                  <Phone className="h-4 w-4 text-secondary" />
                  {phone}
                </a>
              </li>
            ))}
            <li className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
              <span>{clinic.hoursDetail}</span>
            </li>
          </ul>
          <Link href="/book" className="btn-primary mt-6 bg-secondary text-accent hover:bg-secondary-dark">
            Book Your Consultation
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-white/60">
        © {new Date().getFullYear()} {clinic.name}. All rights reserved.
      </div>
    </footer>
  );
}
