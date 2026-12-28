import { NextRequest, NextResponse } from "next/server";
import { ensureSeeded } from "@backend/lib/seed";
import { WebsiteContent } from "@backend/models/WebsiteContent";

export async function GET(request: NextRequest) {
  await ensureSeeded();
  const section = request.nextUrl.searchParams.get("section");

  if (section === "home" || section === "about") {
    const doc = await WebsiteContent.findOne({
      sectionKey: section,
      published: true,
    }).lean();
    return NextResponse.json({ content: doc?.data ?? null });
  }

  const docs = await WebsiteContent.find({ published: true }).lean();
  const result: Record<string, unknown> = {};
  for (const doc of docs) {
    result[doc.sectionKey] = doc.data;
  }
  return NextResponse.json({ content: result });
}
