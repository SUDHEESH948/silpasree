import type { Metadata } from "next";
import { ensureSeeded } from "@backend/lib/seed";
import { PROJECT_CATEGORIES, Project } from "@backend/models/Project";
import { ProjectsClient } from "@/components/ProjectsClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Silpasree's portfolio of traditional Kerala homes, Nalukettu homes, Tharavadu residences, contemporary houses, and commercial buildings in Wayanad.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  try {
    await ensureSeeded();
    const projects = await Project.find({ published: true })
      .sort({ displayOrder: 1, createdAt: -1 })
      .lean();

    return (
      <ProjectsClient
        initialProjects={JSON.parse(JSON.stringify(projects))}
        categories={["All Projects", ...PROJECT_CATEGORIES]}
      />
    );
  } catch {
    return (
      <ProjectsClient
        initialProjects={[]}
        categories={["All Projects", ...PROJECT_CATEGORIES]}
      />
    );
  }
}
