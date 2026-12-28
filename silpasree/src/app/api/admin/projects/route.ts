import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/session";
import { ensureSeeded } from "@backend/lib/seed";
import { Project } from "@backend/models/Project";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function GET() {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await ensureSeeded();
  const projects = await Project.find().sort({ displayOrder: 1, createdAt: -1 }).lean();
  return NextResponse.json({ projects });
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
      return NextResponse.json({ error: "Project title is required." }, { status: 400 });
    }

    const baseSlug = slugify(body.slug || title);
    const existing = await Project.findOne({ slug: baseSlug });
    const slug = existing ? `${baseSlug}-${Date.now().toString(36)}` : baseSlug;
    const count = await Project.countDocuments();

    const coverImage = String(body.coverImage ?? "/image1.png").trim() || "/image1.png";
    const galleryImages = Array.isArray(body.galleryImages)
      ? body.galleryImages.map((g: unknown) => String(g).trim()).filter(Boolean)
      : [coverImage];

    const project = await Project.create({
      title,
      slug,
      category: body.category || "Traditional Kerala Homes",
      location: String(body.location ?? "Wayanad, Kerala").trim(),
      architecturalStyle: String(body.architecturalStyle ?? "Traditional Kerala").trim(),
      completionYear: String(body.completionYear ?? "2026").trim(),
      status: body.status || "Completed",
      description: String(body.description ?? "").trim() || title,
      coverImage,
      galleryImages: galleryImages.length ? galleryImages : [coverImage],
      featured: Boolean(body.featured ?? false),
      published: Boolean(body.published ?? true),
      displayOrder: Number(body.displayOrder ?? count + 1),
    });

    return NextResponse.json({ project }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create project." }, { status: 400 });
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
      return NextResponse.json({ error: "Project ID is required." }, { status: 400 });
    }

    const update: Record<string, unknown> = {};
    for (const field of [
      "title",
      "category",
      "location",
      "architecturalStyle",
      "completionYear",
      "status",
      "description",
      "coverImage",
    ]) {
      if (body[field] !== undefined) update[field] = String(body[field]).trim();
    }
    if (body.galleryImages !== undefined) {
      update.galleryImages = Array.isArray(body.galleryImages)
        ? body.galleryImages.map((g: unknown) => String(g).trim()).filter(Boolean)
        : [];
    }
    if (body.featured !== undefined) update.featured = Boolean(body.featured);
    if (body.published !== undefined) update.published = Boolean(body.published);
    if (body.displayOrder !== undefined) update.displayOrder = Number(body.displayOrder);

    const project = await Project.findByIdAndUpdate(id, update, { new: true });
    if (!project) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }
    return NextResponse.json({ project });
  } catch {
    return NextResponse.json({ error: "Failed to update project." }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  const session = await requireAdmin(["super_admin"]);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Project ID is required." }, { status: 400 });
  }

  await ensureSeeded();
  await Project.findByIdAndDelete(id);
  return NextResponse.json({ ok: true });
}
