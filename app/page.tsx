"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight, ArrowRight, BriefcaseBusiness, CalendarDays, Code2,
  Instagram, Layers3, Mail, Menu, Play, ShoppingBag, Video, X,
  Plus, Trash2, ExternalLink, Check, FolderKanban, ShieldCheck,
  BookOpen, Palette, Gamepad2, Sparkles, Globe, Repeat
} from "lucide-react";
import ProjectModal from "@/components/ProjectModal";
import AddProjectModal from "@/components/AddProjectModal";
import AddProductModal from "@/components/AddProductModal";
import Toast from "@/components/Toast";
import FernovaLogo from "@/components/FernovaLogo";
import WebsiteBuilderModal from "@/components/WebsiteBuilderModal";
import initialProductsData from "@/data/products.json";
import initialPortfolioData from "@/data/portfolio.json";
import { Product, PortfolioItem } from "@/lib/types";

// Layanan Utama dari Brand Identity Resmi FERNOVA
const services = [
  {
    icon: Code2,
    title: "Website Development",
    desc: "Pembuatan website modern, landing page, sistem web app, dan arsitektur digital berkinerja tinggi.",
    index: "01",
    tag: "Tech & Code",
    accent: "blue"
  },
  {
    icon: BookOpen,
    title: "Modul Digital",
    desc: "Penyusunan modul pembelajaran, materi kurikulum digital, dokumentasi teknis, dan e-book siap pakai.",
    index: "02",
    tag: "Education",
    accent: "orange"
  },
  {
    icon: Palette,
    title: "Desain & Editing",
    desc: "Visual identity, brand guidelines, desain grafis, editing foto profesional, dan UI/UX presentation.",
    index: "03",
    tag: "Creative",
    accent: "blue"
  },
  {
    icon: Video,
    title: "Multimedia & Bumper",
    desc: "Produksi video sinematik, bumper opening/closing, motion graphics, 3D CGI visuals, dan sound design.",
    index: "04",
    tag: "Audiovisual",
    accent: "orange"
  },
  {
    icon: CalendarDays,
    title: "Event Organizer",
    desc: "Konsep tata panggung, visual LED mapping, technical rider, rundown teknis, dan live show direction.",
    index: "05",
    tag: "Live Event",
    accent: "blue"
  },
  {
    icon: ShoppingBag,
    title: "Produk Digital",
    desc: "Template website siap pakai, UI kit, source code pilihan, preset kreatif, dan aset digital berlisensi.",
    index: "06",
    tag: "Marketplace",
    accent: "orange"
  },
  {
    icon: Gamepad2,
    title: "Top Up & Game Service",
    desc: "Layanan kebutuhan game, voucher digital, dan solusi gaming terpercaya dengan proses cepat & aman.",
    index: "07",
    tag: "Gaming",
    accent: "blue"
  },
  {
    icon: ShieldCheck,
    title: "Jual Beli Akun, dll.",
    desc: "Transaksi akun digital, marketplace creator, dan aset digital terverifikasi dengan proteksi keamanan penuh.",
    index: "08",
    tag: "Secured",
    accent: "orange"
  },
  {
    icon: Sparkles,
    title: "Dan Banyak Lainnya",
    desc: "Konsultasi inovasi digital, solusi custom berbasis kebutuhan spesifik, dan pengembangan ekosistem kreatif.",
    index: "09",
    tag: "Ecosystem",
    accent: "blue"
  }
];

// Filosofi Logo dari Brand Identity Resmi FERNOVA
const logoPhilosophy = [
  {
    title: "Huruf F",
    desc: "Melambangkan identitas, fondasi yang kuat, dan arah yang jelas.",
    color: "#3B82F6"
  },
  {
    title: "Daun / Sayap",
    desc: "Pertumbuhan, perkembangan, dan kebebasan untuk berkreasi.",
    color: "#60A5FA"
  },
  {
    title: "Arah ke Depan",
    desc: "Semangat, energi, peluang baru, dan keberanian untuk melangkah.",
    color: "#FF8A3D"
  },
  {
    title: "Bintang Inovasi",
    desc: "Visi besar, inovasi berkelanjutan, dan dampak positif untuk banyak orang.",
    color: "#38BDF8"
  }
];

