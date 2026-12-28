import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/session";
import { ensureSeeded } from "@backend/lib/seed";
import { Testimonial } from "@backend/models/Testimonial";

export async function GET() {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await ensureSeeded();
  const testimonials = await Testimonial.find()
    .sort({ displayOrder: 1, createdAt: -1 })
    .lean();
  return NextResponse.json({ testimonials });
}

export async function POST(request: NextRequest) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await ensureSeeded();
    const body = await request.json();
    const clientName = String(body.clientName ?? "").trim();
    const quote = String(body.quote ?? "").trim();
    if (!clientName || !quote) {
      return NextResponse.json(
        { error: "Client name and quote are required." },
        { status: 400 }
      );
    }

    const count = await Testimonial.countDocuments();
    const testimonial = await Testimonial.create({
      clientName,
      location: String(body.location ?? "Wayanad, Kerala").trim(),
      projectType: String(body.projectType ?? "Residential Home").trim(),
      quote,
      rating: Math.min(5, Math.max(1, Number(body.rating ?? 5))),
      published: Boolean(body.published ?? true),
      displayOrder: Number(body.displayOrder ?? count + 1),
    });

    return NextResponse.json({ testimonial }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create testimonial." }, { status: 400 });
  }
}

export async function PUT(request: NextRequest) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await ensureSeeded();
    const body = await request.json();
    const id = String(body.id ?? body._id ?? "").trim();
    if (!id) {
      return NextResponse.json({ error: "Testimonial ID is required." }, { status: 400 });
    }

    const update: Record<string, unknown> = {};
    for (const field of ["clientName", "location", "projectType", "quote"]) {
      if (body[field] !== undefined) update[field] = String(body[field]).trim();
    }
    if (body.rating !== undefined) {
      update.rating = Math.min(5, Math.max(1, Number(body.rating)));
    }
    if (body.published !== undefined) update.published = Boolean(body.published);
    if (body.displayOrder !== undefined) update.displayOrder = Number(body.displayOrder);

    const testimonial = await Testimonial.findByIdAndUpdate(id, update, {
      new: true,
    });
    if (!testimonial) {
      return NextResponse.json({ error: "Testimonial not found." }, { status: 404 });
    }
    return NextResponse.json({ testimonial });
  } catch {
    return NextResponse.json({ error: "Failed to update testimonial." }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  const session = await requireAdmin(["super_admin"]);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Testimonial ID is required." }, { status: 400 });
  }
  await ensureSeeded();
  await Testimonial.findByIdAndDelete(id);
  return NextResponse.json({ ok: true });
}
