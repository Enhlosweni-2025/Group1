import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = await getDb();
    const testimonials = await db
      .collection("testimonials")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();
    return NextResponse.json({ testimonials: JSON.parse(JSON.stringify(testimonials)) });
  } catch (error) {
    console.error("Admin: failed to load testimonials", error);
    return NextResponse.json({ error: "Could not load testimonials." }, { status: 500 });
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
    await db.collection("testimonials").updateOne(
      { _id: new ObjectId(id) },
      { $set: { approved: Boolean(body.approved) } }
    );
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin: failed to update testimonial", error);
    return NextResponse.json({ error: "Could not update testimonial." }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing id." }, { status: 400 });
  }
  try {
    const db = await getDb();
    await db.collection("testimonials").deleteOne({ _id: new ObjectId(id) });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin: failed to delete testimonial", error);
    return NextResponse.json({ error: "Could not delete testimonial." }, { status: 500 });
  }
}
