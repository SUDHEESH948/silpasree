import bcrypt from "bcryptjs";
import { connectDB } from "./mongodb";
import { AdminUser } from "../models/AdminUser";
import { Service } from "../models/Service";
import { Project } from "../models/Project";
import { Testimonial } from "../models/Testimonial";
import { WebsiteContent } from "../models/WebsiteContent";
import { SiteSettings } from "../models/SiteSettings";
import { MediaAsset } from "../models/MediaAsset";

let seedPromise: Promise<void> | null = null;

async function runSeed() {
  await connectDB();

  // Fast-path: if already seeded in MongoDB, skip all remaining seed queries
  const [hasSettings, hasAdmin] = await Promise.all([
    SiteSettings.exists({ key: "main" }),
    AdminUser.exists({}),
  ]);
  if (hasSettings && hasAdmin) {
    return;
  }

  const adminEmail = (
    process.env.DEFAULT_ADMIN_EMAIL || "admin@silpasree.com"
  ).toLowerCase();
  const adminPassword = process.env.DEFAULT_ADMIN_PASSWORD || "Silpasree@1985";

  const existingAdmin = await AdminUser.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 10);
    await AdminUser.create({
      name: "Silpasree Administrator",
      email: adminEmail,
      passwordHash,
      role: "super_admin",
      isActive: true,
    });
  }

  const serviceCount = await Service.countDocuments();
  if (serviceCount === 0) {
    await Service.insertMany([
      {
        title: "Residential Building Construction",
        slug: "residential-building-construction",
        number: "01",
        summary: "Thoughtfully planned homes, built around the way you live.",
        description:
          "Complete residential construction in Wayanad and across Kerala, tailored to your family’s lifestyle, plot terrain, and long-term comfort.",
        features: [
          "Custom architectural planning & site-responsive design",
          "Turnkey execution from foundation to finishing",
          "Transparent material specification & engineering supervision",
        ],
        image: "/images/intro-interior.jpg",
        featured: true,
        published: true,
        displayOrder: 1,
      },
      {
        title: "Traditional Kerala Home Construction",
        slug: "traditional-kerala-home-construction",
        number: "02",
        summary: "Architecture that honours local character, materials and craft.",
        description:
          "Authentic Kerala residences featuring sloped Mangalore clay-tiled roofs, carved timber verandahs, and natural ventilation built for monsoon resilience.",
        features: [
          "Climate-responsive pitched roofs & shaded sit-outs",
          "Laterite, lime plaster, and seasoned teakwood detailing",
          "Heritage aesthetics backed by modern structural safety",
        ],
        image: "/image1.png",
        featured: true,
        published: true,
        displayOrder: 2,
      },
      {
        title: "Nalukettu Homes",
        slug: "nalukettu-homes",
        number: "03",
        summary: "Courtyard living shaped by enduring Kerala architectural wisdom.",
        description:
          "Traditional four-winged courtyard homes designed around the central open-to-sky nadumuttam for natural light, cross-ventilation, and multi-generational living.",
        features: [
          "Central open-to-sky courtyard (Nadumuttam)",
          "Vastu-aligned spatial proportions & verandah circulation",
          "Carved wooden pillars and traditional courtyard drainage",
        ],
        image: "/image2.png",
        featured: true,
        published: true,
        displayOrder: 3,
      },
      {
        title: "Commercial Building Construction",
        slug: "commercial-building-construction",
        number: "04",
        summary: "Purposeful spaces with considered planning and structural integrity.",
        description:
          "Functional, welcoming commercial buildings engineered for durability, efficient space utilization, and lasting value.",
        features: [
          "Offices, retail, boutique hospitality & mixed-use buildings",
          "Code-compliant RCC structural engineering",
          "Disciplined schedule & resource management",
        ],
        image:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85",
        featured: true,
        published: true,
        displayOrder: 4,
      },
      {
        title: "Architectural Design and Planning",
        slug: "architectural-design-and-planning",
        number: "05",
        summary: "From first ideas to detailed plans, every detail has a place.",
        description:
          "Collaborative architectural planning by traditional and contemporary architects, turning ideas into clear floor plans, elevations, and working drawings.",
        features: [
          "Concept design, 3D elevation & spatial zoning",
          "Sanction drawings & detailed working blueprints",
          "Daylight, airflow, and terrain optimization",
        ],
        image:
          "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=85",
        featured: true,
        published: true,
        displayOrder: 5,
      },
      {
        title: "Structural Engineering",
        slug: "structural-engineering",
        number: "06",
        summary: "Careful engineering at the heart of every lasting structure.",
        description:
          "Rigorous structural analysis, soil-conscious foundation design, and reinforcement detailing by experienced structural engineers.",
        features: [
          "Wayanad terrain & soil-specific foundation engineering",
          "Load-bearing & RCC frame structural calculations",
          "On-site reinforcement and concrete quality checks",
        ],
        image:
          "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1000&q=85",
        featured: true,
        published: true,
        displayOrder: 6,
      },
      {
        title: "Traditional Woodwork",
        slug: "traditional-woodwork",
        number: "07",
        summary: "Handcrafted timber joinery, pillars, ceilings and charupadi.",
        description:
          "Bespoke traditional Kerala carpentry in seasoned teak and jackfruit wood—from coffered ceilings and carved pillars to classic doors and windows.",
        features: [
          "Coffered wooden ceilings & exposed roof trusses",
          "Carved pillars, charupadi seating & jali screens",
          "Traditional brass hardware and natural wood finishes",
        ],
        image: "/images/intro-interior.jpg",
        featured: false,
        published: true,
        displayOrder: 7,
      },
      {
        title: "Complete Construction Solutions",
        slug: "complete-construction-solutions",
        number: "08",
        summary: "Comprehensive solutions from planning to handover under one roof.",
        description:
          "A single accountable team guiding your project from initial concept and approvals through structural engineering, interiors, and final key handover.",
        features: [
          "Single-point accountability from design to completion",
          "Responsible budget & material management",
          "Regular progress updates & transparent communication",
        ],
        image: "/image1.png",
        featured: false,
        published: true,
        displayOrder: 8,
      },
    ]);
  }

  const projectCount = await Project.countDocuments();
  if (projectCount === 0) {
    await Project.insertMany([
      {
        title: "Heritage Nalukettu Courtyard Home",
        slug: "heritage-nalukettu-courtyard-home",
        category: "Nalukettu Homes",
        location: "Meenangadi, Wayanad",
        architecturalStyle: "Traditional Kerala Nalukettu",
        completionYear: "Portfolio Showcase",
        status: "Completed",
        description:
          "An authentic courtyard-centred Nalukettu residence built around a serene nadumuttam with carved teakwood pillars, terracotta flooring, and natural monsoon ventilation.",
        coverImage: "/image2.png",
        galleryImages: ["/image2.png", "/images/intro-interior.jpg", "/image1.png"],
        featured: true,
        published: true,
        displayOrder: 1,
      },
      {
        title: "Traditional Kerala Mangalore-Tiled Residence",
        slug: "traditional-kerala-mangalore-tiled-residence",
        category: "Traditional Kerala Homes",
        location: "Wayanad, Kerala",
        architecturalStyle: "Traditional Kerala Vernacular",
        completionYear: "Portfolio Showcase",
        status: "Completed",
        description:
          "A graceful sloped-roof Kerala home featuring a carved timber gable, stone-paved forecourt, and deep shaded verandahs designed for Wayanad’s highland climate.",
        coverImage: "/image1.png",
        galleryImages: ["/image1.png", "/images/intro-interior.jpg"],
        featured: true,
        published: true,
        displayOrder: 2,
      },
      {
        title: "Tharavadu Timber Living & Verandah",
        slug: "tharavadu-timber-living-verandah",
        category: "Tharavadu Homes",
        location: "Wayanad, Kerala",
        architecturalStyle: "Kerala Tharavadu Craft",
        completionYear: "Portfolio Showcase",
        status: "Completed",
        description:
          "Classic Tharavadu interior crafted with granite-based teak pillars, coffered wooden ceilings, built-in charupadi seating, and warm red-oxide floors.",
        coverImage: "/images/intro-interior.jpg",
        galleryImages: ["/images/intro-interior.jpg", "/image2.png"],
        featured: true,
        published: true,
        displayOrder: 3,
      },
      {
        title: "Contemporary Highland Residence",
        slug: "contemporary-highland-residence",
        category: "Contemporary Residences",
        location: "Kalpetta, Wayanad",
        architecturalStyle: "Contemporary Tropical Modern",
        completionYear: "Portfolio Showcase",
        status: "Completed",
        description:
          "Clean modern architectural geometry softened with warm timber louvers, generous daylighting, and structurally sound hillside engineering.",
        coverImage:
          "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1000&q=85",
        galleryImages: [
          "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1000&q=85",
        ],
        featured: true,
        published: true,
        displayOrder: 4,
      },
      {
        title: "Commercial Workspace & Retail Complex",
        slug: "commercial-workspace-retail-complex",
        category: "Commercial Buildings",
        location: "Sulthan Bathery, Wayanad",
        architecturalStyle: "Modern Commercial Engineering",
        completionYear: "Portfolio Showcase",
        status: "Completed",
        description:
          "Purpose-built commercial building engineered for structural longevity, clear circulation, and welcoming street presence.",
        coverImage:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85",
        galleryImages: [
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85",
        ],
        featured: false,
        published: true,
        displayOrder: 5,
      },
      {
        title: "Ongoing Courtyard Villa Project",
        slug: "ongoing-courtyard-villa-project",
        category: "Ongoing Projects",
        location: "Meenangadi, Wayanad",
        architecturalStyle: "Neo-Traditional Kerala",
        completionYear: "In Progress",
        status: "Ongoing",
        description:
          "Currently under active construction—combining traditional tiled roof aesthetics with modern RCC structural framing. Full project photographs will be updated upon completion.",
        coverImage: "/image1.png",
        galleryImages: ["/image1.png", "/image2.png"],
        featured: false,
        published: true,
        displayOrder: 6,
      },
    ]);
  }

  const testimonialCount = await Testimonial.countDocuments();
  if (testimonialCount === 0) {
    await Testimonial.insertMany([
      {
        clientName: "Rajeshwari & Menon Family (Sample Placeholder)",
        location: "Meenangadi, Wayanad",
        projectType: "Nalukettu Residence",
        quote:
          "Silpasree brought our dream of a traditional courtyard home to life with remarkable care, transparent communication, and solid engineering.",
        rating: 5,
        published: true,
        displayOrder: 1,
      },
      {
        clientName: "Dr. Krishnan Nair (Sample Placeholder)",
        location: "Kalpetta, Wayanad",
        projectType: "Traditional Kerala Home",
        quote:
          "From initial architectural drawings to the final timber detailing, having everything under one roof gave our family complete peace of mind.",
        rating: 5,
        published: true,
        displayOrder: 2,
      },
      {
        clientName: "Anand & Family (Sample Placeholder)",
        location: "Sulthan Bathery, Wayanad",
        projectType: "Contemporary Residence",
        quote:
          "Their respect for timelines, responsible resource management, and structural quality truly reflect four decades of experience.",
        rating: 5,
        published: true,
        displayOrder: 3,
      },
    ]);
  }

  const homeContent = await WebsiteContent.findOne({ sectionKey: "home" });
  if (!homeContent) {
    await WebsiteContent.create({
      sectionKey: "home",
      published: true,
      data: {
        heroEyebrow: "WAYANAD · KERALA · EST. 1985",
        heroHeadline: "Building Dreams. Preserving Traditions. Creating Legacies.",
        heroSubcopy:
          "Timeless homes and meaningful spaces in Wayanad, shaped by traditional Kerala architectural wisdom and modern engineering excellence.",
        heroImage: "/images/intro-interior.jpg",
        heroImages: [
          "/images/intro-interior.jpg",
          "/image1.png",
          "/image2.png",
        ],
        introEyebrow: "A LEGACY OF CRAFT",
        introTitle: "Four decades of building trust.",
        introParagraph1:
          "Established in 1985, Silpasree Engineers and Constructions is a trusted construction company based in Meenangadi, Wayanad, Kerala, with a rich legacy of delivering quality construction and architectural solutions.",
        introParagraph2:
          "We specialize in designing and constructing residential and commercial buildings, with particular expertise in traditional Kerala architecture, Nalukettu homes, and contemporary residences—offering comprehensive solutions under one roof.",
        introImage: "/image2.png",
        introImages: ["/image2.png"],
        stats: [
          { value: "1985", label: "Established in Wayanad" },
          { value: "40+", label: "Years of Experience" },
          { value: "Tradition", label: "Rooted in Kerala Wisdom" },
          { value: "One Roof", label: "Design Through Construction" },
        ],
        specializations: [
          {
            num: "01",
            title: "Traditional Kerala Architecture",
            desc: "Sloped clay-tiled roofs, laterite masonry, and climate-adapted verandahs.",
            image: "/image1.png",
          },
          {
            num: "02",
            title: "Nalukettu & Tharavadu Homes",
            desc: "Courtyard-centred living shaped by enduring Kerala architectural wisdom.",
            image: "/image2.png",
          },
          {
            num: "03",
            title: "Contemporary Residences",
            desc: "Modern comfort, considered detailing, and lasting structural integrity.",
            image:
              "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1000&q=85",
          },
          {
            num: "04",
            title: "Commercial Buildings",
            desc: "Purposeful, durable commercial spaces engineered for long-term value.",
            image:
              "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Listening & Site Study",
            desc: "Understanding your family’s dreams, budget, lifestyle, and Wayanad plot terrain.",
          },
          {
            step: "02",
            title: "Architectural Design",
            desc: "Crafting Vastu-conscious plans, elevations, and traditional or contemporary concepts.",
          },
          {
            step: "03",
            title: "Structural Engineering",
            desc: "Soil-aware foundations, RCC calculations, and rigorous safety detailing.",
          },
          {
            step: "04",
            title: "Crafted Construction",
            desc: "Skilled execution, quality materials, transparent updates, and lasting handover.",
          },
        ],
        whyChoose: [
          "Established construction expertise since 1985",
          "Traditional Kerala & Nalukettu architectural knowledge",
          "Experienced traditional architects & structural engineers",
          "Comprehensive solutions under one roof",
          "Quality workmanship & seasoned timber craft",
          "Responsible resource management",
          "Transparent communication at every stage",
          "Relationships built to last across generations",
        ],
      },
    });
  }

  const aboutContent = await WebsiteContent.findOne({ sectionKey: "about" });
  if (!aboutContent) {
    await WebsiteContent.create({
      sectionKey: "about",
      published: true,
      data: {
        eyebrow: "ABOUT SILPASREE · MEENANGADI, WAYANAD, KERALA",
        headline: "Building Dreams. Preserving Traditions. Creating Legacies.",
        subheadline: "Silpasree Engineers and Constructions – Where Tradition Meets Engineering Excellence.",
        paragraphs: [
          "Established in 1985, Silpasree Engineers and Constructions is a trusted construction company based in Wayanad, Kerala, with a rich legacy of delivering quality construction and architectural solutions.",
          "With decades of experience in the construction industry, we specialize in designing and constructing residential and commercial buildings, with particular expertise in traditional Kerala architecture, Nalukettu homes, and contemporary residences.",
          "Our strength lies in combining traditional architectural wisdom with modern engineering standards. Backed by experienced professionals, including traditional architects and structural engineers, we transform our clients’ ideas into thoughtfully designed, structurally sound, and aesthetically beautiful spaces.",
          "At Silpasree, we believe that building a home is more than a construction project. It is about understanding dreams, respecting individual preferences, managing resources responsibly, and creating spaces that bring happiness to generations.",
          "From initial planning and architectural design to structural engineering and complete construction, we offer comprehensive solutions under one roof.",
        ],
        vision:
          "To create thoughtful, enduring homes and spaces that honour Kerala’s architectural heritage and bring happiness to generations.",
        mission:
          "To combine traditional architectural wisdom with modern structural engineering standards, delivering quality construction with transparency and care.",
        philosophy:
          "A home is more than a structure—it is a legacy shaped by listening carefully, respecting individual preferences, and managing resources responsibly.",
        values: [
          "Quality workmanship",
          "Transparent communication",
          "Engineering excellence",
          "Lasting relationships",
        ],
        teamHighlights: [
          {
            title: "Traditional Architects",
            desc: "Specialists in Kerala vernacular proportions, Nalukettu courtyards, and timber roof geometry.",
          },
          {
            title: "Structural Engineers",
            desc: "Qualified engineers ensuring every foundation, beam, and slab meets modern safety standards.",
          },
          {
            title: "Master Artisans",
            desc: "Skilled carpenters and masons preserving authentic Kerala woodwork and laterite craft.",
          },
        ],
      },
    });
  }

  const settings = await SiteSettings.findOne({ key: "main" });
  if (!settings) {
    await SiteSettings.create({
      key: "main",
      companyName: "Silpasree Engineers and Constructions",
      tagline: "Building Dreams. Preserving Traditions. Creating Legacies.",
      establishedYear: 1985,
      addressLines: [
        "Silpasree Engineers and Constructions",
        "Meenangadi Post",
        "Wayanad, Kerala, India",
      ],
      phone: "+91 [Phone Number to be Updated]",
      whatsappNumber: "919000000000",
      email: "info@silpasreeconstructions.com",
      workingHours: "Monday – Saturday: 9:00 AM – 6:00 PM",
      googleMapsEmbedUrl:
        "https://www.google.com/maps?q=Meenangadi,Wayanad,Kerala&output=embed",
      instagramUrl:
        "https://www.instagram.com/p/DeMIDyrn_10/?cnvx=MW83OGhhbnpxcjNrNQ==",
      seoTitle:
        "Silpasree Engineers & Constructions | Traditional Kerala & Nalukettu Homes in Wayanad",
      seoDescription:
        "Established in 1985 in Meenangadi, Wayanad, Kerala. Specialists in traditional Kerala homes, Nalukettu architecture, residential & commercial construction, and structural engineering.",
      ogImage: "/image1.png",
    });
  }

  const mediaCount = await MediaAsset.countDocuments();
  if (mediaCount === 0) {
    await MediaAsset.insertMany([
      {
        title: "Traditional Kerala Nalukettu Exterior",
        url: "/image1.png",
        publicId: "local-image1",
        provider: "local",
        category: "architecture",
      },
      {
        title: "Nalukettu Central Courtyard (Nadumuttam)",
        url: "/image2.png",
        publicId: "local-image2",
        provider: "local",
        category: "interior",
      },
      {
        title: "Traditional Teakwood Living & Verandah",
        url: "/images/intro-interior.jpg",
        publicId: "local-intro-interior",
        provider: "local",
        category: "interior",
      },
    ]);
  }
}

