import type { Metadata } from "next";
import Link from "next/link";
import { getDb } from "@/lib/mongodb";

export const metadata: Metadata = {
  title: "Blog | Eco-Blithe",
};

export const dynamic = "force-dynamic";

type Post = {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  createdAt: string;
};

async function getPosts(): Promise<Post[]> {
  try {
    const db = await getDb();
    const posts = await db
      .collection("posts")
      .find({ published: true })
      .project({ title: 1, slug: 1, excerpt: 1, createdAt: 1 })
      .sort({ createdAt: -1 })
      .limit(50)
      .toArray();
    return JSON.parse(JSON.stringify(posts));
  } catch (error) {
    console.error("Failed to load blog posts", error);
    return [];
  }
}

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <section className="mx-auto max-w-4xl px-5 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-petal">
        Blog
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-ink">
        Stories and updates
      </h1>

      <div className="mt-10 space-y-6">
        {posts.length === 0 && (
          <p className="text-sm text-charcoal/50">
            No posts yet. Check back soon.
          </p>
        )}
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="block rounded-2xl border border-sage p-6 transition hover:border-petal"
          >
            <h2 className="font-display text-xl font-semibold text-ink">
              {post.title}
            </h2>
            <p className="mt-2 text-sm text-charcoal/70">{post.excerpt}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
