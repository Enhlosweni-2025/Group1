import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

// POST /api/contact -> saves a contact form message.
// There is no public GET for this route, since these messages are
// private, unlike testimonials or blog posts which are meant to be
// shown publicly. Read new messages directly in Atlas's web interface,
// inside the eco-blithe database, in the "messages" collection.
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const message = String(body.message ?? "").trim();

    // Honeypot spam check: a hidden field real visitors never fill in,
    // but automated spam bots often do. If it has anything in it,
    // pretend the message was sent without actually saving it.
    const honeypot = String(body.website ?? "").trim();
    if (honeypot) {
      return NextResponse.json({ success: true }, { status: 201 });
    }

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are all required." },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (message.length > 2000) {
      return NextResponse.json(
        { error: "Message is too long (max 2000 characters)." },
        { status: 400 }
      );
    }

    const db = await getDb();
    await db.collection("messages").insertOne({
      name,
      email,
      message,
      read: false,
      createdAt: new Date(),
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("Failed to save contact message", error);
    return NextResponse.json(
      { error: "Could not send this message right now." },
      { status: 500 }
    );
  }
}
