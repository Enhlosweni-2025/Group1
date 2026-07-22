import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

// GET /api/testimonials -> only approved testimonials, newest first.
export async function GET() {
  try {
    const db = await getDb();
    const testimonials = await db
      .collection("testimonials")
      .find({ approved: true })
      .sort({ createdAt: -1 })
      .limit(50)
      .toArray();

    return NextResponse.json({ testimonials });
  } catch (error) {
    console.error("Failed to load testimonials", error);
    return NextResponse.json(
      { error: "Could not load testimonials right now." },
      { status: 500 }
    );
  }
}

// POST /api/testimonials -> stores a new testimonial as unapproved.
// A real admin view (or Gugulethu flipping `approved` in MongoDB Atlas's
// own web UI) is what publishes it, keeps this hackathon build honest
// about not shipping a full admin panel by Friday.
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const message = String(body.message ?? "").trim();
    const role = String(body.role ?? "").trim();

    if (!name || !message) {
      return NextResponse.json(
        { error: "Name and message are required." },
        { status: 400 }
      );
    }
    if (message.length > 600) {
      return NextResponse.json(
        { error: "Message is too long (max 600 characters)." },
        { status: 400 }
      );
    }

    const db = await getDb();
    await db.collection("testimonials").insertOne({
      name,
      role: role || null,
      message,
      approved: false,
      createdAt: new Date(),
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("Failed to save testimonial", error);
    return NextResponse.json(
      { error: "Could not submit testimonial right now." },
      { status: 500 }
    );
  }
}
