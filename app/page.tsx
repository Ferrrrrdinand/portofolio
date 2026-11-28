"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  ArrowDownRight, ArrowRight, BriefcaseBusiness, CalendarDays, Code2,
  Instagram, Layers3, Mail, Menu, Play, ShoppingBag, Video, X,
  Plus, Trash2, ExternalLink, Check, FolderKanban, ShieldCheck,
  BookOpen, Palette, Gamepad2, Sparkles, Globe, Repeat,
  Download, Eye, Package, FileCode, CheckCircle2
} from "lucide-react";
import ProjectModal from "@/components/ProjectModal";
import AddProjectModal from "@/components/AddProjectModal";
import AddProductModal from "@/components/AddProductModal";
import Toast from "@/components/Toast";
import FernovaLogo from "@/components/FernovaLogo";
import initialProductsData from "@/data/products.json";
import initialPortfolioData from "@/data/portfolio.json";
import initialTemplatesData from "@/data/templates.json";
import { Product, PortfolioItem } from "@/lib/types";
import { TemplateData, generateTemplateHtml } from "@/lib/templateGenerators";

// Dynamic import with SSR false to prevent any hydration mismatch or client crash
const WebsiteBuilderModal = dynamic(() => import("@/components/WebsiteBuilderModal"), {
  ssr: false,
  loading: () => null
});

const TemplatePreviewModal = dynamic(() => import("@/components/TemplatePreviewModal"), {
  ssr: false,
  loading: () => null
});

const WebConsultantChatbot = dynamic(() => import("@/components/WebConsultantChatbot"), {
  ssr: false,
  loading: () => null
});

// Official Core Services from FERNOVA Brand Identity
const services = [
  {
    icon: Code2,
    title: "Website Development",
    desc: "Modern websites, high-converting landing pages, scalable web applications, and high-performance digital architectures.",
    index: "01",
    tag: "Tech & Code",
    accent: "blue"
  },
  {
    icon: BookOpen,
    title: "Digital Modules & Curriculum",
    desc: "Interactive learning systems, digital curriculum assets, comprehensive technical documentation, and licensed e-books.",
    index: "02",
    tag: "Education",
    accent: "orange"
  },
  {
    icon: Palette,
    title: "Design & Art Direction",
    desc: "Visual identity, brand guidelines, editorial graphic design, professional retouching, and cohesive UI/UX systems.",
    index: "03",
    tag: "Creative",
    accent: "blue"
  },
  {
    icon: Video,
    title: "Multimedia & Motion CGI",
    desc: "Broadcast-grade cinematic videos, opening/closing bumpers, motion graphics, 3D CGI visuals, and spatial audio design.",
    index: "04",
    tag: "Audiovisual",
    accent: "orange"
  },
  {
    icon: CalendarDays,
    title: "Live Event Direction",
    desc: "Stage concepts, LED screen visual mapping, technical riders, rundown architecture, and live show technical direction.",
    index: "05",
    tag: "Live Event",
    accent: "blue"
  },
  {
    icon: ShoppingBag,
    title: "Digital Products & Kits",
    desc: "Ready-to-deploy website templates, modular UI kits, curated source code libraries, and licensed creative assets.",
    index: "06",
    tag: "Marketplace",
    accent: "orange"
  },
  {
    icon: Gamepad2,
    title: "Gaming & Digital Services",
    desc: "Gaming ecosystem solutions, digital vouchers, and verified interactive entertainment services with rapid delivery.",
    index: "07",
    tag: "Gaming",
    accent: "blue"
  },
  {
    icon: ShieldCheck,
    title: "Verified Digital Assets",
    desc: "Verified creator marketplace transactions, account transfers, and digital properties with end-to-end security escrow.",
    index: "08",
    tag: "Secured",
    accent: "orange"
  },
  {
    icon: Sparkles,
    title: "Bespoke Solutions",
    desc: "Strategic digital innovation, tailored custom development, and creative enterprise ecosystem architecture.",
    index: "09",
    tag: "Ecosystem",
    accent: "blue"
  }
];

// Official Logo Philosophy from FERNOVA Brand Identity Guide
const logoPhilosophy = [
  {
    title: "The Letter F",
    desc: "Symbolizes foundation, bold identity, and crystal-clear directional vision.",
    color: "#3B82F6"
  },
  {
    title: "Wing & Leaf",
    desc: "Represents organic growth, evolutionary momentum, and boundless creative freedom.",
    color: "#60A5FA"
  },
  {
    title: "Forward Drive",
    desc: "Embodies passion, relentless energy, breakthrough opportunities, and bold courage.",
    color: "#FF8A3D"
  },
  {
    title: "Innovation Star",
    desc: "Marks ambitious vision, continuous technological evolution, and lasting positive impact.",
    color: "#38BDF8"
  }
];

// Official Color Palette
const brandPalette = [
  { name: "Midnight Blue", hex: "#0B1F44", desc: "Professionalism • Trust • Stability", bg: "#0B1F44" },
  { name: "Nova Blue", hex: "#3B82F6", desc: "Innovation • Technology • Creativity", bg: "#3B82F6" },
  { name: "Soft Orange", hex: "#FF8A3D", desc: "Energy • Passion • Opportunity", bg: "#FF8A3D" },
  { name: "Light Gray", hex: "#E5E7EB", desc: "Balance • Modernism • Fluidity", bg: "#E5E7EB" },
  { name: "Charcoal", hex: "#1F2937", desc: "Strength • Elegance • Authority", bg: "#1F2937" }
];

