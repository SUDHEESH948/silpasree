import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/session";
import { ensureSeeded } from "@backend/lib/seed";
import { WebsiteContent } from "@backend/models/WebsiteContent";

export async function GET(request: NextRequest) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await ensureSeeded();

  const section = request.nextUrl.searchParams.get("section");
  if (section === "home" || section === "about") {
    const doc = await WebsiteContent.findOne({ sectionKey: section }).lean();
    return NextResponse.json({ content: doc });
  }

  const docs = await WebsiteContent.find().lean();
  return NextResponse.json({ contents: docs });
}

export async function PUT(request: NextRequest) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await ensureSeeded();
    const body = await request.json();
    const sectionKey = body.sectionKey;
    if (sectionKey !== "home" && sectionKey !== "about") {
      return NextResponse.json(
        { error: "sectionKey must be 'home' or 'about'." },
        { status: 400 }
      );
    }

    const updated = await WebsiteContent.findOneAndUpdate(
      { sectionKey },
      {
        data: body.data ?? {},
        published: body.published !== undefined ? Boolean(body.published) : true,
      },
      { new: true, upsert: true }
    );

    return NextResponse.json({ content: updated });
  } catch {
    return NextResponse.json({ error: "Failed to update content." }, { status: 400 });
  }
}
