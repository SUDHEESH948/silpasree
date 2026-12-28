import { NextResponse } from "next/server";
import { ensureSeeded } from "@backend/lib/seed";
import { Testimonial } from "@backend/models/Testimonial";

export async function GET() {
  await ensureSeeded();
  const testimonials = await Testimonial.find({ published: true })
    .sort({ displayOrder: 1, createdAt: -1 })
    .lean();

  return NextResponse.json({ testimonials });
}
