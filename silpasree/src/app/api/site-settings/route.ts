import { NextResponse } from "next/server";
import { ensureSeeded } from "@backend/lib/seed";
import { SiteSettings } from "@backend/models/SiteSettings";

export async function GET() {
  await ensureSeeded();
  const settings = await SiteSettings.findOne({ key: "main" }).lean();
  return NextResponse.json({ settings });
}
