import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppImage } from "@/components/ui/app-image";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { getPosts, getSiteSettings } from "@/lib/queries";
import { formatDate } from "@/lib/utils";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on engineering, design and building for the web.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const [settings, posts] = await Promise.all([getSiteSettings(), getPosts()]);
  if (!settings.showBlog) notFound();
  return (
    <section className="container-page pt-36 pb-24" aria-labelledby="blog-title">
      <SectionHeading
        id="blog-title"
        eyebrow="Blog"
        title="Writing."
        description="Notes on engineering, design and building for the web."
      />
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, i) => (
          <Reveal as="li" key={post._id} delay={i * 0.05}>
            <article className="group glass relative flex h-full flex-col overflow-hidden rounded-[var(--radius)]">
              {post.coverImage ? (
                <div className="relative aspect-[16/10] overflow-hidden">
                  <AppImage
                    image={post.coverImage}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              ) : null}
              <div className="flex flex-1 flex-col gap-3 p-6">
                <time dateTime={post.publishedAt} className="label">
                  {formatDate(post.publishedAt, { dateStyle: "medium" })}
                </time>
                <h2 className="text-xl font-semibold">
                  <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
                    {post.title}
                  </Link>
                </h2>
                <p className="text-muted flex-1">{post.excerpt}</p>
                <ul className="flex flex-wrap gap-2">
                  {post.tags.map((t) => (
                    <li key={t}>
                      <Badge>{t}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
