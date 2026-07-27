import type { Metadata } from "next";
import { GalleryGrid } from "@/components/sections/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse before-and-after results, clinic facilities, and team photos from Lewi Speciality Dental Clinic.",
};

export default function GalleryPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary to-accent py-16 text-white md:py-20">
        <div className="container-narrow">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
            Visual Stories
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold md:text-5xl">
            Gallery
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85">
            Explore treatment results, our modern facilities, and the team behind
            your care.
          </p>
        </div>
      </section>

      <section className="section-padding bg-section-fade">
        <div className="container-narrow">
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}
