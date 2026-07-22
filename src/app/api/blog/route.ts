import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

// GET /api/blog -> published posts, newest first
// GET /api/blog?slug=my-post -> a single published post
export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug");

  try {
    const db = await getDb();

    if (slug) {
      const post = await db
        .collection("posts")
        .findOne({ slug, published: true });

      if (!post) {
        return NextResponse.json({ error: "Not found" }, { status: 404 });
      }
      return NextResponse.json({ post });
    }

    const posts = await db
      .collection("posts")
      .find({ published: true })
      .project({ title: 1, slug: 1, excerpt: 1, createdAt: 1 })
      .sort({ createdAt: -1 })
      .limit(50)
      .toArray();

    return NextResponse.json({ posts });
  } catch (error) {
    console.error("Failed to load blog posts", error);
    return NextResponse.json(
      { error: "Could not load blog posts right now." },
      { status: 500 }
    );
  }
}

// POST /api/blog -> saves a new post as an unpublished draft. Publish it
// from the admin dashboard at /admin once you are happy with it.
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const title = String(body.title ?? "").trim();
    const content = String(body.content ?? "").trim();
    const excerpt = String(body.excerpt ?? "").trim();

    if (!title || !content) {
      return NextResponse.json(
        { error: "Title and content are required." },
        { status: 400 }
      );
    }

    const slug = title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const db = await getDb();
    await db.collection("posts").insertOne({
      title,
      slug,
      excerpt: excerpt || content.slice(0, 140),
      content,
      published: false,
      createdAt: new Date(),
    });

    return NextResponse.json({ success: true, slug }, { status: 201 });
  } catch (error) {
    console.error("Failed to save blog post", error);
    return NextResponse.json(
      { error: "Could not save this post right now." },
      { status: 500 }
    );
  }
}
