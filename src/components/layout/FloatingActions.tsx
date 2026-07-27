"use client";

import Link from "next/link";
import { CalendarCheck, MessageCircle } from "lucide-react";
import { clinic } from "@/lib/clinic";

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3 md:bottom-8 md:right-6">
      <a
        href={`https://wa.me/${clinic.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift transition hover:scale-105"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
      <Link
        href="/book"
        className="flex items-center gap-2 rounded-full bg-highlight px-5 py-3 text-sm font-semibold text-white shadow-lift transition hover:bg-green-600 md:hidden"
      >
        <CalendarCheck className="h-4 w-4" />
        Book Now
      </Link>
    </div>
  );
}
