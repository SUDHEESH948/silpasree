import { NextRequest, NextResponse } from "next/server";
import { ensureSeeded } from "@backend/lib/seed";
import { PROJECT_CATEGORIES, Project } from "@backend/models/Project";

export async function GET(request: NextRequest) {
  await ensureSeeded();
  const category = request.nextUrl.searchParams.get("category");
  const search = request.nextUrl.searchParams.get("search")?.trim();
  const featuredOnly = request.nextUrl.searchParams.get("featured") === "true";

  const filter: Record<string, unknown> = { published: true };
  if (featuredOnly) filter.featured = true;
  if (category && category !== "All Projects") {
    filter.category = category;
  }
  if (search) {
    const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    filter.$or = [
      { title: regex },
      { location: regex },
      { architecturalStyle: regex },
      { description: regex },
    ];
  }

  const projects = await Project.find(filter)
    .sort({ displayOrder: 1, createdAt: -1 })
    .lean();

  return NextResponse.json({
    projects,
    categories: ["All Projects", ...PROJECT_CATEGORIES],
  });
}
