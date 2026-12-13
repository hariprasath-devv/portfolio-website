import { toPlainText } from "@portabletext/react";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppImage } from "@/components/ui/app-image";
import { Badge } from "@/components/ui/badge";
import { RichText } from "@/components/ui/rich-text";
import { getPostBySlug, getPosts, getSiteSettings } from "@/lib/queries";
import { formatDate, readingTime } from "@/lib/utils";

export const revalidate = 3600;

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = await getPostBySlug((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      ...(post.coverImage ? { images: [{ url: post.coverImage.url }] } : {}),
    },
  };
}

export default async function PostPage({ params }: Params) {
  const [settings, post] = await Promise.all([
    getSiteSettings(),
    getPostBySlug((await params).slug),
  ]);
  if (!settings.showBlog || !post) notFound();
  const minutes = readingTime(toPlainText(post.body));
  return (
    <article className="container-page max-w-4xl pt-36 pb-24">
      <Link
        href="/blog"
        className="label hover:text-foreground mb-8 inline-flex items-center gap-2"
      >
        <ArrowLeft className="size-4" aria-hidden="true" /> All posts
      </Link>
      <p className="label mb-4">
        <time dateTime={post.publishedAt}>
          {formatDate(post.publishedAt, { dateStyle: "long" })}
        </time>{" "}
        · {minutes} min read
      </p>
      <h1 className="text-section">{post.title}</h1>
      <p className="text-muted mt-6 text-xl">{post.excerpt}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {post.tags.map((t) => (
          <li key={t}>
            <Badge>{t}</Badge>
          </li>
        ))}
      </ul>
      {post.coverImage ? (
        <div className="border-border relative mt-12 aspect-[16/9] overflow-hidden rounded-[var(--radius)] border">
          <AppImage
            image={post.coverImage}
            fill
            priority
            sizes="(min-width: 896px) 896px, 100vw"
            className="object-cover"
          />
        </div>
      ) : null}
      <RichText value={post.body} className="mt-12 text-lg" />
    </article>
  );
}
