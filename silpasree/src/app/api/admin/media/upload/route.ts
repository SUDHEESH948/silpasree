import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/session";
import { uploadMediaFile } from "@backend/lib/cloudinary";
import { ensureSeeded } from "@backend/lib/seed";
import { MediaAsset } from "@backend/models/MediaAsset";

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);
const ALLOWED_VIDEO_TYPES = new Set([
  "video/mp4",
  "video/webm",
  "video/quicktime",
  "video/ogg",
]);
const MAX_IMAGE_BYTES = 8 * 1024 * 1024; // 8 MB
const MAX_VIDEO_BYTES = 50 * 1024 * 1024; // 50 MB

export async function GET() {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await ensureSeeded();
  const assets = await MediaAsset.find().sort({ createdAt: -1 }).lean();
  return NextResponse.json({ assets });
}

export async function POST(request: NextRequest) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await ensureSeeded();
    const contentType = request.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
      const body = await request.json();
      const url = String(body.url ?? "").trim();
      const title = String(body.title ?? "Pasted Media").trim();
      const category = String(body.category ?? "gallery").trim();
      const mediaType =
        body.mediaType === "video" || /\.(mp4|webm|mov|ogg)(\?|$)/i.test(url)
          ? "video"
          : "image";
      if (!url) {
        return NextResponse.json({ error: "Media URL is required." }, { status: 400 });
      }
      const asset = await MediaAsset.create({
        title,
        url,
        publicId: `url-${Date.now().toString(36)}`,
        mediaType,
        provider: "local",
        category,
        uploadedBy: session.userId,
      });
      return NextResponse.json({ asset }, { status: 201 });
    }

    const formData = await request.formData();
    const file = formData.get("file");
    const title = String(formData.get("title") ?? "").trim();
    const category = String(formData.get("category") ?? "gallery").trim();

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "File is required." }, { status: 400 });
    }

    const isImage = ALLOWED_IMAGE_TYPES.has(file.type);
    const isVideo = ALLOWED_VIDEO_TYPES.has(file.type);
    if (!isImage && !isVideo) {
      return NextResponse.json(
        { error: "Only JPG, PNG, WebP, AVIF images or MP4, WebM, MOV, OGG videos are allowed." },
        { status: 400 }
      );
    }
    const maxBytes = isVideo ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES;
    if (file.size > maxBytes) {
      return NextResponse.json(
        {
          error: isVideo
            ? "Video must be smaller than 50 MB."
            : "Image must be smaller than 8 MB.",
        },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const uploaded = await uploadMediaFile(buffer, file.name);

    const asset = await MediaAsset.create({
      title: title || file.name,
      url: uploaded.url,
      publicId: uploaded.publicId,
      mediaType: isVideo ? "video" : "image",
      provider: uploaded.provider,
      category,
      uploadedBy: session.userId,
    });

    return NextResponse.json({ asset }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Upload failed." }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  const session = await requireAdmin(["super_admin"]);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Asset ID is required." }, { status: 400 });
  }
  await ensureSeeded();
  await MediaAsset.findByIdAndDelete(id);
  return NextResponse.json({ ok: true });
}
