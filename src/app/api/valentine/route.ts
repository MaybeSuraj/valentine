import { NextRequest, NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { connectDB } from "@/lib/mongodb";
import Valentine from "@/models/Valentine";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();
    const { senderName, recipientName, message, images } = body;

    if (!senderName || !recipientName || !message) {
      return NextResponse.json(
        { error: "senderName, recipientName, and message are required" },
        { status: 400 }
      );
    }

    if (senderName.length > 50 || recipientName.length > 50) {
      return NextResponse.json(
        { error: "Names must be 50 characters or less" },
        { status: 400 }
      );
    }

    if (message.length > 500) {
      return NextResponse.json(
        { error: "Message must be 500 characters or less" },
        { status: 400 }
      );
    }

    if (images && images.length > 4) {
      return NextResponse.json(
        { error: "Maximum 4 images allowed" },
        { status: 400 }
      );
    }

    const shortId = nanoid(10);

    const valentine = await Valentine.create({
      shortId,
      senderName: senderName.trim(),
      recipientName: recipientName.trim(),
      message: message.trim(),
      images: images || [],
    });

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || req.nextUrl.origin;

    return NextResponse.json({
      success: true,
      shortId: valentine.shortId,
      url: `${baseUrl}/v/${valentine.shortId}`,
    });
  } catch (error) {
    console.error("Valentine creation error:", error);
    return NextResponse.json(
      { error: "Failed to create valentine" },
      { status: 500 }
    );
  }
}
