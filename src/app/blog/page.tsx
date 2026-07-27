import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/ui/FadeIn";
import { blogPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Dental health tips and clinic news from Lewi Speciality Dental Clinic in Addis Ababa.",
};

export default function BlogPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary to-accent py-16 text-white md:py-20">
        <div className="container-narrow">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
            Insights
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold md:text-5xl">
            Blog & News
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85">
            Practical guidance on orthodontics, cosmetic dentistry, and everyday
            oral health.
          </p>
        </div>
      </section>

      <section className="section-padding bg-section-fade">
        <div className="container-narrow grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, index) => (
            <FadeIn key={post.slug} delay={index * 0.08}>
              <article className="flex h-full flex-col rounded-2xl border border-primary/10 bg-white p-6 shadow-soft">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {post.category}
                </p>
                <h2 className="mt-2 font-display text-xl font-semibold text-accent">
                  <Link href={`/blog/${post.slug}`} className="hover:text-primary">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">
                  {post.excerpt}
                </p>
                <div className="mt-5 flex items-center justify-between text-xs text-ink/50">
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </time>
                  <span>{post.readTime}</span>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-4 text-sm font-semibold text-highlight hover:underline"
                >
                  Read Article
                </Link>
              </article>
            </FadeIn>
          ))}
        </div>
        <p className="container-narrow mt-10 text-center text-sm text-ink/50">
          Tip: Add new posts as MDX files in <code className="text-primary">content/blog/</code>{" "}
          or extend <code className="text-primary">src/lib/content.ts</code>.
        </p>
      </section>
    </>
  );
}
