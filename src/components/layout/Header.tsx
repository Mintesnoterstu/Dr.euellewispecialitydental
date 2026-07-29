"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { clinic } from "@/lib/clinic";
import { images } from "@/lib/images";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/locations", label: "Locations" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-primary/10 bg-white/95 shadow-soft backdrop-blur-md"
          : "bg-white/80 backdrop-blur-sm"
      )}
    >
      <div className="border-b border-primary/10 bg-primary text-white">
        <div className="container-narrow flex flex-wrap items-center justify-between gap-2 py-1.5 text-xs sm:text-sm">
          <p>{clinic.hours}</p>
          <a
            href={`tel:${clinic.phonesTel[0]}`}
            className="inline-flex items-center gap-1.5 font-medium hover:underline"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden />
            Emergency / Call: {clinic.phones[0]}
          </a>
        </div>
      </div>

      <div className="container-narrow flex items-center justify-between gap-4 py-3">
        <Link href="/" className="group flex min-w-0 items-center gap-3">
          <Image
            src={images.logo}
            alt="Lewi Dental Clinic logo"
            width={56}
            height={56}
            className="h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14"
            priority
          />
          <span className="min-w-0">
            <span className="block font-display text-lg font-bold leading-tight text-primary transition group-hover:text-primary-dark sm:text-xl">
              Lewi Speciality Dental
            </span>
            <span className="block text-xs text-accent/80 sm:text-sm">
              Dr. Euel Lewi Speciality Dental
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium transition",
                pathname === link.href
                  ? "bg-primary/10 text-primary"
                  : "text-accent hover:bg-primary/5 hover:text-primary"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/book" className="btn-primary ml-2 py-2.5 text-sm">
            Book Appointment
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex rounded-lg border border-primary/20 p-2 text-primary lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="border-t border-primary/10 bg-white px-4 py-4 lg:hidden"
          aria-label="Mobile"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-3 py-3 text-base font-medium",
                  pathname === link.href
                    ? "bg-primary/10 text-primary"
                    : "text-accent"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/book" className="btn-primary mt-2">
              Book Appointment
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
