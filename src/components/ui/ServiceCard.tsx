import Link from "next/link";
import {
  CalendarDays,
  Shield,
  Smile,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";

const icons: Record<string, LucideIcon> = {
  Smile,
  Sparkles,
  Shield,
  CalendarDays,
};

type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  icon: string;
};

export function ServiceCard({
  service,
  index = 0,
}: {
  service: Service;
  index?: number;
}) {
  const Icon = icons[service.icon] ?? Smile;

  return (
    <FadeIn delay={index * 0.08}>
      <article className="group h-full rounded-2xl border border-primary/10 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
        <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3 text-primary transition group-hover:bg-primary group-hover:text-white">
          <Icon className="h-6 w-6" aria-hidden />
        </div>
        <h3 className="font-display text-xl font-semibold text-accent">
          {service.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink/70">
          {service.shortDescription}
        </p>
        <div className="mt-5 flex gap-3">
          <Link
            href={`/services#${service.slug}`}
            className="text-sm font-semibold text-primary hover:underline"
          >
            Learn More
          </Link>
          <Link
            href="/book"
            className="text-sm font-semibold text-highlight hover:underline"
          >
            Book Now
          </Link>
        </div>
      </article>
    </FadeIn>
  );
}