// Interactive Real-Time Website Mockup Presets
const previewPresets: Record<string, {
  title: string;
  bio: string;
  tagline: string;
  skills: string[];
  projects: { title: string; desc: string; tag: string }[];
  avatar: string;
  accent: string;
}> = {
  developer: {
    title: "Fullstack Web & Mobile Developer",
    bio: "Building high-performance modern digital solutions with cutting-edge web architecture, clean code, and engaging user experiences.",
    tagline: "VERIFIED // FULLSTACK DEVELOPER",
    skills: ["React & Next.js", "TypeScript", "Node.js", "Cloud Architecture", "Tailwind CSS"],
    projects: [
      { title: "SaaS Analytics Dashboard", desc: "Real-time metrics visualization & transaction streams.", tag: "Next.js • SaaS" },
      { title: "E-Commerce Digital Store", desc: "Instant payment gateway checkout & automated invoicing.", tag: "Fullstack • Stripe" }
    ],
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    accent: "#3B82F6"
  },
  designer: {
    title: "Senior UI/UX & Brand Director",
    bio: "Crafting aesthetically elevated visual interfaces, scalable design systems, and human-centric digital experiences.",
    tagline: "AWWWARDS STYLE // UI/UX DESIGNER",
    skills: ["Figma Systems", "Design Systems", "3D Blender", "Interactive Prototyping", "Branding"],
    projects: [
      { title: "Luxe Mobile Banking UI", desc: "End-to-end redesign for next-gen digital banking.", tag: "Figma • Mobile UI" },
      { title: "Brand Identity Guideline", desc: "Comprehensive visual identity and 3D design manual.", tag: "Branding • 3D" }
    ],
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    accent: "#EC4899"
  },
  creator: {
    title: "Multimedia Producer & Content Director",
    bio: "Producing broadcast-grade cinematic videos, dynamic motion graphics, and compelling visual narratives for global digital audiences.",
    tagline: "CREATIVE // MULTIMEDIA PRODUCER",
    skills: ["DaVinci Resolve", "Premiere Pro", "Cinematography", "Color Grading", "Sound Design"],
    projects: [
      { title: "Live Music Festival Aftermovie 4K", desc: "Concert documentary with cinematic color grading.", tag: "Cinematic • 4K" },
      { title: "Commercial Brand Campaign", desc: "60-second commercial spot with CGI & motion graphics.", tag: "Commercial • Motion" }
    ],
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
    accent: "#F59E0B"
  },
  business: {
    title: "Founder & Digital Business Strategist",
    bio: "Driving modern enterprise acceleration, operational excellence, and digital market scalability through strategic technology integration.",
    tagline: "EXECUTIVE // BUSINESS LEADER",
    skills: ["Business Growth", "E-Commerce Strategy", "Financial Modeling", "Market Expansion", "Operations"],
    projects: [
      { title: "Omnichannel Retail Expansion", desc: "Scaled business revenue by 280% post-transformation.", tag: "Strategy • Growth" },
      { title: "Integrated FMCG Distribution", desc: "Supply chain modernization with real-time cloud data.", tag: "Operations • Supply" }
    ],
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    accent: "#10B981"
  },
  photographer: {
    title: "Commercial & Fashion Photographer",
    bio: "Capturing authentic essence and high-impact visual narratives through world-class studio lighting and editorial magazine standards.",
    tagline: "EDITORIAL // COMMERCIAL PHOTO",
    skills: ["Fashion Editorial", "Studio Lighting", "Commercial Portrait", "High-End Retouch", "Art Direction"],
    projects: [
      { title: "Haute Couture Editorial Lookbook", desc: "Fashion photoshoot series for international publications.", tag: "Fashion • Editorial" },
      { title: "Tropical Architecture Series", desc: "Interior and villa architectural photography in Bali.", tag: "Architecture • Interior" }
    ],
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    accent: "#8B5CF6"
  },
  consultant: {
    title: "Corporate Advisor & Management Consultant",
    bio: "Providing high-stakes strategic guidance, operational efficiency frameworks, and sustainable governance for modern enterprises.",
    tagline: "ADVISORY // MANAGEMENT CONSULTANT",
    skills: ["Strategic Advisory", "Corporate Governance", "Change Management", "M&A Advisory", "Risk Analysis"],
    projects: [
      { title: "Enterprise Restructuring Program", desc: "Workflow optimization and commercial risk mitigation.", tag: "Advisory • Enterprise" },
      { title: "ESG & Sustainability Framework", desc: "Implementation of global sustainability governance.", tag: "Governance • ESG" }
    ],
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    accent: "#0EA5E9"
  }
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>(initialPortfolioData as PortfolioItem[]);
  const [products, setProducts] = useState<Product[]>(initialProductsData as Product[]);
  const [activeFilter, setActiveFilter] = useState<string>("all");
  
  // Modals & Active Selections
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateData | null>(null);
  const [activeTemplateCategory, setActiveTemplateCategory] = useState<string>("all");
  const [isAddProjectOpen, setIsAddProjectOpen] = useState(false);
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);
  const [quickBuilderName, setQuickBuilderName] = useState("");
  const [quickBuilderCategory, setQuickBuilderCategory] = useState("developer");
  const [portraitPose, setPortraitPose] = useState<"gemini" | "red">("gemini");
  
  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const nav = [
    ["Home", "#home"],
    ["Web Studio", "#web-builder"],
    ["Templates", "#templates"],
    ["Portfolio", "#portfolio"],
    ["Ecosystem", "#fernova"],
    ["Store", "#store"],
    ["Contact", "#contact"]
  ];

  const templateCategories = [
    { key: "all", label: "All Templates (10)" },
    { key: "Startup & Tech", label: "Startup & SaaS" },
    { key: "Agency & Kreatif", label: "Agency & Creative" },
    { key: "Bisnis & Konsultan", label: "Corporate & Law" },
    { key: "E-Commerce", label: "E-Commerce Store" },
    { key: "Personal & Creator", label: "Personal Brand" },
    { key: "Hospitality & F&B", label: "Dining & Hospitality" },
    { key: "Properti & Arsitektur", label: "Real Estate & Architecture" },
    { key: "Kesehatan & Wellness", label: "Clinic & Healthcare" },
    { key: "Event & Launch", label: "Event & Festival" },
    { key: "Edukasi & LMS", label: "Academy & LMS" }
  ];

  const filteredTemplates = initialTemplatesData.filter((t) => {
    if (activeTemplateCategory === "all") return true;
    return t.category === activeTemplateCategory;
  });

  const handleDownloadTemplateHtml = (template: TemplateData) => {
    const html = generateTemplateHtml(template);
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${template.slug}-template.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setToastMessage(`Template "${template.name}" successfully downloaded (.html)!`);
  };

  const handleDownloadMasterPack = () => {
    const packManifest = {
      bundle: "FERNOVA Ultimate 10-in-1 Website Template Pack",
      version: "2026.1",
      creator: "Ferdinand Leandro // FERNOVA Studio",
      license: "Commercial & Personal Unlimited License",
      includedTemplates: initialTemplatesData.map((t) => ({
        id: t.id,
        name: t.name,
        category: t.category,
        techStack: t.techStack,
        highlights: t.highlights,
        demoUrl: t.demoUrl
      }))
    };
    const blob = new Blob([JSON.stringify(packManifest, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "FERNOVA-Master-10-Template-Pack.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setToastMessage("Master 10-Template Pack manifest successfully downloaded!");
  };

  const filteredProjects = portfolioItems.filter((project) => {
    if (activeFilter === "all") return true;
    return project.discipline === activeFilter;
  });

  const handleProjectAdded = (newProject: PortfolioItem) => {
    setPortfolioItems((prev) => [newProject, ...prev]);
    setToastMessage(`Project "${newProject.title}" successfully added to the database!`);
  };

  const handleProductAdded = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
    setToastMessage(`Product "${newProduct.name}" successfully added to the FERNOVA store!`);
  };

  const handleDeleteProduct = async (id: string, name: string) => {
    if (!confirm(`Delete product "${name}" from the database?`)) return;
    try {
      const res = await fetch(`/api/products?id=${id}`, { method: "DELETE" });
      const json = await res.json();
      if (json.success) {
        setProducts((prev) => prev.filter((p) => p.id !== id));
        setToastMessage(`Product "${name}" has been deleted.`);
      } else {
        alert(json.error || "Failed to delete product");
      }
    } catch {
      alert("An error occurred while deleting the product");
    }
  };

  return (
    <main>
      {/* Toast Notification */}
      {toastMessage && (
        <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
      )}

      {/* FERNOVA 1-Click Website Builder Studio Modal */}
      {isBuilderOpen && (
        <WebsiteBuilderModal
          key={`${quickBuilderCategory}-${quickBuilderName}`}
          isOpen={isBuilderOpen}
          onClose={() => setIsBuilderOpen(false)}
          initialData={quickBuilderName.trim() ? { name: quickBuilderName.trim() } : undefined}
          initialCategory={quickBuilderCategory}
        />
      )}

      {/* FERNOVA Template Preview & Code Modal */}
      {selectedTemplate && (
        <TemplatePreviewModal
          template={selectedTemplate}
          onClose={() => setSelectedTemplate(null)}
          onOpenBuilderPreset={(presetKey) => {
            setQuickBuilderCategory(presetKey);
            setIsBuilderOpen(true);
          }}
        />
      )}

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {/* Add Project to Database Modal */}
      {isAddProjectOpen && (
        <AddProjectModal
          isOpen={isAddProjectOpen}
          onClose={() => setIsAddProjectOpen(false)}
          onProjectAdded={handleProjectAdded}
        />
      )}

      {/* Add Product to Database Modal */}
      {isAddProductOpen && (
        <AddProductModal
          isOpen={isAddProductOpen}
          onClose={() => setIsAddProductOpen(false)}
          onProductAdded={handleProductAdded}
        />
      )}

      {/* FERNOVA AI Web Consultant Chatbot Widget */}
      <WebConsultantChatbot
        onOpenBuilder={(presetKey) => {
          if (presetKey) setQuickBuilderCategory(presetKey);
          setIsBuilderOpen(true);
        }}
        onSelectTemplate={(tpl) => {
          setSelectedTemplate(tpl);
        }}
      />

      {/* Floating Metropolis Glass Island Header */}
      <div className="site-header-wrapper">
        <header className="site-header">
          <a href="#home" className="brand-lockup-clean" aria-label="FERNOVA home">
            <FernovaLogo variant="horizontal" size={38} glow={false} />
          </a>

          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            {nav.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              onClick={() => setIsBuilderOpen(true)}
              className="header-btn-studio"
              title="Launch 1-Click Web Studio"
            >
              <Sparkles size={13} className="text-[#3b82f6]" />
              <span>1-Click Studio</span>
            </button>
            <a className="header-btn-primary" href="#contact">
              <span>Let&apos;s Talk</span>
              <ArrowRight size={13} />
            </a>
          </div>
        </header>

        {/* Metropolis World Clocks & Studio Ticker */}
        <div className="metropolis-studio-bar">
          <div className="metropolis-hub-item">
            <span className="hub-pulse" />
            <span className="hub-label">FERNOVA METROPOLIS LAB</span>
            <span className="hub-coord">JKT 06°12&apos;S 106°49&apos;E</span>
          </div>

          <div className="metropolis-clocks">
            <span className="city-clock active">
              <b className="city-code">JKT</b> 23:05
            </span>
            <span className="clock-sep">•</span>
            <span className="city-clock">
              <b className="city-code">TYO</b> 01:05
            </span>
            <span className="clock-sep">•</span>
            <span className="city-clock">
              <b className="city-code">LON</b> 16:05
            </span>
            <span className="clock-sep">•</span>
            <span className="city-clock">
              <b className="city-code">NYC</b> 11:05
            </span>
          </div>

          <div className="metropolis-sys-badge">
            <span className="sys-signal">● 144Hz ULTRA-FLUID</span>
            <span className="text-white/20">|</span>
            <span className="text-slate-400">ENGINE V2.6</span>
          </div>
        </div>
      </div>

      {/* Hero Section - Clean, High-End Editorial 2-Column Showcase */}
      <section className="hero-poster-section section-shell" id="home">
        {/* Subtle Ambient Glow Aura */}
        <div className="poster-ambient-glow" aria-hidden="true" />

        {/* Top Minimal Pill Bar */}
        <div className="hero-top-pill-bar">
          <div className="hero-pill-item">
            <span className="meta-pulse" />
            <span>FERNOVA DIGITAL ECOSYSTEM • EST. 2025</span>
          </div>
          <div className="hero-pill-loc">
            <span>JAKARTA // GLOBAL METROPOLIS LAB</span>
          </div>
        </div>

        {/* Hero 2-Column Showcase Stage */}
        <div className="hero-main-stage">
          {/* Left Column: Typography, Story, CTA & Integrated Stats */}
          <div className="hero-left-content">
            <div className="hero-kicker-tag">
              <span className="kicker-dot" />
              <span>IDEAS • CRAFT • EVOLVE</span>
            </div>

            <h1 className="hero-headline">
              Your Ideas Today, <br />
              <span className="hero-headline-gradient">A Brighter Tomorrow.</span>
            </h1>

            <p className="hero-lead-text">
              Multimedia Creator, Web Architect &amp; Executive Producer fusing high-octane digital engineering with cinematic visual arts in the unified <strong>FERNOVA</strong> metropolis ecosystem.
            </p>

            <div className="hero-bilingual-pill">
              <span className="pill-flag">🇮🇩</span>
              <span className="pill-name">Ferdinand Leandro</span>
              <span className="pill-sep">•</span>
              <span className="pill-hanzi">费迪南 · 莱安德罗</span>
            </div>

            {/* Clean Hero Action Buttons (3 Urban City CTAs) */}
            <div className="hero-actions-group">
              <button
                type="button"
                onClick={() => setIsBuilderOpen(true)}
                className="hero-btn-primary"
              >
                <Sparkles size={16} />
                <span>1-Click Web Studio</span>
                <ArrowRight size={15} />
              </button>
              <a className="hero-btn-secondary" href="#portfolio">
                <Play size={13} fill="currentColor" />
                <span>Explore Works</span>
              </a>
              <a className="hero-btn-tertiary" href="#fernova">
                <span className="btn-brand-f">F</span>
                <span>FERNOVA Ecosystem</span>
              </a>
            </div>

            {/* Integrated Stats Row - High-End City Bento Cards */}
            <div className="hero-stats-row">
              <div className="hero-stat-box">
                <div className="stat-corner-cross" />
                <span className="stat-code-tag">SYS // 01</span>
                <span className="stat-big">{portfolioItems.length}+</span>
                <span className="stat-title">Curated Projects</span>
                <span className="stat-sub">Web, 3D &amp; Multimedia</span>
              </div>
              <div className="hero-stat-box">
                <div className="stat-corner-cross" />
                <span className="stat-code-tag">SYS // 02</span>
                <span className="stat-big">{products.length}+</span>
                <span className="stat-title">Digital Products</span>
                <span className="stat-sub">Ready in Store</span>
              </div>
              <div className="hero-stat-box highlight">
                <div className="stat-corner-cross" />
                <span className="stat-code-tag">SYS // 03</span>
                <span className="stat-big">09/9</span>
                <span className="stat-title">Ecosystem Services</span>
                <span className="stat-sub">Full FERNOVA Suite</span>
              </div>
            </div>
          </div>

          {/* Right Column: Signature Creator Portrait Card */}
          <motion.div
            className={`hero-portrait-card ${portraitPose === "red" ? "pose-red" : "pose-primary"}`}
            initial={{ opacity: 0, y: 25, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Glowing Studio Atmosphere Backdrop */}
            <div className="portrait-glow-halo" />

            {/* Dual Photo Wrapper with Hover Switch & Blend Layer */}
            <div className="portrait-photo-container">
              <img
                src="/images/avatar/ferdinand_gemini.jpg"
                alt="Ferdinand Leandro - Founder of FERNOVA (HD Studio Remaster)"
                className="portrait-img-layer primary"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/images/avatar/ferdinand.jpg";
                }}
              />
              <img
                src="/images/avatar/ferdinand_gemini_red.jpg"
                alt="Ferdinand Leandro - Cyber Studio Pose"
                className="portrait-img-layer secondary"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/images/avatar/ferdinand_red.jpg";
                }}
              />
              <div className="portrait-blend-mesh" />
              <div className="portrait-vignette-fade" />
            </div>

            {/* Top Glass Badge */}
            <div className="portrait-top-hud">
              <div className="hud-badge-live">
                <span className="hud-rec-dot" />
                <span>STUDIO // HD AI REMASTER</span>
              </div>
              <button
                type="button"
                onClick={() => setPortraitPose(p => p === "gemini" ? "red" : "gemini")}
                className="hud-toggle-btn"
                title="Switch studio lighting pose"
              >
                ✦ {portraitPose === "gemini" ? "Cyber Red Style" : "Natural HD Style"}
              </button>
            </div>

            {/* Bottom Glass Nameplate */}
            <div className="portrait-glass-nameplate">
              <div className="nameplate-subtitle">
                <span className="nameplate-bar" />
                <span>FOUNDER &amp; OWNER OF FERNOVA</span>
              </div>
              <h2 className="nameplate-creator-name">FERDINAND LEANDRO</h2>
              <div className="nameplate-footer-row">
                <span>费迪南 · 莱安德罗</span>
                <span className="nameplate-hint">✦ Hover / click to switch style</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Clean Ticker Bar */}
        <div className="hero-bottom-bar">
          <div className="scroll-hint">
            <ArrowDownRight size={14} />
            <span>SCROLL TO EXPLORE ARCHIVE</span>
          </div>
          <div className="hero-disciplines">
            <span>WEBSITE</span> • <span>DIGITAL PRODUCT</span> • <span>MULTIMEDIA</span> • <span>EVENT DIRECTION</span>
          </div>
        </div>
      </section>

      {/* Infinite Animated Cyber Marquee Ticker */}
      <div className="marquee-container" aria-hidden="true">
        <div className="marquee-content">
          {[1, 2].map((k) => (
            <div key={k} style={{ display: "flex", gap: "36px" }}>
              <span className="marquee-item"><span className="spark">✦</span> FERNOVA DIGITAL ECOSYSTEM</span>
              <span className="marquee-item"><span className="spark">✦</span> TRANSFORM IDEAS INTO DIGITAL EMPIRES</span>
              <span className="marquee-item"><span className="spark">✦</span> IDEAS • CRAFT • EVOLVE</span>
              <span className="marquee-item"><span className="spark">✦</span> ONE NAME, INFINITE POSSIBILITIES</span>
              <span className="marquee-item"><span className="spark">✦</span> DIGITAL IDEAS, REAL IMPACT</span>
              <span className="marquee-item"><span className="spark">✦</span> 费迪南 · 莱安德罗</span>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Creator Dossier & Identity */}
      <section className="section-shell" id="about" style={{ paddingTop: "70px", paddingBottom: "25px" }}>
        <motion.div
          className="creator-dossier"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Holographic Portrait Card with Dual Photo Hover */}
          <div className="dossier-photo-wrap group">
            <img
              src="/images/avatar/ferdinand_gemini.jpg"
              alt="Ferdinand Leandro - HD AI Remaster"
              className="dossier-img-primary"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/images/avatar/ferdinand.jpg";
              }}
            />
            <img
              src="/images/avatar/ferdinand_gemini_red.jpg"
              alt="Ferdinand Leandro - Red Studio Pose"
              className="dossier-img-secondary"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/images/avatar/ferdinand_red.jpg";
              }}
            />
            <div className="dossier-scan-beam" />
            <div className="dossier-status">
              <span className="dot pulse-cyan" /> CREATOR // HOVER SWITCH
            </div>
          </div>

          {/* Dossier Information */}
          <div className="dossier-info">
            <div className="dossier-top">
              <span className="kicker">IDENTITY // CREATOR DOSSIER</span>
              <h3>Ferdinand Leandro</h3>
              <div className="dossier-chinese">费迪南 · 莱安德罗</div>
              <p className="dossier-bio">
                Synthesizing <b>technological architecture, 3D visual aesthetics, and live show direction</b> to transform abstract concepts into tangible digital experiences. Operating at the cutting edge of modern code and creative production.
              </p>

              <div className="tech-pills" style={{ marginTop: "14px" }}>
                {["Next.js 14", "React Three Fiber", "TypeScript", "Tailwind CSS", "DaVinci Resolve", "Blender 3D", "Event Production"].map((t) => (
                  <span className="tech-pill" key={t}>{t}</span>
                ))}
              </div>
            </div>

            <div className="dossier-grid">
              <div className="dossier-stat-item">
                <span>Primary Discipline</span>
                <strong>Fullstack &amp; 3D Web</strong>
              </div>
              <div className="dossier-stat-item">
                <span>Role &amp; Studio</span>
                <strong>Founder &amp; Creative Director</strong>
              </div>
              <div className="dossier-stat-item">
                <span>Operational Base</span>
                <strong>Indonesia 🇮🇩</strong>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Flagship Feature: FERNOVA 1-Click Personal Website Generator with Live Browser Mockup */}
      <section className="web-builder-section" id="web-builder">
        <div className="section-shell web-builder-grid">
          {/* Left Column: Quick Interactive Controls & Form */}
          <div className="quick-generator-sidebar">
            <div className="eyebrow" style={{ borderColor: "rgba(59, 130, 246, 0.4)", background: "rgba(59, 130, 246, 0.08)", color: "#93c5fd" }}>
              <span className="eyebrow-dot" style={{ background: "#3b82f6", boxShadow: "0 0 12px #3b82f6" }} />
              FERNOVA CORE CAPABILITY <span className="eyebrow-cross">×</span> 1-CLICK WEB STUDIO
            </div>

            <h2 style={{ fontSize: "clamp(30px, 3.8vw, 48px)", fontWeight: 800, lineHeight: 1.1, margin: "18px 0 14px", color: "#fff", letterSpacing: "-1.2px" }}>
              Build Your Personal Website <br />
              <span className="gradient-highlight" style={{ background: "linear-gradient(110deg, #3b82f6 0%, #60a5fa 35%, #ff8a3d 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                In Just 1 Click.
              </span>
            </h2>

            <p style={{ color: "#94a3b8", fontSize: "13.5px", lineHeight: 1.75, maxWidth: "500px", margin: "0 0 20px" }}>
              Type your name and select your profession below — the live website mockup on the right generates in real time. Fully customizable and ready to deploy with FERNOVA.
            </p>

            {/* Step 1: Pick Category */}
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", fontSize: "11px", color: "#e2e8f0", marginBottom: "8px", fontWeight: 700 }}>
                1. Select Profession Category:
              </label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
                {[
                  { id: "developer", label: "💻 Developer", sub: "Web & Apps" },
                  { id: "designer", label: "🎨 Designer", sub: "UI/UX & Brand" },
                  { id: "creator", label: "🎥 Creator", sub: "Video & Media" },
                  { id: "business", label: "💼 Business", sub: "Founder & Scale" },
                  { id: "photographer", label: "📷 Photographer", sub: "Studio & Fashion" },
                  { id: "consultant", label: "📊 Consultant", sub: "Coach & Advisory" }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setQuickBuilderCategory(item.id)}
                    style={{
                      padding: "9px 10px",
                      borderRadius: "10px",
                      textAlign: "left",
                      cursor: "pointer",
                      border: quickBuilderCategory === item.id ? "1px solid #3b82f6" : "1px solid rgba(255, 255, 255, 0.08)",
                      background: quickBuilderCategory === item.id ? "rgba(59, 130, 246, 0.22)" : "rgba(255, 255, 255, 0.025)",
                      boxShadow: quickBuilderCategory === item.id ? "0 0 15px rgba(59, 130, 246, 0.25)" : "none",
                      transition: "all 0.2s ease"
                    }}
                  >
                    <div style={{ fontSize: "11.5px", fontWeight: 700, color: quickBuilderCategory === item.id ? "#fff" : "#cbd5e1" }}>
                      {item.label}
                    </div>
                    <div style={{ fontSize: "9px", color: "#64748b" }}>{item.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Name Input */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", fontSize: "11px", color: "#e2e8f0", marginBottom: "8px", fontWeight: 700 }}>
                2. Enter Your Full Name:
              </label>
              <input
                type="text"
                value={quickBuilderName}
                onChange={(e) => setQuickBuilderName(e.target.value)}
                placeholder="Type your name (e.g. Alex Pratama)..."
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  borderRadius: "10px",
                  background: "#060b17",
                  border: "1px solid rgba(59, 130, 246, 0.35)",
                  color: "#ffffff",
                  fontSize: "13px",
                  outline: "none"
                }}
              />
            </div>

            {/* Step 3: Action Buttons */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <button
                type="button"
                onClick={() => setIsBuilderOpen(true)}
                className="button button-primary-glow"
                style={{
                  width: "100%",
                  padding: "14px",
                  borderRadius: "12px",
                  fontSize: "13px",
                  fontWeight: 800,
                  justifyContent: "center",
                  gap: "9px"
                }}
              >
                <Sparkles size={17} /> Open Full 1-Click Studio Builder <ArrowRight size={16} />
              </button>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "10.5px", color: "#64748b", padding: "0 4px" }}>
                <span>✓ Real-time Live Preview on the Right</span>
                <span>✓ 100% Fully Customizable</span>
              </div>
            </div>
          </div>

          {/* Right Column: Realistic Live Browser Mockup Frame */}
          {(() => {
            const defaultNames: Record<string, string> = {
              developer: "Alex Pratama",
              designer: "Clara Jessica",
              creator: "Rian Danuarta",
              business: "Hendrik Wijaya",
              photographer: "David Kurniawan",
              consultant: "Dr. Nadia Rahma"
            };
            const displayName = quickBuilderName.trim() || defaultNames[quickBuilderCategory] || "Alex Pratama";
            const urlSlug = displayName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "alex-pratama";
            const curMockup = previewPresets[quickBuilderCategory] || previewPresets.developer;

            return (
              <div className="live-mockup-frame">
                {/* Mac Chrome Top Bar */}
                <div className="mockup-chrome-bar">
                  <div className="mockup-traffic-dots">
                    <span className="dot dot-red" />
                    <span className="dot dot-yellow" />
                    <span className="dot dot-green" />
                  </div>
                  <div className="mockup-url-pill">
                    <span className="lock-icon">🔒</span>
                    <span className="url-text">https://{urlSlug}.fernova.site</span>
                  </div>
                  <div className="mockup-status-live">
                    <span className="pulse-dot" />
                    <span>LIVE PREVIEW</span>
                  </div>
                </div>

                {/* Browser Viewport with Realistic Rendered Website */}
                <div className="mockup-viewport">
                  {/* Mini Web Header */}
                  <div className="mockup-site-header">
                    <div className="site-brand">
                      <div className="brand-avatar-badge" style={{ background: curMockup.accent }}>
                        {displayName[0] || "F"}
                      </div>
                      <span className="brand-title">{displayName}</span>
                    </div>
                    <div className="site-links">
                      <span>Projects</span>
                      <span>Skills</span>
                      <span>About</span>
                      <span className="contact-pill" style={{ borderColor: `${curMockup.accent}60`, color: curMockup.accent }}>
                        Contact
                      </span>
                    </div>
                  </div>

                  {/* Hero Showcase Area */}
                  <div className="mockup-hero-area">
                    <div className="hero-left">
                      <div className="mockup-verified-tag" style={{ borderColor: `${curMockup.accent}40`, color: curMockup.accent, background: `${curMockup.accent}12` }}>
                        <span className="tag-spark">✦</span> {curMockup.tagline}
                      </div>

                      <h1 className="mockup-hero-headline">
                        Hello, I&apos;m <span style={{ color: curMockup.accent }}>{displayName}</span>
                      </h1>

                      <div className="mockup-hero-sub">
                        {curMockup.title}
                      </div>

                      <p className="mockup-hero-bio">
                        {curMockup.bio}
                      </p>

                      <div className="mockup-hero-btns">
                        <button
                          type="button"
                          className="mockup-btn-primary"
                          style={{ background: curMockup.accent }}
                          onClick={() => setIsBuilderOpen(true)}
                        >
                          Connect via WhatsApp →
                        </button>
                        <button
                          type="button"
                          className="mockup-btn-secondary"
                          onClick={() => setIsBuilderOpen(true)}
                        >
                          Send Email
                        </button>
                      </div>
                    </div>

                    <div className="hero-right-avatar">
                      <div className="avatar-ring" style={{ borderColor: curMockup.accent, boxShadow: `0 0 25px ${curMockup.accent}40` }}>
                        <img
                          src={curMockup.avatar}
                          alt={displayName}
                          className="avatar-photo"
                        />
                        <span className="online-beacon" />
                      </div>
                    </div>
                  </div>

                  {/* Skills Pills Section */}
                  <div className="mockup-skills-section">
                    <div className="section-label" style={{ color: curMockup.accent }}>
                      CORE EXPERTISE &amp; SERVICES
                    </div>
                    <div className="skills-pill-wrap">
                      {curMockup.skills.map((skill) => (
                        <span key={skill} className="skill-pill">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bento Featured Projects */}
                  <div className="mockup-projects-section">
                    <div className="section-label" style={{ color: curMockup.accent }}>
                      FEATURED PROJECTS
                    </div>
                    <div className="bento-grid">
                      {curMockup.projects.map((proj, idx) => (
                        <div key={idx} className="bento-card">
                          <div className="bento-card-top">
                            <span className="bento-card-tag">{proj.tag}</span>
                            <span className="bento-card-arrow">↗</span>
                          </div>
                          <h4 className="bento-card-title">{proj.title}</h4>
                          <p className="bento-card-desc">{proj.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Interactive Bar inside Mockup */}
                  <div className="mockup-bottom-cta-strip">
                    <div className="cta-strip-text">
                      <span className="star-icon">✦</span>
                      <span>Loving this website look? Launch the studio to customize fonts, colors, and showcase your own projects!</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsBuilderOpen(true)}
                      className="cta-strip-btn"
                    >
                      Customize in Studio →
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* ===================================================================
          10-IN-1 PRO WEBSITE TEMPLATE PACK SHOWCASE
          =================================================================== */}
      <section className="section-shell template-pack-section" id="templates" style={{ paddingTop: "70px", paddingBottom: "50px" }}>
        {/* Ambient Aura */}
        <div className="template-ambient-aura" aria-hidden="true" />

        {/* Section Heading */}
        <div className="section-heading" style={{ marginBottom: "28px" }}>
          <div>
            <div className="category-badge-pill" style={{ display: "inline-flex", alignItems: "center", gap: "6px", marginBottom: "12px", background: "rgba(255, 138, 61, 0.12)", border: "1px solid rgba(255, 138, 61, 0.35)", padding: "5px 12px", borderRadius: "20px", fontSize: "11px", fontWeight: 700, color: "#FFA05C" }}>
              <Package size={13} />
              <span>FERNOVA TEMPLATE PACK // 10-IN-1 MASTER BUNDLE</span>
            </div>
            <h2 style={{ fontSize: "38px", fontWeight: 800, letterSpacing: "-1px", lineHeight: 1.15, margin: "0 0 10px" }}>
              10 Versatile Website Templates <br />
              <span className="gradient-text">Commercial &amp; Ready to Deploy.</span>
            </h2>
            <p style={{ color: "#94a3b8", fontSize: "14px", maxWidth: "680px", lineHeight: "1.7", margin: 0 }}>
              Beyond bespoke engineering from scratch, FERNOVA provides a <strong>Curated Collection of Production-Ready Templates</strong> for modern industries. 100% responsive, standalone HTML5 + Tailwind CSS, ready for instant download or 1-click studio customization.
            </p>
          </div>

          <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
            <a
              href={`https://wa.me/6281234567890?text=${encodeURIComponent(
                "Hello FERNOVA Studio! I would like to order the FERNOVA Master 10-in-1 Website Template Pack for IDR 299,000."
              )}`}
              target="_blank"
              rel="noreferrer"
              className="button button-primary-glow"
              title="Purchase full commercial licensed 10-in-1 website template bundle"
            >
              Buy 10-in-1 Master Pack (IDR 299,000) →
            </a>
            <a
              href="https://wa.me/6281234567890?text=Hello%20FERNOVA,%20I%20would%20like%20to%20inquire%20about%20the%20Website%20Template%20Pack%20and%20customization%20services."
              target="_blank"
              rel="noreferrer"
              className="button button-outline"
            >
              Consult via WhatsApp <ArrowRight size={15} />
            </a>
          </div>
        </div>

        {/* Master Pack Highlight Banner */}
        <div className="master-pack-banner">
          <div className="master-pack-left">
            <span className="master-pack-tag">✦ ALL-IN-ONE BUNDLE ACCESS</span>
            <h3 className="master-pack-title">FERNOVA Master Website Template Pack (10-in-1)</h3>
            <p className="master-pack-desc">
              Unlock full commercial access to all 10 industry-grade templates: SaaS &amp; AI, Creative Agency, Executive Law/Finance, Modern E-Commerce, Creator Portfolio, Gourmet Dining, Luxury Real Estate, Medical Clinic, High-Energy Event, and Online Academy.
            </p>
            <div className="master-pack-perks">
              <span><CheckCircle2 size={13} style={{ color: "#34d399" }} /> 10 Standalone HTML5 Files</span>
              <span><CheckCircle2 size={13} style={{ color: "#34d399" }} /> 100% Mobile &amp; Desktop Responsive</span>
              <span><CheckCircle2 size={13} style={{ color: "#34d399" }} /> Official Commercial &amp; Business License</span>
              <span><CheckCircle2 size={13} style={{ color: "#34d399" }} /> Instant Deployment &amp; Studio Customization Ready</span>
            </div>
          </div>
          <div className="master-pack-right">
            <div className="master-pack-stats-row">
              <div className="master-pack-stat-badge">
                <span className="stat-num">10</span>
                <span className="stat-label">Niche Templates</span>
              </div>
              <div className="master-pack-stat-badge">
                <span className="stat-num" style={{ color: "#34d399", fontSize: "21px" }}>IDR 299k</span>
                <span className="stat-label">Bundle Deal</span>
              </div>
            </div>
            <div style={{ fontSize: "10.5px", color: "#94a3b8", textAlign: "center", marginTop: "-2px" }}>
              <span style={{ textDecoration: "line-through", color: "#ef4444" }}>IDR 1,550,000</span> (Save 80%)
            </div>
            <a
              href={`https://wa.me/6281234567890?text=${encodeURIComponent(
                "Hello FERNOVA Studio! I would like to purchase the FERNOVA Master 10-in-1 Website Template Pack for IDR 299,000 (All 10 Full Templates + Commercial License). Please send payment details and complete package access."
              )}`}
              target="_blank"
              rel="noreferrer"
              className="button button-primary-glow"
              style={{ width: "100%", justifyContent: "center", padding: "12px 14px", fontSize: "12px" }}
            >
              Order Master Pack Now →
            </a>
          </div>
        </div>

        {/* Category Filters for 10 Templates */}
        <div className="filter-bar" style={{ marginTop: "30px", marginBottom: "24px" }}>
          {templateCategories.map((cat) => (
            <button
              key={cat.key}
              className={`filter-btn ${activeTemplateCategory === cat.key ? "active" : ""}`}
              onClick={() => setActiveTemplateCategory(cat.key)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid of 10 Professional Templates */}
        <div className="template-grid">
          {filteredTemplates.map((tpl) => (
            <motion.div
              key={tpl.id}
              className="template-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              {/* Template Image with Hover Overlay */}
              <div className="template-card-img-wrap">
                <img
                  src={tpl.image}
                  alt={tpl.name}
                  className="template-card-img"
                  loading="lazy"
                />
                <div className="template-card-overlay">
                  <button
                    onClick={() => setSelectedTemplate(tpl)}
                    className="template-preview-btn"
                  >
                    <Eye size={15} /> Live Interactive Preview
                  </button>
                </div>
                <span className="template-badge-pill">{tpl.badge}</span>
                <span className="template-cat-pill">{tpl.category}</span>
              </div>

              {/* Template Info */}
              <div className="template-card-body">
                <div className="template-meta-row">
                  <span className="template-tag-name">{tpl.tag}</span>
                  <span className="template-price-tag">{tpl.price}</span>
                </div>

                <h3 className="template-title">{tpl.name}</h3>
                <p className="template-desc">{tpl.description}</p>

                {/* Highlights */}
                <div className="template-highlights">
                  {tpl.highlights.slice(0, 3).map((h, i) => (
                    <div key={i} className="template-highlight-item">
                      <span className="highlight-bullet">✦</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Badges */}
                <div className="template-tech-row">
                  {tpl.techStack.map((tech) => (
                    <span key={tech} className="template-tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions Row */}
                <div className="template-actions-row">
                  <button
                    onClick={() => setSelectedTemplate(tpl)}
                    className="button button-small button-outline"
                    style={{ flex: 1, padding: "8px 10px", fontSize: "11px", justifyContent: "center" }}
                    title="Live interactive preview across screen sizes"
                  >
                    <Eye size={13} /> Preview
                  </button>

                  <button
                    onClick={() => {
                      setQuickBuilderCategory(tpl.builderPreset);
                      setIsBuilderOpen(true);
                    }}
                    className="button button-small button-outline"
                    style={{ flex: 1, padding: "8px 10px", fontSize: "11px", justifyContent: "center" }}
                    title="Open template in FERNOVA Web Studio"
                  >
                    <Sparkles size={13} /> Customize
                  </button>

                  <a
                    href={`https://wa.me/6281234567890?text=${encodeURIComponent(
                      `Hello FERNOVA Studio! I want to purchase an Official License for "${tpl.name}" (${tpl.price}). Please provide payment instructions & instant delivery.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="button button-small"
                    style={{
                      flex: 1.4,
                      padding: "8px 10px",
                      fontSize: "11px",
                      fontWeight: 700,
                      justifyContent: "center",
                      background: "linear-gradient(135deg, #FF8A3D 0%, #EA580C 100%)",
                      color: "#ffffff",
                      border: "none",
                      boxShadow: "0 4px 14px rgba(255, 138, 61, 0.3)"
                    }}
                    title="Purchase official template license via WhatsApp"
                  >
                    Order ({tpl.price}) →
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="section-shell section-block" id="portfolio">
        <div className="section-heading">
          <div>
            <span className="kicker">01 / SELECTED WORK &amp; ARCHIVE</span>
            <h2>Ideas made<br /><span className="muted">tangible.</span></h2>
          </div>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <button
              className="button button-small button-outline"
              onClick={() => setIsAddProjectOpen(true)}
              title="Add new project to portfolio database"
            >
              <Plus size={14} /> Add Project
            </button>
            <a href="#contact" className="text-link" style={{ marginLeft: "10px" }}>
              Discuss a project <ArrowUpRightIcon />
            </a>
          </div>
        </div>

        {/* Category Filters */}
        <div className="filter-bar">
          {[
            { key: "all", label: "All Works" },
            { key: "web", label: "Web & App Development" },
            { key: "multimedia", label: "Multimedia & Video" },
            { key: "design", label: "Creative Design" },
            { key: "event", label: "Event Organizer & Production" }
          ].map((item) => (
            <button
              key={item.key}
              className={`filter-btn ${activeFilter === item.key ? "active" : ""}`}
              onClick={() => setActiveFilter(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Database Info Bar for user */}
        <div className="admin-toolbar">
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <FolderKanban size={16} style={{ color: "var(--orange)" }} />
            <p>
              Displaying <b>{filteredProjects.length}</b> active projects from <code>data/portfolio.json</code>.
              Local media assets can be stored in <code>public/images/portfolio/</code>.
            </p>
          </div>
          <button
            onClick={() => setIsAddProjectOpen(true)}
            style={{
              background: "none",
              border: "none",
              color: "var(--orange)",
              fontSize: "12px",
              cursor: "pointer",
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: "4px"
            }}
          >
            <Plus size={14} /> Add Project
          </button>
        </div>

        {/* Portfolio Grid */}
        <div className="project-grid">
          {filteredProjects.map((project, i) => (
            <motion.article
              className="project-card shimmer-card"
              key={project.id || project.no}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 6) * 0.08, duration: 0.3 }}
              onClick={() => setSelectedProject(project)}
            >
              <div
                className="project-image"
                style={{
                  backgroundImage: `url("${project.image}"), url("/images/portfolio/placeholder.svg")`
                }}
              >
                <span className="project-number">{project.no} / {portfolioItems.length.toString().padStart(2, "0")}</span>
                <span className="project-arrow"><ArrowUpRightIcon /></span>
              </div>
              <div className="project-body">
                <div className="project-body-top">
                  <div>
                    <h3>{project.title}</h3>
                    <div className="project-category">{project.category}</div>
                  </div>
                  <span className="project-year">{project.year}</span>
                </div>
                <p className="project-summary">{project.summary}</p>
                {project.tags && project.tags.length > 0 && (
                  <div className="tech-pills">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span className="tech-pill" key={tag}>{tag}</span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="tech-pill">+{project.tags.length - 3}</span>
                    )}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* FERNOVA Digital Ecosystem Section */}
      <section className="fernova-section" id="fernova">
        <div className="section-shell fernova-inner">
          {/* Header Block: About FERNOVA */}
          <div className="fernova-header-block">
            <div className="fernova-copy">
              <div className="fernova-badge-row">
                <span className="fernova-tag-pill">
                  <span className="meta-pulse" /> FERNOVA — EST. 2025
                </span>
                <span className="fernova-tag-pill orange">
                  IDEAS • CRAFT • EVOLVE
                </span>
              </div>

              <div className="fernova-title" style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <FernovaLogo size={56} />
                <div>
                  <h2 style={{ margin: 0 }}>
                    More Than a Studio,<br />
                    <span className="gradient-fernova">A Space for Continuous Evolution.</span>
                  </h2>
                </div>
              </div>

              <div className="fernova-quote-box">
                &ldquo;Your Ideas Today, A Brighter Tomorrow.&rdquo;
                <span>One Name, Infinite Possibilities.</span>
              </div>

              <p className="fernova-body-copy">
                <strong>FERNOVA</strong> is a unified digital ecosystem providing end-to-end creative and engineering solutions: bespoke web and app architecture, digital modules, UI/UX systems, post-production multimedia, live event management, and scalable commerce.
              </p>
              <p className="fernova-body-copy" style={{ marginTop: "-8px" }}>
                Powered by seasoned craftsmanship, creative intuition, and forward-looking innovation, FERNOVA delivers tangible, high-value impact for ambitious individuals and visionary enterprises.
              </p>

              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "18px" }}>
                <a href="#services" className="button">
                  Explore 9 Core Services <ArrowRight size={16} />
                </a>
                <a href="#store" className="button button-outline">
                  <ShoppingBag size={15} /> Visit Digital Store
                </a>
              </div>
            </div>

            {/* Brand Philosophy Box (Filosofi Logo) */}
            <div className="philosophy-section">
              {/* Official Brand Logo Display */}
              <div style={{ marginBottom: "16px", padding: "12px", background: "rgba(10, 16, 30, 0.65)", borderRadius: "12px", border: "1px solid rgba(59, 130, 246, 0.2)", textAlign: "center" }}>
                <img
                  src="/images/fernova/fernova_logo_full.png"
                  alt="FERNOVA Official Brand Identity"
                  style={{
                    maxHeight: "120px",
                    width: "auto",
                    margin: "0 auto",
                    objectFit: "contain",
                    borderRadius: "8px",
                    filter: "drop-shadow(0 4px 16px rgba(59, 130, 246, 0.35))",
                  }}
                />
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
                <span className="kicker" style={{ color: "#3B82F6", fontSize: "10px" }}>OFFICIAL IDENTITY PHILOSOPHY</span>
                <span style={{ fontSize: "10px", color: "#60A5FA", fontFamily: "'Space Grotesk', monospace" }}>BRAND CORE</span>
              </div>
              <div className="philosophy-grid">
                {logoPhilosophy.map((item) => (
                  <div className="philosophy-card" key={item.title}>
                    <h5>
                      <span style={{ color: item.color }}>✦</span> {item.title}
                    </h5>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>

              {/* Color Palette (Palet Warna) */}
              <div className="brand-palette-section" style={{ marginTop: "18px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className="kicker" style={{ fontSize: "9px", color: "#FF8A3D" }}>OFFICIAL COLOR PALETTE</span>
                  <span style={{ fontSize: "9px", color: "#64748B", fontFamily: "monospace" }}>HEX PALETTE</span>
                </div>
                <div className="palette-swatches">
                  {brandPalette.map((col) => (
                    <div className="palette-chip" key={col.name}>
                      <span className="chip-color" style={{ backgroundColor: col.bg }} />
                      <span className="chip-name">{col.name}</span>
                      <span className="chip-hex">{col.hex}</span>
                      <span className="chip-desc">{col.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 9 Core Services (Layanan Utama) Grid */}
          <div className="fernova-services-section" id="services">
            <div className="services-heading-bar">
              <div>
                <span className="kicker" style={{ color: "#FF8A3D" }}>FERNOVA CORE CAPABILITIES</span>
                <h3>Comprehensive Digital Ecosystem Solutions</h3>
              </div>
              <span style={{ fontSize: "11px", color: "#94A3B8" }}>
                09 Integrated Disciplines Ready for Collaboration
              </span>
            </div>

            <div className="fernova-services-grid">
              {services.map(({ icon: Icon, title, desc, index, tag, accent }) => (
                <motion.div
                  className={`service-card ${accent === "orange" ? "orange-tint" : ""}`}
                  key={title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <div>
                    <div className="service-card-top">
                      <div className="service-icon-box">
                        <Icon size={20} />
                      </div>
                      <span className="service-index-tag">{index} // {tag}</span>
                    </div>
                    <h4>{title}</h4>
                    <p>{desc}</p>
                  </div>
                  <div style={{ marginTop: "16px", paddingTop: "12px", borderTop: "1px solid rgba(255, 255, 255, 0.06)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "10px", color: accent === "orange" ? "#FF8A3D" : "#60A5FA", fontWeight: 600 }}>FERNOVA SOLUTION</span>
                    <ArrowUpRightIcon />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom Official Category Ribbon */}
          <div className="category-ribbon">
            <span>WEBSITE &bull; DIGITAL PRODUCT &bull; CREATIVE MEDIA &bull; EVENT ORGANIZER &bull; DIGITAL MARKETPLACE &bull; AND MORE</span>
            <strong>&ldquo;One Name, Infinite Possibilities.&rdquo;</strong>
          </div>
        </div>
      </section>

      {/* FERNOVA Store & Products Database */}
      <section className="section-shell section-block store-section" id="store">
        <div className="section-heading">
          <div>
            <span className="kicker">03 / THE DIGITAL STORE &amp; DATABASE</span>
            <h2>Useful things.<br /><span className="muted">Made with intent.</span></h2>
          </div>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <button
              className="button button-small"
              onClick={() => setIsAddProductOpen(true)}
              title="Add new product to catalog and database"
            >
              <Plus size={14} /> Add Product
            </button>
            <span className="store-note" style={{ marginLeft: "6px" }}>
              <ShoppingBag size={17} /> {products.length} PRODUCTS IN CATALOG
            </span>
          </div>
        </div>

        {/* Database info banner */}
        <div className="admin-toolbar">
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <ShieldCheck size={16} style={{ color: "var(--orange)" }} />
            <p>
              Active Product Database: <code>data/products.json</code>. Product media stored in <code>public/images/products/</code>.
            </p>
          </div>
          <button
            onClick={() => setIsAddProductOpen(true)}
            style={{
              background: "none",
              border: "none",
              color: "var(--orange)",
              fontSize: "12px",
              cursor: "pointer",
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: "4px"
            }}
          >
            <Plus size={14} /> + New Product
          </button>
        </div>

        {/* Product Grid */}
        <div className="product-grid">
          {products.map((product, i) => (
            <motion.article
              className="product-card shimmer-card"
              key={product.id || product.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 6) * 0.08, duration: 0.3 }}
            >
              <div
                className="product-image"
                style={{
                  backgroundImage: `url("${product.image}"), url("/images/products/placeholder.svg")`
                }}
              >
                <span className={`product-status-tag status-${product.status || "available"}`}>
                  {product.status === "available" ? "Ready" : product.status === "coming_soon" ? "Coming Soon" : "Pre-Order"}
                </span>
              </div>

              <div className="product-content">
                <div className="product-header-row">
                  <div>
                    <h3>{product.name}</h3>
                    <div className="product-type">{product.type}</div>
                  </div>
                  <span className="product-price">{product.price}</span>
                </div>

                <p className="product-desc">{product.description}</p>

                {product.features && product.features.length > 0 && (
                  <ul className="product-features-list">
                    {product.features.map((feat, idx) => (
                      <li key={idx}>
                        <Check size={13} /> <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="product-card-footer">
                  <a
                    href={product.link || "https://wa.me/6281234567890"}
                    target="_blank"
                    rel="noreferrer"
                    className="button button-small"
                    style={{ flex: 1 }}
                  >
                    {product.status === "available" ? "Order / Buy Now" : "Pre-Order Inquiry"} <ArrowRight size={13} />
                  </a>
                  <button
                    className="btn-delete-item"
                    onClick={() => handleDeleteProduct(product.id, product.name)}
                    title="Delete product from database"
                    aria-label="Delete product"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="store-disclaimer">
          This digital catalog synchronizes with the local database. You can add, inspect, or manage items directly through this interface or via <code>data/products.json</code>.
        </p>
      </section>

      {/* Contact Section */}
      <section className="contact-section section-shell" id="contact">
        <div>
          <span className="kicker">04 / HAVE SOMETHING IN MIND?</span>
          <h2>Let&apos;s make<br /><span className="orange">it happen.</span></h2>
          <p>Have a project, collaboration, or idea? I&apos;d love to hear about it.</p>
        </div>
        <div className="contact-actions">
          <a className="button" href="https://wa.me/6281234567890" target="_blank" rel="noreferrer">
            Chat on WhatsApp <ArrowRight size={16} />
          </a>
          <a className="button button-outline" href="mailto:hello@fernova.id">
            <Mail size={16} /> Send an email
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer section-shell">
        <a href="#home" className="brand-lockup-clean" aria-label="FERNOVA home">
          <FernovaLogo variant="horizontal" size={36} glow={false} />
        </a>
        <div style={{ textAlign: "center" }}>
          <p style={{ margin: 0, fontWeight: 700, color: "#fff", fontSize: "12px" }}>&ldquo;Your Ideas Today, A Brighter Tomorrow.&rdquo;</p>
          <small style={{ color: "#94A3B8", display: "block", marginTop: "4px", fontSize: "9.5px" }}>
            Ferdinand Leandro (费迪南 · 莱安德罗) — Founder &amp; Creative Director of FERNOVA
          </small>
        </div>
        <div className="social-links">
          <a href="https://instagram.com/" aria-label="Instagram"><Instagram size={17} /></a>
          <a href="mailto:hello@fernova.id" aria-label="Email"><Mail size={17} /></a>
        </div>
        <small>© {new Date().getFullYear()} FERNOVA Digital Ecosystem. &ldquo;One Name, Infinite Possibilities.&rdquo; All rights reserved.</small>
      </footer>
    </main>
  );
}

function ArrowUpRightIcon() {
  return <ArrowDownRight className="diagonal-arrow" size={17} />;
}
