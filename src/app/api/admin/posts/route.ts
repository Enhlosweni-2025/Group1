import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = await getDb();
    const posts = await db
      .collection("posts")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();
    return NextResponse.json({ posts: JSON.parse(JSON.stringify(posts)) });
  } catch (error) {
    console.error("Admin: failed to load posts", error);
    return NextResponse.json({ error: "Could not load posts." }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing id." }, { status: 400 });
  }
  try {
    const body = await request.json();
    const db = await getDb();
    await db.collection("posts").updateOne(
      { _id: new ObjectId(id) },
      { $set: { published: Boolean(body.published) } }
    );
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin: failed to update post", error);
    return NextResponse.json({ error: "Could not update post." }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing id." }, { status: 400 });
  }
  try {
    const db = await getDb();
    await db.collection("posts").deleteOne({ _id: new ObjectId(id) });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin: failed to delete post", error);
    return NextResponse.json({ error: "Could not delete post." }, { status: 500 });
  }
}
