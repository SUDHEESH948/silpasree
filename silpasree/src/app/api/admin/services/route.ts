import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/session";
import { ensureSeeded } from "@backend/lib/seed";
import { Service } from "@backend/models/Service";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function resequenceServices() {
  const all = await Service.find().sort({ displayOrder: 1, createdAt: 1 });
  const ops = [];
  for (let i = 0; i < all.length; i += 1) {
    const expectedOrder = i + 1;
    const expectedNumber = String(expectedOrder).padStart(2, "0");
    if (
      all[i].displayOrder !== expectedOrder ||
      all[i].number !== expectedNumber
    ) {
      ops.push(
        Service.findByIdAndUpdate(all[i]._id, {
          displayOrder: expectedOrder,
          number: expectedNumber,
        })
      );
    }
  }
  if (ops.length) await Promise.all(ops);
}

export async function GET() {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await ensureSeeded();
  await resequenceServices();
  const services = await Service.find().sort({ displayOrder: 1, createdAt: 1 }).lean();
  return NextResponse.json({ services });
}

export async function POST(request: NextRequest) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await ensureSeeded();
    const body = await request.json();
    const title = String(body.title ?? "").trim();
    if (!title) {
      return NextResponse.json({ error: "Title is required." }, { status: 400 });
    }

    const baseSlug = slugify(body.slug || title);
    const existing = await Service.findOne({ slug: baseSlug });
    const slug = existing ? `${baseSlug}-${Date.now().toString(36)}` : baseSlug;

    const images = Array.isArray(body.images)
      ? body.images.map((img: unknown) => String(img).trim()).filter(Boolean)
      : [];
    const primaryImage = images[0] || String(body.image ?? "").trim();

    const count = await Service.countDocuments();
    const service = await Service.create({
      title,
      slug,
      number: String(body.number ?? String(count + 1).padStart(2, "0")),
      summary: String(body.summary ?? title).trim(),
      description: String(body.description ?? "").trim() || title,
      features: Array.isArray(body.features)
        ? body.features.map((f: unknown) => String(f).trim()).filter(Boolean)
        : [],
      image: primaryImage,
      images,
      featured: Boolean(body.featured ?? true),
      published: Boolean(body.published ?? true),
      displayOrder: Number(body.displayOrder ?? count + 1),
    });

    return NextResponse.json({ service }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create service." }, { status: 400 });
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
      return NextResponse.json({ error: "Service ID is required." }, { status: 400 });
    }

    const update: Record<string, unknown> = {};
    if (body.title !== undefined) update.title = String(body.title).trim();
    if (body.number !== undefined) update.number = String(body.number).trim();
    if (body.summary !== undefined) update.summary = String(body.summary).trim();
    if (body.description !== undefined) update.description = String(body.description).trim();
    if (body.features !== undefined) {
      update.features = Array.isArray(body.features)
        ? body.features.map((f: unknown) => String(f).trim()).filter(Boolean)
        : [];
    }
    if (body.images !== undefined) {
      const imgs = Array.isArray(body.images)
        ? body.images.map((img: unknown) => String(img).trim()).filter(Boolean)
        : [];
      update.images = imgs;
      update.image = imgs[0] || String(body.image ?? "").trim();
    } else if (body.image !== undefined) {
      update.image = String(body.image).trim();
    }
    if (body.featured !== undefined) update.featured = Boolean(body.featured);
    if (body.published !== undefined) update.published = Boolean(body.published);
    if (body.displayOrder !== undefined) update.displayOrder = Number(body.displayOrder);

    const service = await Service.findByIdAndUpdate(id, update, { new: true });
    if (!service) {
      return NextResponse.json({ error: "Service not found." }, { status: 404 });
    }
    return NextResponse.json({ service });
  } catch {
    return NextResponse.json({ error: "Failed to update service." }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  const session = await requireAdmin(["super_admin"]);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Service ID is required." }, { status: 400 });
  }

  await ensureSeeded();
  await Service.findByIdAndDelete(id);
  await resequenceServices();
  return NextResponse.json({ ok: true });
}
