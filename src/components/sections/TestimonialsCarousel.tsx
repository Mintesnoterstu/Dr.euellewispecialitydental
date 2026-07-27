"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { testimonials } from "@/lib/content";
import { FadeIn } from "@/components/ui/FadeIn";

export function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const item = testimonials[index];

  return (
    <FadeIn>
      <div className="relative mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-soft md:p-10">
        <div className="mb-4 flex gap-1 text-secondary" aria-hidden>
          {Array.from({ length: item.rating }).map((_, i) => (
            <Star key={i} className="h-5 w-5 fill-current" />
          ))}
        </div>
        <blockquote className="font-display text-xl leading-relaxed text-accent md:text-2xl">
          “{item.quote}”
        </blockquote>
        <footer className="mt-6">
          <p className="font-semibold text-primary">{item.name}</p>
          <p className="text-sm text-ink/60">{item.treatment}</p>
        </footer>

        <div className="mt-8 flex items-center justify-between">
          <div className="flex gap-2">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                type="button"
                aria-label={`Show testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2.5 w-2.5 rounded-full transition ${
                  i === index ? "bg-primary" : "bg-primary/20"
                }`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() =>
                setIndex((current) =>
                  current === 0 ? testimonials.length - 1 : current - 1
                )
              }
              className="rounded-full border border-primary/20 p-2 text-primary hover:bg-primary/5"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() =>
                setIndex((current) => (current + 1) % testimonials.length)
              }
              className="rounded-full border border-primary/20 p-2 text-primary hover:bg-primary/5"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </FadeIn>
  );
}
