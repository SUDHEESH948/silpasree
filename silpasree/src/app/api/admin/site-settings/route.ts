import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/session";
import { ensureSeeded } from "@backend/lib/seed";
import { SiteSettings } from "@backend/models/SiteSettings";

export async function GET() {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await ensureSeeded();
  const settings = await SiteSettings.findOne({ key: "main" }).lean();
  return NextResponse.json({ settings });
}

export async function PUT(request: NextRequest) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await ensureSeeded();
    const body = await request.json();

    const update: Record<string, unknown> = {};
    for (const field of [
      "companyName",
      "tagline",
      "phone",
      "whatsappNumber",
      "email",
      "workingHours",
      "googleMapsEmbedUrl",
      "instagramUrl",
      "seoTitle",
      "seoDescription",
      "ogImage",
    ]) {
      if (body[field] !== undefined) update[field] = String(body[field]).trim();
    }
    if (body.establishedYear !== undefined) {
      update.establishedYear = Number(body.establishedYear);
    }
    if (Array.isArray(body.addressLines)) {
      update.addressLines = body.addressLines
        .map((line: unknown) => String(line).trim())
        .filter(Boolean);
    }

    const settings = await SiteSettings.findOneAndUpdate(
      { key: "main" },
      update,
      { new: true, upsert: true }
    );
    return NextResponse.json({ settings });
  } catch {
    return NextResponse.json(
      { error: "Failed to update site settings." },
      { status: 400 }
    );
  }
}
