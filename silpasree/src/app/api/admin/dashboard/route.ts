import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/session";
import { ensureSeeded } from "@backend/lib/seed";
import { Enquiry } from "@backend/models/Enquiry";
import { Project } from "@backend/models/Project";
import { Service } from "@backend/models/Service";
import { Testimonial } from "@backend/models/Testimonial";

export async function GET() {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await ensureSeeded();

  const [
    totalProjects,
    publishedProjects,
    totalServices,
    newEnquiries,
    ongoingProjects,
    completedProjects,
    totalTestimonials,
    recentEnquiries,
  ] = await Promise.all([
    Project.countDocuments(),
    Project.countDocuments({ published: true }),
    Service.countDocuments(),
    Enquiry.countDocuments({ status: "New" }),
    Project.countDocuments({ status: "Ongoing" }),
    Project.countDocuments({ status: "Completed" }),
    Testimonial.countDocuments(),
    Enquiry.find().sort({ createdAt: -1 }).limit(5).lean(),
  ]);

  return NextResponse.json({
    stats: {
      totalProjects,
      publishedProjects,
      totalServices,
      newEnquiries,
      ongoingProjects,
      completedProjects,
      totalTestimonials,
    },
    recentEnquiries,
  });
}