export async function ensureSeeded(): Promise<void> {
  if (!seedPromise) {
    seedPromise = runSeed().catch((err) => {
      seedPromise = null;
      throw err;
    });
  }
  return seedPromise;
}

export const FALLBACK_SETTINGS = {
  companyName: "Silpasree Engineers and Constructions",
  tagline: "Building Dreams. Preserving Traditions. Creating Legacies.",
  establishedYear: 1985,
  addressLines: [
    "Silpasree Engineers and Constructions",
    "Meenangadi Post",
    "Wayanad, Kerala, India",
  ],
  phone: "+91 [Phone Number to be Updated]",
  whatsappNumber: "919000000000",
  email: "info@silpasreeconstructions.com",
  workingHours: "Monday – Saturday: 9:00 AM – 6:00 PM",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Meenangadi,Wayanad,Kerala&output=embed",
  instagramUrl:
    "https://www.instagram.com/p/DeMIDyrn_10/?cnvx=MW83OGhhbnpxcjNrNQ==",
};

export const FALLBACK_HOME_CONTENT = {
  heroEyebrow: "WAYANAD · KERALA · EST. 1985",
  heroHeadline: "Building Dreams. Preserving Traditions. Creating Legacies.",
  heroSubcopy:
    "Timeless homes and meaningful spaces in Wayanad, shaped by traditional Kerala architectural wisdom and modern engineering excellence.",
  heroImage: "/images/intro-interior.jpg",
  heroImages: ["/images/intro-interior.jpg", "/image1.png", "/image2.png"],
  introEyebrow: "A LEGACY OF CRAFT",
  introTitle: "Four decades of building trust.",
  introParagraph1:
    "Established in 1985, Silpasree Engineers and Constructions is a trusted construction company based in Meenangadi, Wayanad, Kerala, with a rich legacy of delivering quality construction and architectural solutions.",
  introParagraph2:
    "We specialize in designing and constructing residential and commercial buildings, with particular expertise in traditional Kerala architecture, Nalukettu homes, and contemporary residences—offering comprehensive solutions under one roof.",
  introImage: "/image2.png",
  stats: [
    { value: "1985", label: "Established in Wayanad" },
    { value: "40+", label: "Years of Experience" },
    { value: "Tradition", label: "Rooted in Kerala Wisdom" },
    { value: "One Roof", label: "Design Through Construction" },
  ],
  specializations: [
    {
      num: "01",
      title: "Traditional Kerala Architecture",
      desc: "Sloped clay-tiled roofs, laterite masonry, and climate-adapted verandahs.",
      image: "/image1.png",
    },
    {
      num: "02",
      title: "Nalukettu & Tharavadu Homes",
      desc: "Courtyard-centred living shaped by enduring Kerala architectural wisdom.",
      image: "/image2.png",
    },
    {
      num: "03",
      title: "Contemporary Residences",
      desc: "Modern comfort, considered detailing, and lasting structural integrity.",
      image:
        "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1000&q=85",
    },
    {
      num: "04",
      title: "Commercial Buildings",
      desc: "Purposeful, durable commercial spaces engineered for long-term value.",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85",
    },
  ],
  processSteps: [
    {
      step: "01",
      title: "Listening & Site Study",
      desc: "Understanding your family’s dreams, budget, lifestyle, and Wayanad plot terrain.",
    },
    {
      step: "02",
      title: "Architectural Design",
      desc: "Crafting Vastu-conscious plans, elevations, and traditional or contemporary concepts.",
    },
    {
      step: "03",
      title: "Structural Engineering",
      desc: "Soil-aware foundations, RCC calculations, and rigorous safety detailing.",
    },
    {
      step: "04",
      title: "Crafted Construction",
      desc: "Skilled execution, quality materials, transparent updates, and lasting handover.",
    },
  ],
  whyChoose: [
    "Established construction expertise since 1985",
    "Traditional Kerala & Nalukettu architectural knowledge",
    "Experienced traditional architects & structural engineers",
    "Comprehensive solutions under one roof",
    "Quality workmanship & seasoned timber craft",
    "Responsible resource management",
    "Transparent communication at every stage",
    "Relationships built to last across generations",
  ],
};

