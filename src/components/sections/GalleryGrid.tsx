"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { galleryItems } from "@/lib/content";
import { FadeIn } from "@/components/ui/FadeIn";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "all", label: "All" },
  { id: "before-after", label: "Before & After" },
  { id: "facility", label: "Facility" },
  { id: "team", label: "Team" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export function GalleryGrid() {
  const [active, setActive] = useState<TabId>("all");

  const filtered = useMemo(() => {
    if (active === "all") return galleryItems;
    return galleryItems.filter((item) => item.category === active);
  }, [active]);

  return (
    <div>
      <div
        className="mb-8 flex flex-wrap justify-center gap-2"
        role="tablist"
        aria-label="Gallery categories"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active === tab.id}
            onClick={() => setActive(tab.id)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold transition",
              active === tab.id
                ? "bg-primary text-white"
                : "bg-white text-accent border border-primary/15 hover:bg-primary/5"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, index) => (
          <FadeIn key={item.id} delay={index * 0.05}>
            <figure className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-white shadow-soft">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-accent/85 to-transparent p-4 text-sm font-medium text-white">
                {item.title}
              </figcaption>
            </figure>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