// Palet Warna Resmi FERNOVA
const brandPalette = [
  { name: "Midnight Blue", hex: "#0B1F44", desc: "Profesional • Kepercayaan • Stabilitas", bg: "#0B1F44" },
  { name: "Nova Blue", hex: "#3B82F6", desc: "Inovasi • Teknologi • Kreativitas", bg: "#3B82F6" },
  { name: "Soft Orange", hex: "#FF8A3D", desc: "Energi • Semangat • Peluang Baru", bg: "#FF8A3D" },
  { name: "Light Gray", hex: "#E5E7EB", desc: "Keseimbangan • Modern • Fleksibilitas", bg: "#E5E7EB" },
  { name: "Charcoal", hex: "#1F2937", desc: "Kekuatan • Elegan • Serius", bg: "#1F2937" }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>(initialPortfolioData as PortfolioItem[]);
  const [products, setProducts] = useState<Product[]>(initialProductsData as Product[]);
  const [activeFilter, setActiveFilter] = useState<string>("all");
  
  // Modals
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [isAddProjectOpen, setIsAddProjectOpen] = useState(false);
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);
  const [quickBuilderName, setQuickBuilderName] = useState("");
  const [quickBuilderCategory, setQuickBuilderCategory] = useState("developer");
  
  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const nav = [
    ["Home", "#home"],
    ["⚡ Buat Website", "#web-builder"],
    ["Portfolio", "#portfolio"],
    ["FERNOVA", "#fernova"],
    ["Store", "#store"],
    ["Contact", "#contact"]
  ];

  const filteredProjects = portfolioItems.filter((project) => {
    if (activeFilter === "all") return true;
    return project.discipline === activeFilter;
  });

  const handleProjectAdded = (newProject: PortfolioItem) => {
    setPortfolioItems((prev) => [newProject, ...prev]);
    setToastMessage(`Proyek "${newProject.title}" berhasil ditambahkan ke database!`);
  };

  const handleProductAdded = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
    setToastMessage(`Produk "${newProduct.name}" berhasil ditambahkan ke toko FERNOVA!`);
  };

  const handleDeleteProduct = async (id: string, name: string) => {
    if (!confirm(`Hapus produk "${name}" dari database?`)) return;
    try {
      const res = await fetch(`/api/products?id=${id}`, { method: "DELETE" });
      const json = await res.json();
      if (json.success) {
        setProducts((prev) => prev.filter((p) => p.id !== id));
        setToastMessage(`Produk "${name}" telah dihapus.`);
      } else {
        alert(json.error || "Gagal menghapus produk");
      }
    } catch {
      alert("Terjadi kesalahan saat menghapus");
    }
  };

  return (
    <main>
      {/* Toast Notification */}
      {toastMessage && (
        <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
      )}

      {/* FERNOVA 1-Click Website Builder Studio Modal */}
      <WebsiteBuilderModal
        isOpen={isBuilderOpen}
        onClose={() => setIsBuilderOpen(false)}
        initialData={quickBuilderName.trim() ? { name: quickBuilderName.trim() } : undefined}
      />

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Add Project to Database Modal */}
      <AddProjectModal
        isOpen={isAddProjectOpen}
        onClose={() => setIsAddProjectOpen(false)}
        onProjectAdded={handleProjectAdded}
      />

      {/* Add Product to Database Modal */}
      <AddProductModal
        isOpen={isAddProductOpen}
        onClose={() => setIsAddProductOpen(false)}
        onProductAdded={handleProductAdded}
      />

      {/* Header */}
      <header className="site-header">
        <a href="#home" className="brand-lockup" aria-label="FERNOVA home">
          <FernovaLogo size={36} />
          <div className="brand-text-col">
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span className="brand-name font-bold tracking-wider" style={{ letterSpacing: "1.5px" }}>
                FERNOV<span style={{ color: "#FF8A3D", position: "relative", display: "inline-block" }}>
                  <span style={{ fontSize: "16px", lineHeight: 1 }}>∧</span>
                  <span style={{ position: "absolute", left: "50%", bottom: "0px", transform: "translateX(-50%)", fontSize: "7px", color: "#FF8A3D", lineHeight: 1 }}>✦</span>
                </span>
              </span>
              <span style={{ fontSize: "8.5px", color: "#60A5FA", background: "rgba(59, 130, 246, 0.15)", padding: "1px 5px", borderRadius: "4px", fontWeight: 700, letterSpacing: "1px" }}>EST. 2025</span>
            </div>
            <span className="brand-chinese-sub" style={{ fontSize: "8px", letterSpacing: "1.8px", color: "#93C5FD" }}>IDEAS • CRAFT • EVOLVE</span>
          </div>
          <span className="brand-divider" />
          <span className="brand-caption" style={{ color: "#FF8A3D" }}>SATU NAMA, BANYAK KEMUNGKINAN</span>
        </a>

        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <button
            type="button"
            onClick={() => setIsBuilderOpen(true)}
            className="button button-small header-builder-btn"
            title="Buat website pribadi instan dalam 1 klik"
          >
            <Sparkles size={13} /> Buat Website 1-Klik
          </button>
          <a className="button button-small header-cta" href="#contact">
            Let&apos;s Talk <ArrowRight size={15} />
          </a>
        </div>
      </header>

      {/* Hero Section - Cinematic Editorial Poster Layout */}
      <section className="hero-poster-section section-shell" id="home">
        {/* Giant Layered Backdrop Typography ("PORTOFOLIO") */}
        <div className="poster-giant-backdrop" aria-hidden="true">
          <span className="poster-backdrop-text">PORTOFOLIO</span>
        </div>

        {/* Ambient Crimson Cyber Halo */}
        <div className="poster-ambient-glow" aria-hidden="true" />

        {/* Top Poster Meta Header Bar */}
        <div className="poster-meta-header">
          <div className="poster-meta-tag">
            <span className="meta-pulse" />
            <span>SYS.LIVE // FERNOVA DIGITAL ECOSYSTEM • EST. 2025</span>
          </div>
          <div className="poster-meta-chinese">
            <span>费迪南 · 个人官方作品集</span>
          </div>
          <div className="poster-meta-loc">
            <span>JAKARTA, ID [ 06° 12′ S / 106° 49′ E ]</span>
          </div>
        </div>

        {/* Poster Stage */}
        <div className="poster-stage">
          {/* Left Wing: Bio, Title & Actions */}
          <div className="poster-wing wing-left">
            <div className="poster-kicker">
              <span className="kicker-line" style={{ background: "#FF8A3D" }} />
              <span style={{ color: "#FF8A3D" }}>IDEAS • CRAFT • EVOLVE</span>
            </div>

            <h2 className="poster-intro-heading">
              Your Ideas Today, <br />
              <span className="gradient-highlight">A Brighter Tomorrow.</span>
            </h2>

            <p className="poster-lead">
              Kreator Multimedia, Pengembang Web, dan Produser Acara yang memadukan teknologi modern dan seni visual ke dalam ekosistem digital <strong>FERNOVA</strong>.
            </p>

            <div className="poster-bilingual-pill">
              <span className="pill-flag">🇮🇩</span>
              <span className="pill-name">Ferdinand Leandro</span>
              <span className="pill-sep">•</span>
              <span className="pill-hanzi">费迪南 · 莱安德罗</span>
            </div>

            <div className="poster-actions-left">
              <button
                type="button"
                onClick={() => setIsBuilderOpen(true)}
                className="button"
                style={{
                  background: "linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)",
                  boxShadow: "0 8px 25px rgba(59, 130, 246, 0.4)",
                  borderColor: "rgba(59, 130, 246, 0.8)",
                  color: "#ffffff",
                  fontWeight: 700
                }}
              >
                <Sparkles size={15} /> Buat Website 1-Klik <ArrowRight size={16} />
              </button>
              <a className="button button-outline" href="#portfolio">
                <Play size={14} fill="currentColor" /> Lihat Karya
              </a>
              <a className="button button-outline" href="#fernova">
                <span className="mini-f" style={{ color: "#FF8A3D" }}>F</span> Ekosistem FERNOVA
              </a>
            </div>
          </div>

          {/* Center Column: Dramatic Cinematic Portrait Card */}
          <motion.div
            className="poster-card"
            initial={{ opacity: 0, y: 25, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Tech Corner Brackets */}
            <span className="corner-bracket cb-tl" />
            <span className="corner-bracket cb-tr" />
            <span className="corner-bracket cb-bl" />
            <span className="corner-bracket cb-br" />

            {/* Glowing Backlight Ring */}
            <div className="card-crimson-halo" />

            {/* Image Container with Ferdinand's Dual Photos (Hover Crossfade + Color Blend) */}
            <div className="poster-img-wrapper group">
              <img
                src="/images/avatar/ferdinand.jpg"
                alt="Ferdinand Leandro - Founder of FERNOVA"
                className="poster-portrait-img primary"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/images/portfolio/placeholder.svg";
                }}
              />
              <img
                src="/images/avatar/ferdinand_red.jpg"
                alt="Ferdinand Leandro - Red Studio Atmosphere"
                className="poster-portrait-img secondary"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/images/avatar/ferdinand.jpg";
                }}
              />
              <div className="poster-blend-layer" />
              <div className="poster-vignette" />
            </div>

            {/* Top HUD Badges */}
            <div className="poster-hud-top">
              <div className="hud-status">
                <span className="hud-rec-dot" />
                <span>REC // HOVER POSE</span>
              </div>
              <div className="hud-code">
                <span>FERNOVA-01 // FL-2025</span>
              </div>
            </div>

            {/* Floating Cyber Tags */}
            <div className="poster-tag tag-top-right">
              <Code2 size={13} />
              <span>Fullstack Dev</span>
            </div>
            <div className="poster-tag tag-mid-left">
              <Video size={13} />
              <span>Multimedia</span>
            </div>

            {/* Dramatic Editorial Nameplate Banner */}
            <div className="poster-nameplate">
              <div className="nameplate-eyebrow">
                <span className="accent-bar" style={{ background: "#FF8A3D" }} />
                <span>FOUNDER &amp; OWNER OF FERNOVA</span>
              </div>
              <h1 className="nameplate-title">
                FERDINAND LEANDRO
              </h1>
              <div className="nameplate-chinese-row">
                <span className="chinese-hanzi">费迪南 · 莱安德罗</span>
                <span className="nameplate-year">EST. 2025 // CREATIVE STUDIO</span>
              </div>
            </div>
          </motion.div>

          {/* Right Wing: Stats & Collaboration */}
          <div className="poster-wing wing-right">
            <div className="poster-stat-card">
              <div className="stat-num">{portfolioItems.length}<span>+</span></div>
              <div className="stat-label">Proyek Portofolio Terkurasi</div>
              <p className="stat-desc">Produksi video, web apps, desain visual &amp; branding digital.</p>
            </div>

            <div className="poster-stat-card">
              <div className="stat-num">{products.length}<span>+</span></div>
              <div className="stat-label">Produk Digital &amp; Solusi</div>
              <p className="stat-desc">Karya digital kreatif siap pakai dari FERNOVA Studio.</p>
            </div>

            <div className="poster-stat-card highlight">
              <div className="stat-num">09<span>/9</span></div>
              <div className="stat-label">Layanan Ekosistem Digital</div>
              <div className="stat-tags">
                <span>Web Dev</span>
                <span>Modul</span>
                <span>Desain</span>
                <span>Video</span>
                <span>Event EO</span>
                <span>Gaming</span>
              </div>
            </div>

            <a className="button button-small poster-talk-cta" href="#contact">
              Mulai Kolaborasi <ArrowRight size={14} />
            </a>
          </div>
        </div>

        {/* Bottom Scroll Prompt Bar */}
        <div className="poster-bottom-bar">
          <div className="scroll-indicator">
            <ArrowDownRight size={15} />
            <span>SCROLL TO EXPLORE ARCHIVE</span>
          </div>
          <div className="poster-sub-note">
            <span>WEBSITE • DIGITAL PRODUCT • CREATIVE MEDIA • EVENT ORGANIZER • MARKETPLACE</span>
          </div>
        </div>
      </section>

      {/* Infinite Animated Cyber Marquee Ticker */}
      <div className="marquee-container" aria-hidden="true">
        <div className="marquee-content">
          {[1, 2].map((k) => (
            <div key={k} style={{ display: "flex", gap: "36px" }}>
              <span className="marquee-item"><span className="spark">✦</span> FERNOVA DIGITAL ECOSYSTEM</span>
              <span className="marquee-item"><span className="spark">✦</span> YOUR IDEAS TODAY, A BRIGHTER TOMORROW</span>
              <span className="marquee-item"><span className="spark">✦</span> IDEAS • CRAFT • EVOLVE</span>
              <span className="marquee-item"><span className="spark">✦</span> SATU NAMA, BANYAK KEMUNGKINAN</span>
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
              src="/images/avatar/ferdinand.jpg"
              alt="Ferdinand Leandro"
              className="dossier-img-primary"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/images/portfolio/placeholder.svg";
              }}
            />
            <img
              src="/images/avatar/ferdinand_red.jpg"
              alt="Ferdinand Leandro - Red Studio Pose"
              className="dossier-img-secondary"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/images/avatar/ferdinand.jpg";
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
              <span className="kicker">IDENTITY // 个人档案</span>
              <h3>Ferdinand Leandro</h3>
              <div className="dossier-chinese">费迪南 · 莱安德罗</div>
              <p className="dossier-bio">
                Memadukan <b>rekayasa teknologi, estetika visual 3D, dan manajemen panggung</b> untuk mengubah ide abstrak menjadi karya digital yang berdaya sentuh tinggi. Bergerak di persimpangan antara kode modern dan produksi kreatif.
              </p>

              <div className="tech-pills" style={{ marginTop: "14px" }}>
                {["Next.js 14", "React Three Fiber", "TypeScript", "Tailwind CSS", "DaVinci Resolve", "Blender 3D", "Event Production"].map((t) => (
                  <span className="tech-pill" key={t}>{t}</span>
                ))}
              </div>
            </div>

            <div className="dossier-grid">
              <div className="dossier-stat-item">
                <span>Disiplin Utama</span>
                <strong>Fullstack & 3D</strong>
              </div>
              <div className="dossier-stat-item">
                <span>Peran &amp; Studio</span>
                <strong>Founder &amp; Creative Director</strong>
              </div>
              <div className="dossier-stat-item">
                <span>Lokasi Operasional</span>
                <strong>Indonesia 🇮🇩</strong>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Flagship Feature: FERNOVA 1-Click Personal Website Generator */}
      <section className="web-builder-section" id="web-builder">
        <div className="section-shell web-builder-grid">
          {/* Left Column: Value Proposition & Information */}
          <div>
            <div className="eyebrow" style={{ borderColor: "rgba(59, 130, 246, 0.4)", background: "rgba(59, 130, 246, 0.08)", color: "#93c5fd" }}>
              <span className="eyebrow-dot" style={{ background: "#3b82f6", boxShadow: "0 0 12px #3b82f6" }} />
              LAYANAN UTAMA FERNOVA <span className="eyebrow-cross">×</span> 1-CLICK WEB STUDIO
            </div>

            <h2 style={{ fontSize: "clamp(34px, 4.2vw, 54px)", fontWeight: 800, lineHeight: 1.05, margin: "20px 0 16px", color: "#fff", letterSpacing: "-1.5px" }}>
              Buat Website Pribadi Anda <br />
              <span className="gradient-highlight" style={{ background: "linear-gradient(110deg, #3b82f6 0%, #60a5fa 35%, #ff8a3d 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Hanya Dalam 1 Klik.
              </span>
            </h2>

            <p style={{ color: "#94a3b8", fontSize: "14px", lineHeight: 1.8, maxWidth: "520px", margin: "0 0 24px" }}>
              Layanan unggulan FERNOVA menghadirkan studio web cerdas. Cukup pilih kategori profesi Anda, masukkan nama, dan dapatkan website pribadi profesional berdesain responsif yang dapat Anda kustomisasi langsung serta diunduh secara gratis.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "30px" }}>
              <span className="builder-feature-pill">
                <Check size={14} /> 100% Bebas Kustomisasi
              </span>
              <span className="builder-feature-pill">
                <Check size={14} /> Pratinjau Real-Time (HP &amp; Laptop)
              </span>
              <span className="builder-feature-pill">
                <Check size={14} /> Unduh File HTML Mandiri
              </span>
              <span className="builder-feature-pill">
                <Check size={14} /> Siap Deploy / Custom Domain
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
              <button
                type="button"
                onClick={() => setIsBuilderOpen(true)}
                className="button"
                style={{
                  background: "linear-gradient(135deg, #FF8A3D 0%, #FF6A1A 100%)",
                  boxShadow: "0 8px 28px rgba(255, 138, 61, 0.35)",
                  borderColor: "rgba(255, 138, 61, 0.8)",
                  color: "#0b1f44",
                  fontWeight: 800
                }}
              >
                <Sparkles size={16} /> Buka Studio Builder Lengkap <ArrowRight size={16} />
              </button>
              <a href="#services" className="button button-outline" style={{ fontSize: "12px" }}>
                Pelajari 9 Layanan Web
              </a>
            </div>
          </div>

          {/* Right Column: Quick Interactive 1-Click Generator Box */}
          <div className="quick-generator-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <div>
                <span style={{ fontSize: "9.5px", color: "#60A5FA", fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase" }}>
                  INTERACTIVE QUICK WIDGET
                </span>
                <h3 style={{ margin: "4px 0 0", fontSize: "18px", color: "#fff", fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif" }}>
                  Generate Website Instan
                </h3>
              </div>
              <span style={{ padding: "4px 10px", borderRadius: "20px", background: "rgba(59, 130, 246, 0.15)", border: "1px solid rgba(59, 130, 246, 0.3)", color: "#93c5fd", fontSize: "10px", fontWeight: 700 }}>
                GRATIS // INSTAN
              </span>
            </div>

            {/* Step 1: Pick Category */}
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", fontSize: "11px", color: "#94a3b8", marginBottom: "8px", fontWeight: 600 }}>
                1. Pilih Kategori Profesi Anda:
              </label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8px" }}>
                {[
                  { id: "developer", label: "💻 Developer", sub: "Web & Software" },
                  { id: "designer", label: "🎨 UI/UX Designer", sub: "Creative & Brand" },
                  { id: "creator", label: "🎥 Content Creator", sub: "Video & Media" },
                  { id: "business", label: "💼 Bisnis / Owner", sub: "Konsultan & Toko" }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setQuickBuilderCategory(item.id)}
                    style={{
                      padding: "10px 12px",
                      borderRadius: "10px",
                      textAlign: "left",
                      cursor: "pointer",
                      border: quickBuilderCategory === item.id ? "1px solid #3b82f6" : "1px solid rgba(255, 255, 255, 0.08)",
                      background: quickBuilderCategory === item.id ? "rgba(59, 130, 246, 0.18)" : "rgba(255, 255, 255, 0.02)",
                      transition: "all 0.2s ease"
                    }}
                  >
                    <div style={{ fontSize: "12px", fontWeight: 700, color: quickBuilderCategory === item.id ? "#fff" : "#cbd5e1" }}>
                      {item.label}
                    </div>
                    <div style={{ fontSize: "9.5px", color: "#64748b" }}>{item.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Name Input */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", fontSize: "11px", color: "#94a3b8", marginBottom: "8px", fontWeight: 600 }}>
                2. Masukkan Nama Lengkap Anda:
              </label>
              <input
                type="text"
                value={quickBuilderName}
                onChange={(e) => setQuickBuilderName(e.target.value)}
                placeholder="Contoh: Ferdinand Leandro / Nama Anda..."
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  borderRadius: "10px",
                  background: "#060b17",
                  border: "1px solid rgba(59, 130, 246, 0.3)",
                  color: "#ffffff",
                  fontSize: "13px",
                  outline: "none"
                }}
              />
            </div>

            {/* Step 3: Big 1-Click Launch Button */}
            <button
              type="button"
              onClick={() => setIsBuilderOpen(true)}
              style={{
                width: "100%",
                padding: "15px",
                borderRadius: "12px",
                background: "linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)",
                border: "1px solid rgba(59, 130, 246, 0.8)",
                color: "#ffffff",
                fontSize: "13px",
                fontWeight: 800,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "9px",
                boxShadow: "0 10px 30px rgba(59, 130, 246, 0.35)",
                transition: "transform 0.2s, box-shadow 0.2s"
              }}
            >
              <Sparkles size={17} /> ⚡ Generate Website Saya Sekarang (1-Click)
            </button>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "14px", fontSize: "10px", color: "#64748b" }}>
              <span>✓ Langsung Jadi &bull; Bebas Kustomisasi</span>
              <span>✓ Powered by FERNOVA Web Studio</span>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="section-shell section-block" id="portfolio">
        <div className="section-heading">
          <div>
            <span className="kicker">01 / SELECTED WORK & ARCHIVE</span>
            <h2>Ideas made<br /><span className="muted">tangible.</span></h2>
          </div>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <button
              className="button button-small button-outline"
              onClick={() => setIsAddProjectOpen(true)}
              title="Tambah proyek baru ke database portofolio"
            >
              <Plus size={14} /> Tambah Portofolio
            </button>
            <a href="#contact" className="text-link" style={{ marginLeft: "10px" }}>
              Discuss a project <ArrowUpRightIcon />
            </a>
          </div>
        </div>

        {/* Category Filters */}
        <div className="filter-bar">
          {[
            { key: "all", label: "Semua Karya" },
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
              Menampilkan <b>{filteredProjects.length}</b> proyek aktif dari <code>data/portfolio.json</code>.
              File gambar lokal dapat ditaruh di folder <code>public/images/portfolio/</code>.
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
            <Plus size={14} /> Tambah Proyek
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
                    Lebih dari Sekadar Toko,<br />
                    <span className="gradient-fernova">Ini Adalah Ruang untuk Berkembang.</span>
                  </h2>
                </div>
              </div>

              <div className="fernova-quote-box">
                &ldquo;Your Ideas Today, A Brighter Tomorrow.&rdquo;
                <span>Satu Nama, Banyak Kemungkinan.</span>
              </div>

              <p className="fernova-body-copy">
                <strong>FERNOVA</strong> adalah ekosistem digital yang menghadirkan berbagai layanan dan produk, mulai dari pembuatan website, modul digital, desain, editing, multimedia, event organizer, hingga berbagai kebutuhan digital lainnya.
              </p>
              <p className="fernova-body-copy" style={{ marginTop: "-8px" }}>
                Dengan pengalaman, kreativitas, dan inovasi, FERNOVA hadir untuk menjadi solusi yang relevan, praktis, dan bernilai bagi setiap individu maupun bisnis.
              </p>

              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "18px" }}>
                <a href="#services" className="button">
                  Jelajahi 9 Layanan Utama <ArrowRight size={16} />
                </a>
                <a href="#store" className="button button-outline">
                  <ShoppingBag size={15} /> Kunjungi Toko Digital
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
                <span className="kicker" style={{ color: "#3B82F6", fontSize: "10px" }}>FILOSOFI IDENTITAS LOGO RESMI</span>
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
                  <span className="kicker" style={{ fontSize: "9px", color: "#FF8A3D" }}>PALET WARNA RESMI</span>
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
                <span className="kicker" style={{ color: "#FF8A3D" }}>LAYANAN UTAMA FERNOVA</span>
                <h3>Solusi Komprehensif Ekosistem Digital</h3>
              </div>
              <span style={{ fontSize: "11px", color: "#94A3B8" }}>
                09 Layanan Terintegrasi Siap Kolaborasi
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
            <strong>&ldquo;Satu Nama, Banyak Kemungkinan.&rdquo;</strong>
          </div>
        </div>
      </section>

      {/* FERNOVA Store & Products Database */}
      <section className="section-shell section-block store-section" id="store">
        <div className="section-heading">
          <div>
            <span className="kicker">03 / THE DIGITAL STORE & DATABASE</span>
            <h2>Useful things.<br /><span className="muted">Made with intent.</span></h2>
          </div>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <button
              className="button button-small"
              onClick={() => setIsAddProductOpen(true)}
              title="Tambah produk baru ke katalog dan database"
            >
              <Plus size={14} /> Tambah Produk Fernova
            </button>
            <span className="store-note" style={{ marginLeft: "6px" }}>
              <ShoppingBag size={17} /> {products.length} PRODUK TERSIMPAN
            </span>
          </div>
        </div>

        {/* Database info banner */}
        <div className="admin-toolbar">
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <ShieldCheck size={16} style={{ color: "var(--orange)" }} />
            <p>
              Database Produk aktif: <code>data/products.json</code>. File gambar produk disimpan di folder <code>public/images/products/</code>.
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
            <Plus size={14} /> + Produk Baru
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
                    {product.status === "available" ? "Pesan / Beli Sekarang" : "Hubungi Pre-Order"} <ArrowRight size={13} />
                  </a>
                  <button
                    className="btn-delete-item"
                    onClick={() => handleDeleteProduct(product.id, product.name)}
                    title="Hapus produk dari database"
                    aria-label="Hapus produk"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="store-disclaimer">
          Katalog ini tersinkronisasi otomatis dengan database backend. Anda dapat menambah, mengedit, atau menghapus item langsung dari web atau melalui file <code>data/products.json</code>.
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
        <a href="#home" className="brand-lockup">
          <FernovaLogo size={38} />
          <div className="brand-text-col">
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span className="brand-name font-bold tracking-wider">
                FERNOV<span style={{ color: "#FF8A3D", position: "relative", display: "inline-block" }}>
                  <span style={{ fontSize: "16px", lineHeight: 1 }}>∧</span>
                  <span style={{ position: "absolute", left: "50%", bottom: "0px", transform: "translateX(-50%)", fontSize: "7px", color: "#FF8A3D", lineHeight: 1 }}>✦</span>
                </span>
              </span>
              <span style={{ fontSize: "8.5px", color: "#60A5FA", background: "rgba(59, 130, 246, 0.15)", padding: "1px 5px", borderRadius: "4px", fontWeight: 700 }}>EST. 2025</span>
            </div>
            <span className="brand-chinese-sub" style={{ fontSize: "8px", color: "#93C5FD", letterSpacing: "1.5px" }}>IDEAS • CRAFT • EVOLVE</span>
          </div>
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
        <small>© {new Date().getFullYear()} FERNOVA Digital Ecosystem. &ldquo;Satu Nama, Banyak Kemungkinan.&rdquo; All rights reserved.</small>
      </footer>
    </main>
  );
}

function ArrowUpRightIcon() {
  return <ArrowDownRight className="diagonal-arrow" size={17} />;
}