export const FALLBACK_ABOUT_CONTENT = {
  eyebrow: "ABOUT SILPASREE · MEENANGADI, WAYANAD, KERALA",
  headline: "Building Dreams. Preserving Traditions. Creating Legacies.",
  subheadline:
    "Silpasree Engineers and Constructions – Where Tradition Meets Engineering Excellence.",
  paragraphs: [
    "Established in 1985, Silpasree Engineers and Constructions is a trusted construction company based in Wayanad, Kerala, with a rich legacy of delivering quality construction and architectural solutions.",
    "With decades of experience in the construction industry, we specialize in designing and constructing residential and commercial buildings, with particular expertise in traditional Kerala architecture, Nalukettu homes, and contemporary residences.",
    "Our strength lies in combining traditional architectural wisdom with modern engineering standards. Backed by experienced professionals, including traditional architects and structural engineers, we transform our clients’ ideas into thoughtfully designed, structurally sound, and aesthetically beautiful spaces.",
    "At Silpasree, we believe that building a home is more than a construction project. It is about understanding dreams, respecting individual preferences, managing resources responsibly, and creating spaces that bring happiness to generations.",
    "From initial planning and architectural design to structural engineering and complete construction, we offer comprehensive solutions under one roof.",
  ],
  vision:
    "To create thoughtful, enduring homes and spaces that honour Kerala’s architectural heritage and bring happiness to generations.",
  mission:
    "To combine traditional architectural wisdom with modern structural engineering standards, delivering quality construction with transparency and care.",
  philosophy:
    "A home is more than a structure—it is a legacy shaped by listening carefully, respecting individual preferences, and managing resources responsibly.",
  values: [
    "Quality workmanship",
    "Transparent communication",
    "Engineering excellence",
    "Lasting relationships",
  ],
  teamHighlights: [
    {
      title: "Traditional Architects",
      desc: "Specialists in Kerala vernacular proportions, Nalukettu courtyards, and timber roof geometry.",
    },
    {
      title: "Structural Engineers",
      desc: "Qualified engineers ensuring every foundation, beam, and slab meets modern safety standards.",
    },
    {
      title: "Master Artisans",
      desc: "Skilled carpenters and masons preserving authentic Kerala woodwork and laterite craft.",
    },
  ],
};
