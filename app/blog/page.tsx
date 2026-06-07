// app/blog/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { EyebrowTag } from "@/components/ui/EyebrowTag";

export const metadata: Metadata = {
  title: "Blog — AURALIS",
  description: "Arte, luz y diseño de interiores. El blog de AURALIS.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div style={{ minHeight: "100dvh" }}>
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20">
        {/* Header */}
        <div className="mb-16">
          <EyebrowTag className="mb-4">Blog</EyebrowTag>
          <h1
            className="font-editorial text-5xl md:text-7xl font-light text-[var(--color-star-white)] mt-4"
            style={{ letterSpacing: "-0.01em" }}
          >
            Arte, luz y espacio.
          </h1>
        </div>

        {/* Post grid */}
        {posts.length === 0 ? (
          <p
            className="text-[var(--color-lunar-silver)] text-sm"
            style={{ fontFamily: "var(--font-mono)", opacity: 0.5 }}
          >
            No hay artículos disponibles.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group block"
              >
                <article
                  className="h-full flex flex-col rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-graphite-matter)] p-7"
                  style={{
                    transition:
                      "border-color var(--duration-fast) var(--ease-out-expo)",
                  }}
                >
                  {/* Category */}
                  <span
                    className="text-[10px] uppercase text-[var(--color-supernova-gold)] mb-4 block"
                    style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.2em" }}
                  >
                    {post.category}
                  </span>

                  {/* Title */}
                  <h2
                    className="font-editorial text-xl font-light text-[var(--color-star-white)] leading-snug mb-3"
                    style={{
                      letterSpacing: "-0.01em",
                      transition: "color var(--duration-fast) var(--ease-out-expo)",
                    }}
                  >
                    {post.title}
                  </h2>

                  {/* Excerpt */}
                  <p
                    className="text-sm text-[var(--color-lunar-silver)] leading-relaxed flex-1 mb-6"
                    style={{ opacity: 0.8 }}
                  >
                    {post.excerpt}
                  </p>

                  {/* Date + readTime */}
                  <div
                    className="flex items-center justify-between text-[11px] text-[var(--color-lunar-silver)]"
                    style={{ fontFamily: "var(--font-mono)", opacity: 0.5 }}
                  >
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString("es-ES", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </time>
                    <span>{post.readTime} lectura</span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
