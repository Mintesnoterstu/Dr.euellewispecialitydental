import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/content";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = blogPosts.find((item) => item.slug === params.slug);
  if (!post) return { title: "Article" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

const bodies: Record<string, string[]> = {
  "caring-for-braces-at-home": [
    "Orthodontic treatment works best when home care supports what we do in the clinic. Brush carefully around brackets, floss daily with threaders or water flossers, and avoid hard or sticky foods that can damage wires.",
    "If a wire irritates your cheek or a bracket feels loose, contact us promptly. Small adjustments early prevent bigger delays later.",
    "Keep your scheduled visits — progress checks help us fine-tune your alignment and keep your smile journey on track.",
  ],
  "zirconia-crowns-explained": [
    "Zirconia crowns are valued for strength and a natural appearance. They can restore damaged teeth while blending with surrounding enamel for a seamless look.",
    "During consultation, we assess bite, shade, and gum health to design a crown that fits your smile goals. Proper preparation and bonding help crowns last for years.",
    "If you are considering aesthetic restoration, ask us whether zirconia is the right option for your tooth and lifestyle.",
  ],
  "why-regular-dental-checkups-matter": [
    "Many dental problems start quietly. Regular checkups help us catch cavities, gum inflammation, and bite issues before they become painful or expensive.",
    "Professional cleanings remove buildup brushing misses, and diagnostics give a clearer picture of your oral health over time.",
    "Flexible scheduling — including Sundays — makes preventive care easier to fit into your week. Book a visit at either of our Addis Ababa branches.",
  ],
};

export default function BlogPostPage({ params }: Props) {
  const post = blogPosts.find((item) => item.slug === params.slug);
  if (!post) notFound();

  const paragraphs = bodies[post.slug] ?? [post.excerpt];

  return (
    <article>
      <section className="bg-gradient-to-br from-primary to-accent py-16 text-white md:py-20">
        <div className="container-narrow max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
            {post.category}
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold md:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-white/75">
            {new Date(post.date).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}{" "}
            · {post.readTime}
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-narrow max-w-3xl space-y-5 text-lg leading-relaxed text-ink/80">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="rounded-2xl bg-primary/5 p-6">
            <p className="font-display text-xl font-semibold text-accent">
              Ready for a healthier smile?
            </p>
            <Link href="/book" className="btn-primary mt-4">
              Book Your Consultation
            </Link>
          </div>
          <Link href="/blog" className="inline-block text-sm font-semibold text-primary hover:underline">
            ← Back to Blog
          </Link>
        </div>
      </section>
    </article>
  );
}
