"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  MapPin,
  Search,
  X,
  Calendar,
  Compass,
} from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { AutoRefresh } from "@/components/AutoRefresh";

export interface ProjectDTO {
  _id: string;
  title: string;
  slug: string;
  category: string;
  location: string;
  architecturalStyle: string;
  completionYear: string;
  status: string;
  description: string;
  coverImage: string;
  galleryImages: string[];
}

export function ProjectsClient({
  initialProjects,
  categories,
}: {
  initialProjects: ProjectDTO[];
  categories: string[];
}) {
  const [projects, setProjects] = useState<ProjectDTO[]>(initialProjects);
  const [activeCategory, setActiveCategory] = useState("All Projects");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectDTO | null>(
    null
  );
  const [activeGalleryImage, setActiveGalleryImage] = useState<string>("");

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (activeCategory !== "All Projects") {
          params.set("category", activeCategory);
        }
        if (searchQuery.trim()) {
          params.set("search", searchQuery.trim());
        }
        const res = await fetch(`/api/projects?${params.toString()}`, {
          signal: controller.signal,
        });
        if (res.ok) {
          const data = await res.json();
          setProjects(data.projects || []);
        }
      } catch {
        // ignore abort
      } finally {
        setLoading(false);
      }
    }, 180);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [activeCategory, searchQuery]);

  function openModal(project: ProjectDTO) {
    setSelectedProject(project);
    setActiveGalleryImage(project.coverImage);
  }

  return (
    <main className="subpage" id="top">
      <AutoRefresh />
      <SiteHeader activePath="/projects" />
      <section className="sub-hero">
        <p className="eyebrow light">
          <span /> OUR PORTFOLIO · WAYANAD &amp; KERALA
        </p>
        <h1>Spaces crafted with heritage and engineering precision.</h1>
        <p>
          Explore our traditional Kerala homes, Nalukettu &amp; Tharavadu
          residences, contemporary architecture, commercial buildings, and
          ongoing projects.
        </p>
      </section>

      <section className="sub-content wide-container">
        <div className="portfolio-controls">
          <div
            className="filter-bar"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={
                  activeCategory === cat ? "filter-pill active" : "filter-pill"
                }
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="search-box">
            <Search size={16} />
            <input
              type="search"
              placeholder="Search projects by name, style, or location…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search projects"
            />
          </div>
        </div>

        {loading && <p className="body-copy">Updating portfolio…</p>}

        {!loading && projects.length === 0 ? (
          <div className="empty-state">
            <p className="body-copy">
              No projects matched your current filter. Try another category or
              clear your search.
            </p>
          </div>
        ) : (
          <div className="projects-page-grid">
            {projects.map((project) => (
              <article
                className="project-page-card clickable"
                key={project._id}
                onClick={() => openModal(project)}
              >
                <div className="project-page-image">
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    loading="lazy"
                  />
                  <span className="project-badge">{project.category}</span>
                  <span className="project-status-badge">{project.status}</span>
                </div>
                <div className="project-page-body">
                  <h3>{project.title}</h3>
                  <p className="project-meta-line">
                    {project.location} · {project.architecturalStyle} ·{" "}
                    {project.completionYear}
                  </p>
                  <p className="body-copy">{project.description}</p>
                  <button
                    type="button"
                    className="text-link modal-trigger"
                    onClick={(e) => {
                      e.stopPropagation();
                      openModal(project);
                    }}
                  >
                    View project details &amp; gallery <ArrowUpRight size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="section-footer-cta left">
          <Link href="/contact" className="button button-gold">
            Plan your project with us <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>

      {/* Project Detail Modal Overlay (no separate public route) */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="modal-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Close project details"
              onClick={() => setSelectedProject(null)}
            >
              <X size={20} />
            </button>

            <div className="modal-gallery">
              <img
                src={activeGalleryImage || selectedProject.coverImage}
                alt={selectedProject.title}
                className="modal-main-image"
              />
              {selectedProject.galleryImages.length > 1 && (
                <div className="modal-thumbs">
                  {selectedProject.galleryImages.map((imgUrl, idx) => (
                    <button
                      type="button"
                      key={`${imgUrl}-${idx}`}
                      className={
                        activeGalleryImage === imgUrl
                          ? "modal-thumb active"
                          : "modal-thumb"
                      }
                      onClick={() => setActiveGalleryImage(imgUrl)}
                    >
                      <img src={imgUrl} alt={`${selectedProject.title} view ${idx + 1}`} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="modal-details">
              <span className="project-badge inline">
                {selectedProject.category}
              </span>
              <h2>{selectedProject.title}</h2>
              <div className="modal-specs">
                <span>
                  <MapPin size={14} /> {selectedProject.location}
                </span>
                <span>
                  <Compass size={14} /> {selectedProject.architecturalStyle}
                </span>
                <span>
                  <Calendar size={14} /> {selectedProject.completionYear} (
                  {selectedProject.status})
                </span>
              </div>
              <p className="body-copy">{selectedProject.description}</p>
              <Link
                href={`/contact?service=${encodeURIComponent(selectedProject.category)}`}
                className="button button-gold"
              >
                Enquire about a similar project <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      )}

      <SiteFooter />
    </main>
  );
}
