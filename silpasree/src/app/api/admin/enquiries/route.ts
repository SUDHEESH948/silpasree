import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/session";
import { ensureSeeded } from "@backend/lib/seed";
import { ENQUIRY_STATUSES, Enquiry } from "@backend/models/Enquiry";

export async function GET(request: NextRequest) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await ensureSeeded();

  const status = request.nextUrl.searchParams.get("status");
  const search = request.nextUrl.searchParams.get("search")?.trim();

  const filter: Record<string, unknown> = {};
  if (status && status !== "All") filter.status = status;
  if (search) {
    const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    filter.$or = [
      { referenceId: regex },
      { fullName: regex },
      { phone: regex },
      { email: regex },
      { projectLocation: regex },
      { constructionType: regex },
    ];
  }

  const enquiries = await Enquiry.find(filter).sort({ createdAt: -1 }).lean();
  return NextResponse.json({ enquiries, statuses: ENQUIRY_STATUSES });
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
      return NextResponse.json({ error: "Enquiry ID is required." }, { status: 400 });
    }

    const update: Record<string, unknown> = {};
    if (body.status && ENQUIRY_STATUSES.includes(body.status)) {
      update.status = body.status;
    }
    if (body.internalNotes !== undefined) {
      update.internalNotes = String(body.internalNotes);
    }

    const enquiry = await Enquiry.findByIdAndUpdate(id, update, { new: true });
    if (!enquiry) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ enquiry });
  } catch {
    return NextResponse.json({ error: "Failed to update enquiry." }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  const session = await requireAdmin(["super_admin"]);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Enquiry ID is required." }, { status: 400 });
  }
  await ensureSeeded();
  await Enquiry.findByIdAndDelete(id);
  return NextResponse.json({ ok: true });
}
