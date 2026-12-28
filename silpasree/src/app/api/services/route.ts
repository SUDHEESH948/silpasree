import { NextRequest, NextResponse } from "next/server";
import { ensureSeeded } from "@backend/lib/seed";
import { Service } from "@backend/models/Service";

export async function GET(request: NextRequest) {
  await ensureSeeded();
  const featuredOnly = request.nextUrl.searchParams.get("featured") === "true";
  const filter: Record<string, unknown> = { published: true };
  if (featuredOnly) filter.featured = true;

  const services = await Service.find(filter)
    .sort({ displayOrder: 1, createdAt: 1 })
    .lean();

  return NextResponse.json({ services });
}
