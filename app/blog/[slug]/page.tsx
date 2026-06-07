// app/blog/[slug]/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPost } from "@/lib/blog";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Artículo no encontrado — AURALIS" };
  return {
    title: `${post.title} — AURALIS`,
    description: post.excerpt,
  };
}

/** MDX component overrides using AURALIS design tokens */
const mdxComponents = {
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      {...props}
      style={{
        fontFamily: "var(--font-editorial)",
        fontSize: "1.75rem",
        fontWeight: 300,
        color: "var(--color-star-white)",
        letterSpacing: "-0.01em",
        marginTop: "2.5rem",
        marginBottom: "1rem",
        lineHeight: 1.25,
      }}
    />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      {...props}
      style={{
        fontFamily: "var(--font-editorial)",
        fontSize: "1.375rem",
        fontWeight: 300,
        color: "var(--color-star-white)",
        letterSpacing: "-0.01em",
        marginTop: "2rem",
        marginBottom: "0.75rem",
        lineHeight: 1.3,
      }}
    />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p
      {...props}
      style={{
        color: "var(--color-lunar-silver)",
        fontSize: "1.0625rem",
        lineHeight: 1.75,
        marginBottom: "1.25rem",
      }}
    />
  ),
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong
      {...props}
      style={{ color: "var(--color-star-white)", fontWeight: 500 }}
    />
  ),
  em: (props: React.HTMLAttributes<HTMLElement>) => (
    <em
      {...props}
      style={{ color: "var(--color-supernova-gold)", fontStyle: "italic" }}
    />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul
      {...props}
      style={{
        color: "var(--color-lunar-silver)",
        paddingLeft: "1.5rem",
        marginBottom: "1.25rem",
        lineHeight: 1.75,
      }}
    />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol
      {...props}
      style={{
        color: "var(--color-lunar-silver)",
        paddingLeft: "1.5rem",
        marginBottom: "1.25rem",
        lineHeight: 1.75,
      }}
    />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => (
    <li {...props} style={{ marginBottom: "0.375rem" }} />
  ),
  hr: () => (
    <hr
      style={{
        border: "none",
        borderTop: "1px solid var(--color-border)",
        margin: "2.5rem 0",
      }}
    />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      {...props}
      style={{
        borderLeft: "2px solid var(--color-supernova-gold)",
        paddingLeft: "1.25rem",
        marginLeft: 0,
        marginBottom: "1.25rem",
        color: "var(--color-lunar-silver)",
        fontStyle: "italic",
      }}
    />
  ),
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    <code
      {...props}
      style={{
        fontFamily: "var(--font-mono)",
        fontSize: "0.875em",
        backgroundColor: "var(--color-graphite-matter)",
        padding: "0.125rem 0.375rem",
        borderRadius: "0.25rem",
        color: "var(--color-supernova-gold)",
      }}
    />
  ),
};

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) notFound();

  return (
    <div style={{ minHeight: "100dvh" }}>
      <div className="max-w-2xl mx-auto px-6 pt-28 pb-20">
        {/* Back link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-[11px] uppercase text-[var(--color-lunar-silver)] mb-10 hover:text-[var(--color-supernova-gold)] transition-colors duration-200"
          style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.2em" }}
        >
          <span aria-hidden="true">←</span> Blog
        </Link>

        {/* Post header */}
        <header className="mb-12">
          <span
            className="text-[10px] uppercase text-[var(--color-supernova-gold)] block mb-4"
            style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.2em" }}
          >
            {post.category}
          </span>

          <h1
            className="font-editorial text-4xl md:text-5xl font-light text-[var(--color-star-white)] leading-tight mb-6"
            style={{ letterSpacing: "-0.01em" }}
          >
            {post.title}
          </h1>

          <p
            className="text-base text-[var(--color-lunar-silver)] leading-relaxed mb-8"
            style={{ opacity: 0.8 }}
          >
            {post.excerpt}
          </p>

          <div
            className="flex items-center gap-4 text-[11px] text-[var(--color-lunar-silver)]"
            style={{ fontFamily: "var(--font-mono)", opacity: 0.5 }}
          >
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("es-ES", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
            <span aria-hidden="true">·</span>
            <span>{post.readTime} lectura</span>
          </div>

          <div
            className="mt-8 border-t"
            style={{ borderColor: "var(--color-border)" }}
          />
        </header>

        {/* MDX content */}
        <div>
          <MDXRemote source={post.content} components={mdxComponents} />
        </div>

        {/* Footer nav */}
        <div
          className="mt-16 pt-10 border-t"
          style={{ borderColor: "var(--color-border)" }}
        >
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[11px] uppercase text-[var(--color-lunar-silver)] hover:text-[var(--color-supernova-gold)] transition-colors duration-200"
            style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.2em" }}
          >
            <span aria-hidden="true">←</span> Volver al blog
          </Link>
        </div>
      </div>
    </div>
  );
}
