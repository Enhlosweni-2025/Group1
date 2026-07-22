import { notFound } from "next/navigation";
import { getDb } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

type Post = {
  title: string;
  content: string;
};

async function getPost(slug: string): Promise<Post | null> {
  try {
    const db = await getDb();
    const post = await db
      .collection("posts")
      .findOne({ slug, published: true });
    if (!post) return null;
    return JSON.parse(JSON.stringify(post));
  } catch (error) {
    console.error("Failed to load blog post", error);
    return null;
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = await getPost(params.slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-display text-4xl font-semibold text-ink">
        {post.title}
      </h1>
      <div className="prose prose-neutral mt-8 max-w-none whitespace-pre-wrap text-charcoal/80">
        {post.content}
      </div>
    </article>
  );
}
