"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { clinic } from "@/lib/clinic";

export function HeroSection() {
  return (
    <section className="relative min-h-[88vh] overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=2000&q=80"
        alt="Modern dental clinic treatment room"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-hero-overlay" />
      <div className="relative container-narrow flex min-h-[88vh] items-center py-20">
        <div className="max-w-2xl text-white">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-secondary"
          >
            {clinic.tagline}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl font-bold leading-tight sm:text-5xl md:text-6xl"
          >
            {clinic.name}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 max-w-xl text-lg text-white/90 md:text-xl"
          >
            {clinic.headline}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Link href="/book" className="btn-primary">
              Book Appointment
            </Link>
            <a href={`tel:${clinic.phonesTel[0]}`} className="btn-secondary">
              <Phone className="h-4 w-4" />
              Call Now: {clinic.phones[0]}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
