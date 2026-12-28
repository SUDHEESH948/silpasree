import { NextResponse } from "next/server";
import { ensureSeeded } from "@backend/lib/seed";
import { MediaAsset } from "@backend/models/MediaAsset";

export async function GET() {
  await ensureSeeded();
  const assets = await MediaAsset.find().sort({ createdAt: -1 }).lean();
  return NextResponse.json({ assets });
}
