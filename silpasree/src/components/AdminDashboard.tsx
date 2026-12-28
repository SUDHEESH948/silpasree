"use client";

import { FormEvent, useEffect, useState } from "react";
import {
  LayoutDashboard,
  Home,
  FileText,
  Wrench,
  Building2,
  MessageSquareQuote,
  Image as ImageIcon,
  Settings,
  LogOut,
  Upload,
  Pencil,
  Eye,
  EyeOff,
  Trash2,
  Menu,
  X,
} from "lucide-react";
import { PROJECT_CATEGORIES } from "@backend/lib/constants";
import { AdminImageField } from "@/components/AdminImageField";
import { AdminMultiImageField } from "@/components/AdminMultiImageField";

type TabKey =
  | "dashboard"
  | "home"
  | "about"
  | "services"
  | "projects"
  | "testimonials"
  | "gallery"
  | "settings";

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

export function AdminDashboard() {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabKey>("dashboard");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  // Dashboard state
  const [stats, setStats] = useState<Record<string, number>>({});
  const [recentEnquiries, setRecentEnquiries] = useState<any[]>([]);

  // Content state
  const [homeData, setHomeData] = useState<any>({});
  const [aboutData, setAboutData] = useState<any>({});

  // Collections
  const [services, setServices] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [assets, setAssets] = useState<any[]>([]);
  const [settings, setSettings] = useState<any>({});

  // Gallery filter & modal state
  const [galleryFilter, setGalleryFilter] = useState<"All" | "Images" | "Videos">("All");
  const [showGalleryForm, setShowGalleryForm] = useState(false);
  const [galleryTitle, setGalleryTitle] = useState("");
  const [galleryFile, setGalleryFile] = useState<File | null>(null);
  const [galleryPreviewUrl, setGalleryPreviewUrl] = useState("");
  const [galleryUploading, setGalleryUploading] = useState(false);

  // Forms
  const [showServiceForm, setShowServiceForm] = useState(false);
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [serviceForm, setServiceForm] = useState({
    title: "",
    number: "09",
    summary: "",
    description: "",
    featuresText: "",
    image: "",
    images: [] as string[],
    displayOrder: 9,
    featured: true,
    published: true,
  });

  const [showProjectForm, setShowProjectForm] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectForm, setProjectForm] = useState({
    title: "",
    category: "Traditional Kerala Homes",
    location: "Wayanad, Kerala",
    architecturalStyle: "Traditional Kerala",
    completionYear: "2026",
    status: "Completed",
    description: "",
    coverImage: "/image1.png",
    galleryImagesText: "/image1.png",
    featured: true,
    published: true,
    displayOrder: 7,
  });

  const [testimonialForm, setTestimonialForm] = useState({
    clientName: "",
    location: "Wayanad, Kerala",
    projectType: "Traditional Kerala Home",
    quote: "",
    rating: 5,
    published: true,
  });

  async function checkSession() {
    setCheckingAuth(true);
    try {
      const res = await fetch("/api/admin/auth/me");
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    } finally {
      setCheckingAuth(false);
    }
  }

  useEffect(() => {
    checkSession();
  }, []);

  async function loadTabData(tab: TabKey) {
    if (!user) return;
    if (tab === "dashboard") {
      const res = await fetch("/api/admin/dashboard");
      if (res.ok) {
        const data = await res.json();
        setStats(data.stats || {});
        setRecentEnquiries(data.recentEnquiries || []);
      }
    } else if (tab === "home" || tab === "about") {
      const res = await fetch(`/api/admin/content?section=${tab}`);
      if (res.ok) {
        const data = await res.json();
        if (tab === "home") setHomeData(data.content?.data || {});
        else setAboutData(data.content?.data || {});
      }
    } else if (tab === "services") {
      const res = await fetch("/api/admin/services");
      if (res.ok) setServices((await res.json()).services || []);
    } else if (tab === "projects") {
      const res = await fetch("/api/admin/projects");
      if (res.ok) setProjects((await res.json()).projects || []);
    } else if (tab === "testimonials") {
      const res = await fetch("/api/admin/testimonials");
      if (res.ok) setTestimonials((await res.json()).testimonials || []);
    } else if (tab === "gallery") {
      const res = await fetch("/api/admin/media/upload");
      if (res.ok) setAssets((await res.json()).assets || []);
    } else if (tab === "settings") {
      const res = await fetch("/api/admin/site-settings");
      if (res.ok) setSettings((await res.json()).settings || {});
    }
  }

  useEffect(() => {
    if (!user) return;
    loadTabData(activeTab);

    // Auto-refresh read/list views every 15s (skip while editing forms/modals)
    const isListTab =
      activeTab === "dashboard" ||
      activeTab === "services" ||
      activeTab === "projects" ||
      activeTab === "testimonials" ||
      activeTab === "gallery";
    if (!isListTab || showServiceForm || showProjectForm || showGalleryForm) {
      return;
    }

    const timer = setInterval(() => {
      if (document.visibilityState === "visible") {
        loadTabData(activeTab);
      }
    }, 15000);

    return () => clearInterval(timer);
  }, [user, activeTab, showServiceForm, showProjectForm, showGalleryForm]);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setLoginError(null);
    const res = await fetch("/api/admin/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: loginEmail, password: loginPassword }),
    });
    const data = await res.json();
    if (!res.ok) {
      setLoginError(data.error || "Login failed.");
      return;
    }
    setUser(data.user);
    setLoginPassword("");
  }

  async function handleLogout() {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    setUser(null);
  }

  async function uploadSingleImage(file: File, category = "general"): Promise<string | null> {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("title", file.name);
    fd.append("category", category);
    const res = await fetch("/api/admin/media/upload", {
      method: "POST",
      body: fd,
    });
    const data = await res.json();
    if (!res.ok) {
      setNotice(data.error || "Image upload failed.");
      return null;
    }
    setNotice(`Uploaded ${data.asset.url}`);
    return data.asset.url;
  }

  async function saveContent(sectionKey: "home" | "about", data: any) {
    const res = await fetch("/api/admin/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sectionKey, data, published: true }),
    });
    if (res.ok) setNotice(`${sectionKey.toUpperCase()} content published!`);
  }

  async function saveService(e: FormEvent) {
    e.preventDefault();
    const payload = {
      id: editingServiceId,
      title: serviceForm.title,
      number: serviceForm.number,
      summary: serviceForm.summary,
      description: serviceForm.description,
      features: serviceForm.featuresText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      image: serviceForm.images[0] || serviceForm.image,
      images: serviceForm.images,
      displayOrder: Number(serviceForm.displayOrder),
      featured: serviceForm.featured,
      published: serviceForm.published,
    };
    const res = await fetch("/api/admin/services", {
      method: editingServiceId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setNotice(editingServiceId ? "Service updated." : "Service created.");
      setEditingServiceId(null);
      setShowServiceForm(false);
      setServiceForm({
        title: "",
        number: "09",
        summary: "",
        description: "",
        featuresText: "",
        image: "",
        images: [],
        displayOrder: 9,
        featured: true,
        published: true,
      });
      loadTabData("services");
    }
  }

  async function saveProject(e: FormEvent) {
    e.preventDefault();
    const galleryImages = projectForm.galleryImagesText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const payload = {
      id: editingProjectId,
      title: projectForm.title,
      category: projectForm.category,
      location: projectForm.location,
      architecturalStyle: projectForm.architecturalStyle,
      completionYear: projectForm.completionYear,
      status: projectForm.status,
      description: projectForm.description,
      coverImage: projectForm.coverImage,
      galleryImages: galleryImages.length ? galleryImages : [projectForm.coverImage],
      featured: projectForm.featured,
      published: projectForm.published,
      displayOrder: Number(projectForm.displayOrder),
    };
    const res = await fetch("/api/admin/projects", {
      method: editingProjectId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setNotice(editingProjectId ? "Project updated." : "Project created.");
      setEditingProjectId(null);
      setShowProjectForm(false);
      setProjectForm({
        title: "",
        category: "Traditional Kerala Homes",
        location: "Wayanad, Kerala",
        architecturalStyle: "Traditional Kerala",
        completionYear: "2026",
        status: "Completed",
        description: "",
        coverImage: "/image1.png",
        galleryImagesText: "/image1.png",
        featured: true,
        published: true,
        displayOrder: 7,
      });
      loadTabData("projects");
    }
  }

  async function saveTestimonial(e: FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(testimonialForm),
    });
    if (res.ok) {
      setNotice("Testimonial added.");
      setTestimonialForm({
        clientName: "",
        location: "Wayanad, Kerala",
        projectType: "Traditional Kerala Home",
        quote: "",
        rating: 5,
        published: true,
      });
      loadTabData("testimonials");
    }
  }

  async function saveSettings(e: FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/site-settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    if (res.ok) setNotice("Site settings & SEO metadata saved.");
  }

  if (checkingAuth) {
    return (
      <div className="admin-login-shell">
        <div className="admin-login-card">
          <p className="body-copy">Checking admin session…</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="admin-login-shell">
        <form className="admin-login-card" onSubmit={handleLogin}>
          <img
            src="/logo.png"
            alt="Silpasree Logo"
            style={{ height: 52, width: "auto" }}
          />
          <h1>Admin Sign In</h1>
          <p className="body-copy">
            Private management portal for Silpasree Engineers and Constructions.
          </p>
          <div className="admin-field" style={{ marginBottom: 12 }}>
            <label>Email</label>
            <input
              type="email"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              placeholder="admin@silpasree.com"
              required
            />
          </div>
          <div className="admin-field" style={{ marginBottom: 16 }}>
            <label>Password</label>
            <input
              type="password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
          {loginError && <p className="form-feedback error">{loginError}</p>}
          <button
            type="submit"
            className="button button-gold"
            style={{ width: "100%", marginTop: 12 }}
          >
            Sign In to Dashboard
          </button>
        </form>
      </div>
    );
  }

  const sidebarItems: { key: TabKey; label: string; icon: any }[] = [
    { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { key: "home", label: "Homepage Content", icon: Home },
    { key: "about", label: "About Content", icon: FileText },
    { key: "services", label: "Services", icon: Wrench },
    { key: "projects", label: "Projects", icon: Building2 },
    { key: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
    { key: "gallery", label: "Gallery", icon: ImageIcon },
    { key: "settings", label: "Site Settings", icon: Settings },
  ];

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-top">
          <img
            src="/logo.png"
            alt="Silpasree"
            style={{ height: 44, width: "auto" }}
          />
          <button
            type="button"
            className="admin-menu-toggle"
            aria-label={mobileNavOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileNavOpen}
            onClick={() => setMobileNavOpen((prev) => !prev)}
          >
            {mobileNavOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <nav
          className={mobileNavOpen ? "admin-nav open" : "admin-nav"}
          aria-label="Admin navigation"
        >
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                type="button"
                className={activeTab === item.key ? "active" : undefined}
                onClick={() => {
                  setNotice(null);
                  setActiveTab(item.key);
                  setMobileNavOpen(false);
                }}
              >
                <Icon size={16} /> {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileNavOpen(false);
              handleLogout();
            }}
          >
            <LogOut size={16} /> Logout
          </button>
        </nav>
      </aside>

      <main className="admin-main">
        <div className="admin-header">
          <h1>
            {sidebarItems.find((i) => i.key === activeTab)?.label ?? "Admin"}
          </h1>
          <span className="body-copy">
            Signed in as <strong>{user.email}</strong> ({user.role})
          </span>
        </div>

        {notice && (
          <div className="form-feedback success" style={{ marginBottom: 18 }}>
            {notice}
          </div>
        )}

        {activeTab === "dashboard" && (
          <>
            <div className="admin-stats-grid">
              <div className="admin-stat-card">
                <span>Total Projects</span>
                <strong>{stats.totalProjects ?? 0}</strong>
              </div>
              <div className="admin-stat-card">
                <span>Published Projects</span>
                <strong>{stats.publishedProjects ?? 0}</strong>
              </div>
              <div className="admin-stat-card">
                <span>Total Services</span>
                <strong>{stats.totalServices ?? 0}</strong>
              </div>
              <div className="admin-stat-card">
                <span>New Enquiries</span>
                <strong>{stats.newEnquiries ?? 0}</strong>
              </div>
              <div className="admin-stat-card">
                <span>Ongoing Projects</span>
                <strong>{stats.ongoingProjects ?? 0}</strong>
              </div>
              <div className="admin-stat-card">
                <span>Completed Projects</span>
                <strong>{stats.completedProjects ?? 0}</strong>
              </div>
            </div>

            <div className="admin-panel">
              <h3>Recent Enquiries</h3>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Ref ID</th>
                    <th>Client</th>
                    <th>Phone</th>
                    <th>Type</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentEnquiries.map((e) => (
                    <tr key={e._id}>
                      <td>{e.referenceId}</td>
                      <td>{e.fullName}</td>
                      <td>{e.phone}</td>
                      <td>{e.constructionType || "—"}</td>
                      <td>{e.status}</td>
                    </tr>
                  ))}
                  {recentEnquiries.length === 0 && (
                    <tr>
                      <td colSpan={5}>No enquiries submitted yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === "home" && (
          <div className="admin-panel">
            <div className="admin-form-grid">
              <label className="admin-field full">
                Hero Eyebrow
                <input
                  value={homeData.heroEyebrow || ""}
                  onChange={(e) =>
                    setHomeData({ ...homeData, heroEyebrow: e.target.value })
                  }
                />
              </label>
              <AdminMultiImageField
                label="Hero Slideshow Images (auto-slides every 2 seconds when multiple)"
                values={
                  Array.isArray(homeData.heroImages) && homeData.heroImages.length
                    ? homeData.heroImages
                    : homeData.heroImage
                      ? [homeData.heroImage]
                      : []
                }
                folder="hero"
                onChange={(urls) =>
                  setHomeData({
                    ...homeData,
                    heroImages: urls,
                    heroImage: urls[0] || "",
                  })
                }
                onUploadFile={uploadSingleImage}
              />
              <label className="admin-field full">
                Hero Headline
                <input
                  value={homeData.heroHeadline || ""}
                  onChange={(e) =>
                    setHomeData({ ...homeData, heroHeadline: e.target.value })
                  }
                />
              </label>
              <label className="admin-field full">
                Hero Subcopy
                <textarea
                  rows={2}
                  value={homeData.heroSubcopy || ""}
                  onChange={(e) =>
                    setHomeData({ ...homeData, heroSubcopy: e.target.value })
                  }
                />
              </label>
              <label className="admin-field full">
                Introduction Paragraph 1
                <textarea
                  rows={3}
                  value={homeData.introParagraph1 || ""}
                  onChange={(e) =>
                    setHomeData({
                      ...homeData,
                      introParagraph1: e.target.value,
                    })
                  }
                />
              </label>
              <label className="admin-field full">
                Introduction Paragraph 2
                <textarea
                  rows={3}
                  value={homeData.introParagraph2 || ""}
                  onChange={(e) =>
                    setHomeData({
                      ...homeData,
                      introParagraph2: e.target.value,
                    })
                  }
                />
              </label>
            </div>
            <button
              type="button"
              className="button button-gold"
              onClick={() => saveContent("home", homeData)}
            >
              Publish Homepage Content
            </button>
          </div>
        )}

        {activeTab === "about" && (
          <div className="admin-panel">
            <div className="admin-form-grid">
              <label className="admin-field full">
                About Headline
                <input
                  value={aboutData.headline || ""}
                  onChange={(e) =>
                    setAboutData({ ...aboutData, headline: e.target.value })
                  }
                />
              </label>
              <label className="admin-field full">
                About Subheadline
                <input
                  value={aboutData.subheadline || ""}
                  onChange={(e) =>
                    setAboutData({ ...aboutData, subheadline: e.target.value })
                  }
                />
              </label>
              <label className="admin-field full">
                Company Story Paragraphs (one per line)
                <textarea
                  rows={6}
                  value={(aboutData.paragraphs || []).join("\n")}
                  onChange={(e) =>
                    setAboutData({
                      ...aboutData,
                      paragraphs: e.target.value.split("\n").filter(Boolean),
                    })
                  }
                />
              </label>
              <label className="admin-field full">
                Vision
                <textarea
                  rows={2}
                  value={aboutData.vision || ""}
                  onChange={(e) =>
                    setAboutData({ ...aboutData, vision: e.target.value })
                  }
                />
              </label>
              <label className="admin-field full">
                Mission
                <textarea
                  rows={2}
                  value={aboutData.mission || ""}
                  onChange={(e) =>
                    setAboutData({ ...aboutData, mission: e.target.value })
                  }
                />
              </label>
            </div>
            <button
              type="button"
              className="button button-gold"
              onClick={() => saveContent("about", aboutData)}
            >
              Publish About Content
            </button>
          </div>
        )}

        {activeTab === "services" && (
          <>
            <div className="admin-panel">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 14,
                  flexWrap: "wrap",
                  gap: 10,
                }}
              >
                <h3 style={{ margin: 0 }}>Services List</h3>
                <button
                  type="button"
                  className="btn-sm gold"
                  onClick={() => {
                    setEditingServiceId(null);
                    setServiceForm({
                      title: "",
                      number: String(services.length + 1).padStart(2, "0"),
                      summary: "",
                      description: "",
                      featuresText: "",
                      image: "",
                      images: [],
                      displayOrder: services.length + 1,
                      featured: true,
                      published: true,
                    });
                    setShowServiceForm(true);
                  }}
                >
                  + Add New Service
                </button>
              </div>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Order</th>
                    <th>Title</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((s) => (
                    <tr key={s._id}>
                      <td>{s.displayOrder}</td>
                      <td>{s.title}</td>
                      <td>{s.published ? "Published" : "Draft"}</td>
                      <td>
                        <div className="admin-actions">
                        <button
                          type="button"
                          className="btn-sm action-btn"
                          data-label="Edit"
                          aria-label="Edit"
                          title="Edit"
                          onClick={() => {
                            setEditingServiceId(s._id);
                            setServiceForm({
                              title: s.title,
                              number: s.number,
                              summary: s.summary,
                              description: s.description,
                              featuresText: (s.features || []).join("\n"),
                              image: s.image || "",
                              images:
                                Array.isArray(s.images) && s.images.length
                                  ? s.images
                                  : s.image
                                    ? [s.image]
                                    : [],
                              displayOrder: s.displayOrder,
                              featured: s.featured,
                              published: s.published,
                            });
                            setShowServiceForm(true);
                          }}
                        >
                          <Pencil size={14} />
                          <span className="action-label">Edit</span>
                        </button>
                        <button
                          type="button"
                          className="btn-sm gold action-btn"
                          data-label={s.published ? "Unpublish" : "Publish"}
                          aria-label={s.published ? "Unpublish" : "Publish"}
                          title={s.published ? "Unpublish" : "Publish"}
                          onClick={async () => {
                            await fetch("/api/admin/services", {
                              method: "PUT",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({
                                id: s._id,
                                published: !s.published,
                              }),
                            });
                            loadTabData("services");
                          }}
                        >
                          {s.published ? <EyeOff size={14} /> : <Eye size={14} />}
                          <span className="action-label">
                            {s.published ? "Unpublish" : "Publish"}
                          </span>
                        </button>
                        <button
                          type="button"
                          className="btn-sm danger action-btn"
                          data-label="Delete"
                          aria-label="Delete"
                          title="Delete"
                          onClick={async () => {
                            await fetch(`/api/admin/services?id=${s._id}`, {
                              method: "DELETE",
                            });
                            loadTabData("services");
                          }}
                        >
                          <Trash2 size={14} />
                          <span className="action-label">Delete</span>
                        </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {showServiceForm && (
              <div
                className="admin-modal-backdrop"
                role="dialog"
                aria-modal="true"
                onClick={() => {
                  setShowServiceForm(false);
                  setEditingServiceId(null);
                }}
              >
                <form
                  className="admin-modal-card"
                  onSubmit={saveService}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 14,
                    }}
                  >
                    <h3 style={{ margin: 0 }}>
                      {editingServiceId ? "Edit Service" : "Add New Service"}
                    </h3>
                    <button
                      type="button"
                      className="btn-sm"
                      onClick={() => {
                        setShowServiceForm(false);
                        setEditingServiceId(null);
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                  <div className="admin-form-grid">
                    <label className="admin-field">
                      Title
                      <input
                        value={serviceForm.title}
                        onChange={(e) =>
                          setServiceForm({ ...serviceForm, title: e.target.value })
                        }
                        required
                      />
                    </label>
                    <label className="admin-field">
                      Number &amp; Display Order
                      <input
                        type="number"
                        value={serviceForm.displayOrder}
                        onChange={(e) =>
                          setServiceForm({
                            ...serviceForm,
                            displayOrder: Number(e.target.value),
                            number: String(e.target.value).padStart(2, "0"),
                          })
                        }
                      />
                    </label>
                    <label className="admin-field full">
                      Summary
                      <input
                        value={serviceForm.summary}
                        onChange={(e) =>
                          setServiceForm({
                            ...serviceForm,
                            summary: e.target.value,
                          })
                        }
                      />
                    </label>
                    <label className="admin-field full">
                      Description
                      <textarea
                        rows={3}
                        value={serviceForm.description}
                        onChange={(e) =>
                          setServiceForm({
                            ...serviceForm,
                            description: e.target.value,
                          })
                        }
                      />
                    </label>
                    <label className="admin-field full">
                      Key Features (one per line)
                      <textarea
                        rows={3}
                        value={serviceForm.featuresText}
                        onChange={(e) =>
                          setServiceForm({
                            ...serviceForm,
                            featuresText: e.target.value,
                          })
                        }
                      />
                    </label>
                    <AdminMultiImageField
                      label="Service Images (supports multiple + preview)"
                      values={serviceForm.images}
                      folder="services"
                      onChange={(urls) =>
                        setServiceForm({
                          ...serviceForm,
                          images: urls,
                          image: urls[0] || "",
                        })
                      }
                      onUploadFile={uploadSingleImage}
                    />
                  </div>
                  <div className="admin-actions">
                    <button type="submit" className="button button-gold">
                      {editingServiceId ? "Update Service" : "Add Service"}
                    </button>
                    <button
                      type="button"
                      className="button button-dark-outline"
                      onClick={() => {
                        setShowServiceForm(false);
                        setEditingServiceId(null);
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}
          </>
        )}

        {activeTab === "projects" && (
          <>
            <div className="admin-panel">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 14,
                  flexWrap: "wrap",
                  gap: 10,
                }}
              >
                <h3 style={{ margin: 0 }}>Projects List</h3>
                <button
                  type="button"
                  className="btn-sm gold"
                  onClick={() => {
                    setEditingProjectId(null);
                    setProjectForm({
                      title: "",
                      category: "Traditional Kerala Homes",
                      location: "Wayanad, Kerala",
                      architecturalStyle: "Traditional Kerala",
                      completionYear: "2026",
                      status: "Completed",
                      description: "",
                      coverImage: "/image1.png",
                      galleryImagesText: "/image1.png",
                      featured: true,
                      published: true,
                      displayOrder: projects.length + 1,
                    });
                    setShowProjectForm(true);
                  }}
                >
                  + Add New Project
                </button>
              </div>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Visibility</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((p) => (
                    <tr key={p._id}>
                      <td>{p.title}</td>
                      <td>{p.category}</td>
                      <td>{p.status}</td>
                      <td>{p.published ? "Published" : "Draft"}</td>
                      <td>
                        <div className="admin-actions">
                        <button
                          type="button"
                          className="btn-sm action-btn"
                          data-label="Edit"
                          aria-label="Edit"
                          title="Edit"
                          onClick={() => {
                            setEditingProjectId(p._id);
                            setProjectForm({
                              title: p.title,
                              category: p.category,
                              location: p.location,
                              architecturalStyle: p.architecturalStyle,
                              completionYear: p.completionYear,
                              status: p.status,
                              description: p.description,
                              coverImage: p.coverImage,
                              galleryImagesText: (p.galleryImages || []).join(
                                "\n"
                              ),
                              featured: p.featured,
                              published: p.published,
                              displayOrder: p.displayOrder,
                            });
                            setShowProjectForm(true);
                          }}
                        >
                          <Pencil size={14} />
                          <span className="action-label">Edit</span>
                        </button>
                        <button
                          type="button"
                          className="btn-sm gold action-btn"
                          data-label={p.published ? "Unpublish" : "Publish"}
                          aria-label={p.published ? "Unpublish" : "Publish"}
                          title={p.published ? "Unpublish" : "Publish"}
                          onClick={async () => {
                            await fetch("/api/admin/projects", {
                              method: "PUT",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({
                                id: p._id,
                                published: !p.published,
                              }),
                            });
                            loadTabData("projects");
                          }}
                        >
                          {p.published ? <EyeOff size={14} /> : <Eye size={14} />}
                          <span className="action-label">
                            {p.published ? "Unpublish" : "Publish"}
                          </span>
                        </button>
                        <button
                          type="button"
                          className="btn-sm danger action-btn"
                          data-label="Delete"
                          aria-label="Delete"
                          title="Delete"
                          onClick={async () => {
                            await fetch(`/api/admin/projects?id=${p._id}`, {
                              method: "DELETE",
                            });
                            loadTabData("projects");
                          }}
                        >
                          <Trash2 size={14} />
                          <span className="action-label">Delete</span>
                        </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {showProjectForm && (
              <div
                className="admin-modal-backdrop"
                role="dialog"
                aria-modal="true"
                onClick={() => {
                  setShowProjectForm(false);
                  setEditingProjectId(null);
                }}
              >
                <form
                  className="admin-modal-card"
                  onSubmit={saveProject}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 14,
                    }}
                  >
                    <h3 style={{ margin: 0 }}>
                      {editingProjectId ? "Edit Project" : "Add New Project"}
                    </h3>
                    <button
                      type="button"
                      className="btn-sm"
                      onClick={() => {
                        setShowProjectForm(false);
                        setEditingProjectId(null);
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                  <div className="admin-form-grid">
                    <label className="admin-field">
                      Project Name
                      <input
                        value={projectForm.title}
                        onChange={(e) =>
                          setProjectForm({ ...projectForm, title: e.target.value })
                        }
                        required
                      />
                    </label>
                    <label className="admin-field">
                      Category
                      <select
                        value={projectForm.category}
                        onChange={(e) =>
                          setProjectForm({
                            ...projectForm,
                            category: e.target.value,
                          })
                        }
                      >
                        {PROJECT_CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="admin-field">
                      Location
                      <input
                        value={projectForm.location}
                        onChange={(e) =>
                          setProjectForm({
                            ...projectForm,
                            location: e.target.value,
                          })
                        }
                      />
                    </label>
                    <label className="admin-field">
                      Architectural Style
                      <input
                        value={projectForm.architecturalStyle}
                        onChange={(e) =>
                          setProjectForm({
                            ...projectForm,
                            architecturalStyle: e.target.value,
                          })
                        }
                      />
                    </label>
                    <label className="admin-field">
                      Completion Year
                      <input
                        value={projectForm.completionYear}
                        onChange={(e) =>
                          setProjectForm({
                            ...projectForm,
                            completionYear: e.target.value,
                          })
                        }
                      />
                    </label>
                    <label className="admin-field">
                      Status
                      <select
                        value={projectForm.status}
                        onChange={(e) =>
                          setProjectForm({ ...projectForm, status: e.target.value })
                        }
                      >
                        <option value="Completed">Completed</option>
                        <option value="Ongoing">Ongoing</option>
                        <option value="Concept">Concept</option>
                      </select>
                    </label>
                    <label className="admin-field full">
                      Description
                      <textarea
                        rows={3}
                        value={projectForm.description}
                        onChange={(e) =>
                          setProjectForm({
                            ...projectForm,
                            description: e.target.value,
                          })
                        }
                      />
                    </label>
                    <div className="admin-field full">
                      <AdminImageField
                        label="Cover Image"
                        value={projectForm.coverImage}
                        folder="projects"
                        onChange={(url) =>
                          setProjectForm({ ...projectForm, coverImage: url })
                        }
                        onUploadFile={uploadSingleImage}
                      />
                    </div>
                    <label className="admin-field full">
                      Upload Additional Gallery Images
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={async (e) => {
                          const files = Array.from(e.target.files || []);
                          const urls: string[] = [];
                          for (const f of files) {
                            const url = await uploadSingleImage(f, "projects");
                            if (url) urls.push(url);
                          }
                          if (urls.length) {
                            setProjectForm((prev) => ({
                              ...prev,
                              coverImage: prev.coverImage || urls[0],
                              galleryImagesText: [
                                prev.galleryImagesText,
                                ...urls,
                              ]
                                .filter(Boolean)
                                .join("\n"),
                            }));
                          }
                        }}
                      />
                    </label>
                  </div>
                  <div className="admin-actions">
                    <button type="submit" className="button button-gold">
                      {editingProjectId ? "Update Project" : "Add Project"}
                    </button>
                    <button
                      type="button"
                      className="button button-dark-outline"
                      onClick={() => {
                        setShowProjectForm(false);
                        setEditingProjectId(null);
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}
          </>
        )}

        {activeTab === "testimonials" && (
          <>
            <form className="admin-panel" onSubmit={saveTestimonial}>
              <h3>Add Testimonial</h3>
              <div className="admin-form-grid">
                <label className="admin-field">
                  Client Name
                  <input
                    value={testimonialForm.clientName}
                    onChange={(e) =>
                      setTestimonialForm({
                        ...testimonialForm,
                        clientName: e.target.value,
                      })
                    }
                    required
                  />
                </label>
                <label className="admin-field">
                  Location
                  <input
                    value={testimonialForm.location}
                    onChange={(e) =>
                      setTestimonialForm({
                        ...testimonialForm,
                        location: e.target.value,
                      })
                    }
                  />
                </label>
                <label className="admin-field">
                  Project Type
                  <input
                    value={testimonialForm.projectType}
                    onChange={(e) =>
                      setTestimonialForm({
                        ...testimonialForm,
                        projectType: e.target.value,
                      })
                    }
                  />
                </label>
                <label className="admin-field">
                  Rating (1-5)
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={testimonialForm.rating}
                    onChange={(e) =>
                      setTestimonialForm({
                        ...testimonialForm,
                        rating: Number(e.target.value),
                      })
                    }
                  />
                </label>
                <label className="admin-field full">
                  Quote
                  <textarea
                    rows={3}
                    value={testimonialForm.quote}
                    onChange={(e) =>
                      setTestimonialForm({
                        ...testimonialForm,
                        quote: e.target.value,
                      })
                    }
                    required
                  />
                </label>
              </div>
              <button type="submit" className="button button-gold">
                Add Testimonial
              </button>
            </form>

            <div className="admin-panel">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Client</th>
                    <th>Quote</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {testimonials.map((t) => (
                    <tr key={t._id}>
                      <td>{t.clientName}</td>
                      <td>{t.quote}</td>
                      <td>{t.published ? "Published" : "Hidden"}</td>
                      <td>
                        <div className="admin-actions">
                        <button
                          type="button"
                          className="btn-sm gold action-btn"
                          data-label={t.published ? "Unpublish" : "Publish"}
                          aria-label={t.published ? "Unpublish" : "Publish"}
                          title={t.published ? "Unpublish" : "Publish"}
                          onClick={async () => {
                            await fetch("/api/admin/testimonials", {
                              method: "PUT",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({
                                id: t._id,
                                published: !t.published,
                              }),
                            });
                            loadTabData("testimonials");
                          }}
                        >
                          {t.published ? <EyeOff size={14} /> : <Eye size={14} />}
                          <span className="action-label">
                            {t.published ? "Unpublish" : "Publish"}
                          </span>
                        </button>
                        <button
                          type="button"
                          className="btn-sm danger action-btn"
                          data-label="Delete"
                          aria-label="Delete"
                          title="Delete"
                          onClick={async () => {
                            await fetch(`/api/admin/testimonials?id=${t._id}`, {
                              method: "DELETE",
                            });
                            loadTabData("testimonials");
                          }}
                        >
                          <Trash2 size={14} />
                          <span className="action-label">Delete</span>
                        </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === "gallery" && (
          <div className="admin-panel">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 12,
                marginBottom: 20,
              }}
            >
              <div className="filter-bar" style={{ marginBottom: 0 }}>
                {(["All", "Images", "Videos"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    className={
                      galleryFilter === tab ? "filter-pill active" : "filter-pill"
                    }
                    onClick={() => setGalleryFilter(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="admin-actions">
                <button
                  type="button"
                  className="btn-sm gold"
                  style={{ padding: "8px 14px", fontSize: 12 }}
                  onClick={() => {
                    setGalleryTitle("");
                    setGalleryFile(null);
                    setGalleryPreviewUrl("");
                    setShowGalleryForm(true);
                  }}
                >
                  + Add New
                </button>
              </div>
            </div>

            {showGalleryForm && (
              <div
                className="admin-modal-backdrop"
                role="dialog"
                aria-modal="true"
                onClick={() => setShowGalleryForm(false)}
              >
                <form
                  className="admin-modal-card"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (!galleryFile) {
                      setNotice("Please select an image or video file.");
                      return;
                    }
                    setGalleryUploading(true);
                    try {
                      const fd = new FormData();
                      fd.append("file", galleryFile);
                      fd.append("title", galleryTitle.trim() || galleryFile.name);
                      fd.append(
                        "category",
                        galleryFile.type.startsWith("video/") ? "videos" : "gallery"
                      );
                      const res = await fetch("/api/admin/media/upload", {
                        method: "POST",
                        body: fd,
                      });
                      const data = await res.json();
                      if (!res.ok) {
                        setNotice(data.error || "Upload failed.");
                        return;
                      }
                      setNotice("Added to gallery.");
                      setShowGalleryForm(false);
                      setGalleryTitle("");
                      setGalleryFile(null);
                      setGalleryPreviewUrl("");
                      loadTabData("gallery");
                    } finally {
                      setGalleryUploading(false);
                    }
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 14,
                    }}
                  >
                    <h3 style={{ margin: 0 }}>Add New Image / Video</h3>
                    <button
                      type="button"
                      className="btn-sm"
                      onClick={() => setShowGalleryForm(false)}
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="admin-form-grid">
                    <label className="admin-field full">
                      Title
                      <input
                        placeholder="Enter image or video title"
                        value={galleryTitle}
                        onChange={(e) => setGalleryTitle(e.target.value)}
                        required
                      />
                    </label>

                    <div className="admin-field full">
                      <label>Select Image or Video</label>
                      {galleryPreviewUrl && (
                        <div style={{ marginBottom: 8 }}>
                          {galleryFile?.type.startsWith("video/") ? (
                            <video
                              src={galleryPreviewUrl}
                              controls
                              playsInline
                              style={{
                                width: "100%",
                                height: 200,
                                objectFit: "cover",
                                background: "#101010",
                              }}
                            />
                          ) : (
                            <img
                              src={galleryPreviewUrl}
                              alt="Preview"
                              style={{
                                width: "100%",
                                height: 200,
                                objectFit: "cover",
                                border: "1px solid #ded6c5",
                              }}
                            />
                          )}
                        </div>
                      )}
                      <label
                        className="btn-sm gold"
                        style={{
                          cursor: "pointer",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 6,
                          alignSelf: "flex-start",
                        }}
                      >
                        <Upload size={14} />
                        {galleryFile ? "Change File" : "Choose Image / Video"}
                        <input
                          type="file"
                          accept="image/*,video/*"
                          style={{ display: "none" }}
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) {
                              setGalleryFile(f);
                              setGalleryPreviewUrl(URL.createObjectURL(f));
                              if (!galleryTitle.trim()) {
                                setGalleryTitle(f.name.replace(/\.[^.]+$/, ""));
                              }
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>

                  <div className="admin-actions">
                    <button
                      type="submit"
                      className="button button-gold"
                      disabled={galleryUploading}
                    >
                      {galleryUploading ? "Uploading…" : "Save to Gallery"}
                    </button>
                    <button
                      type="button"
                      className="button button-dark-outline"
                      onClick={() => setShowGalleryForm(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="sub-cards-grid three-col">
              {assets
                .filter((a) => {
                  const isVideo =
                    a.mediaType === "video" ||
                    /\.(mp4|webm|mov|ogg)(\?|$)/i.test(a.url);
                  if (galleryFilter === "Images") return !isVideo;
                  if (galleryFilter === "Videos") return isVideo;
                  return true;
                })
                .map((a) => {
                  const isVideo =
                    a.mediaType === "video" ||
                    /\.(mp4|webm|mov|ogg)(\?|$)/i.test(a.url);
                  return (
                    <div className="sub-card" key={a._id}>
                      {isVideo ? (
                        <video
                          src={a.url}
                          controls
                          playsInline
                          preload="metadata"
                          style={{ height: 170, width: "100%", objectFit: "cover", background: "#101010" }}
                        />
                      ) : (
                        <img
                          src={a.url}
                          alt={a.title}
                          style={{ height: 170, width: "100%", objectFit: "cover" }}
                        />
                      )}
                      <span className="sub-card-num">
                        {isVideo ? "Video" : "Image"}
                      </span>
                      <strong>{a.title}</strong>
                      <div className="admin-actions">
                        <button
                          type="button"
                          className="btn-sm danger action-btn"
                          data-label="Delete"
                          aria-label="Delete"
                          title="Delete"
                          onClick={async () => {
                            await fetch(`/api/admin/media/upload?id=${a._id}`, {
                              method: "DELETE",
                            });
                            loadTabData("gallery");
                          }}
                        >
                          <Trash2 size={14} />
                          <span className="action-label">Delete</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {activeTab === "settings" && (
          <form className="admin-panel" onSubmit={saveSettings}>
            <div className="admin-form-grid">
              <label className="admin-field">
                Company Name
                <input
                  value={settings.companyName || ""}
                  onChange={(e) =>
                    setSettings({ ...settings, companyName: e.target.value })
                  }
                />
              </label>
              <label className="admin-field">
                Tagline
                <input
                  value={settings.tagline || ""}
                  onChange={(e) =>
                    setSettings({ ...settings, tagline: e.target.value })
                  }
                />
              </label>
              <label className="admin-field">
                Phone
                <input
                  value={settings.phone || ""}
                  onChange={(e) =>
                    setSettings({ ...settings, phone: e.target.value })
                  }
                />
              </label>
              <label className="admin-field">
                WhatsApp Number (with country code)
                <input
                  value={settings.whatsappNumber || ""}
                  onChange={(e) =>
                    setSettings({ ...settings, whatsappNumber: e.target.value })
                  }
                />
              </label>
              <label className="admin-field">
                Email
                <input
                  value={settings.email || ""}
                  onChange={(e) =>
                    setSettings({ ...settings, email: e.target.value })
                  }
                />
              </label>
              <label className="admin-field">
                Working Hours
                <input
                  value={settings.workingHours || ""}
                  onChange={(e) =>
                    setSettings({ ...settings, workingHours: e.target.value })
                  }
                />
              </label>
              <label className="admin-field full">
                Address Lines (one per line)
                <textarea
                  rows={3}
                  value={(settings.addressLines || []).join("\n")}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      addressLines: e.target.value.split("\n"),
                    })
                  }
                />
              </label>
              <label className="admin-field full">
                SEO Title
                <input
                  value={settings.seoTitle || ""}
                  onChange={(e) =>
                    setSettings({ ...settings, seoTitle: e.target.value })
                  }
                />
              </label>
              <label className="admin-field full">
                SEO Description
                <textarea
                  rows={2}
                  value={settings.seoDescription || ""}
                  onChange={(e) =>
                    setSettings({ ...settings, seoDescription: e.target.value })
                  }
                />
              </label>
            </div>
            <button type="submit" className="button button-gold">
              Save Site Settings &amp; SEO
            </button>
          </form>
        )}
      </main>
    </div>
  );
}
