"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, Download, Copy, Share2, Sparkles, Check, Laptop, Smartphone,
  ExternalLink, Globe, Palette, User, Code, Layers, MessageSquare,
  ArrowRight, ShieldCheck, RefreshCw, Send
} from "lucide-react";
import FernovaLogo from "@/components/FernovaLogo";

export interface WebsiteData {
  name: string;
  title: string;
  bio: string;
  location: string;
  avatarUrl: string;
  theme: "nova-dark" | "cyber-red" | "clean-minimal" | "executive-navy";
  accentColor: string;
  services: string[];
  projects: { title: string; desc: string; tag: string }[];
  whatsapp: string;
  email: string;
  instagram: string;
  github: string;
}

interface WebsiteBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: Partial<WebsiteData>;
}

const presets: Record<string, WebsiteData> = {
  developer: {
    name: "Alex Pratama",
    title: "Fullstack Web & Mobile Developer",
    bio: "Membangun solusi digital modern berkinerja tinggi dengan arsitektur web terkini, clean code, dan pengalaman pengguna interaktif.",
    location: "Jakarta, Indonesia",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    theme: "nova-dark",
    accentColor: "#3B82F6",
    services: ["Web Development", "API & Cloud Architecture", "React & Next.js", "Mobile Apps"],
    projects: [
      { title: "SaaS Analytics Dashboard", desc: "Platform visualisasi metrik data real-time dengan latency rendah.", tag: "Next.js • TypeScript" },
      { title: "E-Commerce Digital Store", desc: "Aplikasi belanja online dengan checkout payment gateway instan.", tag: "Tailwind • Supabase" }
    ],
    whatsapp: "6281234567890",
    email: "alex@example.com",
    instagram: "alexpratama.dev",
    github: "alexpratama"
  },
  designer: {
    name: "Clara Salsabila",
    title: "UI/UX Designer & Creative Director",
    bio: "Membantu brand dan startup mentransformasikan ide kompleks menjadi desain visual elegan, intuitif, dan berdampak tinggi.",
    location: "Bandung, Indonesia",
    avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    theme: "executive-navy",
    accentColor: "#FF8A3D",
    services: ["UI/UX Mobile & Web", "Design System & Figma", "Brand Identity", "Design Presentation"],
    projects: [
      { title: "Fintech Mobile Banking App", desc: "Redesain menyeluruh pengalaman transfer uang dan investasi mikro.", tag: "Figma • Design System" },
      { title: "Brand Identity Lifestyle Studio", desc: "Panduan identitas visual lengkap dari logo, typography, hingga packaging.", tag: "Branding • Art Direction" }
    ],
    whatsapp: "6281234567891",
    email: "clara@example.com",
    instagram: "clara.design",
    github: ""
  },
  creator: {
    name: "Rian Aditya",
    title: "Content Creator & Multimedia Producer",
    bio: "Membuat video sinematik, visual storytelling, dan konten kreatif bernilai tinggi untuk audiens digital lintas platform.",
    location: "Surabaya, Indonesia",
    avatarUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
    theme: "cyber-red",
    accentColor: "#EF4444",
    services: ["Video Production", "Motion Graphics", "Content Strategy", "Commercial Ads"],
    projects: [
      { title: "Brand Launching Video Series", desc: "Video kampanye produk komersial dengan 1.2M+ total penayangan.", tag: "Premiere • After Effects" },
      { title: "Podcast Creative Setup & Motion", desc: "Desain visual studio podcast lengkap dengan animasi bumper dan lower thirds.", tag: "3D Motion • Sound Design" }
    ],
    whatsapp: "6281234567892",
    email: "rian@example.com",
    instagram: "rianaditya.content",
    github: ""
  },
  business: {
    name: "Hendrik Wijaya",
    title: "Entrepreneur & Digital Business Owner",
    bio: "Membimbing dan membangun lini bisnis berbasis teknologi, mengoptimalkan proses operasional, serta memperluas pasar digital.",
    location: "Semarang, Indonesia",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    theme: "clean-minimal",
    accentColor: "#10B981",
    services: ["Business Consulting", "Digital Marketing", "Operational Strategy", "E-Commerce Scalability"],
    projects: [
      { title: "Ekspansi Retail Omnichannel", desc: "Meningkatkan omzet bisnis 280% dalam 6 bulan melalui integrasi kanal online.", tag: "Strategy • Scalability" },
      { title: "Distribusi Produk FMCG Regional", desc: "Modernisasi rantai pasok dengan sistem pelacakan digital terintegrasi.", tag: "Management • Automation" }
    ],
    whatsapp: "6281234567893",
    email: "hendrik@example.com",
    instagram: "hendrik.biz",
    github: ""
  }
};

export default function WebsiteBuilderModal({
  isOpen,
  onClose,
  initialData
}: WebsiteBuilderModalProps) {
  const [data, setData] = useState<WebsiteData>(() => ({
    ...presets.developer,
    ...initialData
  }));
  const [deviceMode, setDeviceMode] = useState<"desktop" | "mobile">("desktop");
  const [activeTab, setActiveTab] = useState<"edit" | "preview">("edit");
  const [copied, setCopied] = useState(false);
  const [newService, setNewService] = useState("");

  if (!isOpen) return null;

  const handleApplyPreset = (key: string) => {
    if (presets[key]) {
      setData({ ...presets[key] });
    }
  };

  const handleAddService = () => {
    if (newService.trim()) {
      setData((prev) => ({
        ...prev,
        services: [...prev.services, newService.trim()]
      }));
      setNewService("");
    }
  };

  const handleRemoveService = (index: number) => {
    setData((prev) => ({
      ...prev,
      services: prev.services.filter((_, i) => i !== index)
    }));
  };

  // Generate Standalone Single-File HTML Website
  const generateStandaloneHTML = () => {
    const bgColors: Record<string, { bg: string; card: string; text: string; subtext: string; border: string }> = {
      "nova-dark": { bg: "#060b17", card: "#0b1730", text: "#ffffff", subtext: "#94a3b8", border: "#1e3a8a" },
      "cyber-red": { bg: "#09090b", card: "#131318", text: "#ffffff", subtext: "#a1a1aa", border: "#ef4444" },
      "clean-minimal": { bg: "#0f172a", card: "#1e293b", text: "#ffffff", subtext: "#cbd5e1", border: "#334155" },
      "executive-navy": { bg: "#0b1f44", card: "#132c5e", text: "#ffffff", subtext: "#93c5fd", border: "#2563eb" }
    };
    const c = bgColors[data.theme] || bgColors["nova-dark"];

    return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${data.name} — ${data.title}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background-color: ${c.bg};
      color: ${c.text};
      font-family: 'DM Sans', sans-serif;
      line-height: 1.6;
      padding: 0 16px;
      overflow-x: hidden;
    }
    .container { max-width: 860px; margin: 0 auto; padding: 60px 0 80px; }
    .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 14px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid ${data.accentColor}55;
      color: ${data.accentColor};
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      margin-bottom: 24px;
    }
    .hero-title {
      font-family: 'Space Grotesk', sans-serif;
      font-size: clamp(36px, 6vw, 56px);
      font-weight: 700;
      line-height: 1.08;
      letter-spacing: -1.5px;
      margin-bottom: 16px;
    }
    .hero-title span { color: ${data.accentColor}; }
    .hero-subtitle {
      font-size: 18px;
      color: ${data.accentColor};
      font-weight: 600;
      margin-bottom: 18px;
    }
    .hero-bio {
      font-size: 15px;
      color: ${c.subtext};
      max-width: 620px;
      line-height: 1.8;
      margin-bottom: 32px;
    }
    .btn-group { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 50px; }
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 12px 22px;
      border-radius: 10px;
      font-weight: 700;
      font-size: 13px;
      text-decoration: none;
      transition: transform .2s, box-shadow .2s;
    }
    .btn:hover { transform: translateY(-2px); }
    .btn-primary {
      background: ${data.accentColor};
      color: #060b17;
      box-shadow: 0 8px 24px ${data.accentColor}33;
    }
    .btn-outline {
      background: transparent;
      color: #fff;
      border: 1px solid rgba(255,255,255,0.2);
    }
    .section-title {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 20px;
      margin-bottom: 18px;
      color: #fff;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .section-title::before {
      content: "";
      width: 4px;
      height: 18px;
      background: ${data.accentColor};
      border-radius: 2px;
    }
    .card-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 16px;
      margin-bottom: 48px;
    }
    .card {
      background: ${c.card};
      border: 1px solid ${c.border}44;
      border-radius: 14px;
      padding: 22px;
      transition: transform .2s, border-color .2s;
    }
    .card:hover {
      transform: translateY(-3px);
      border-color: ${data.accentColor}88;
    }
    .card h3 { font-size: 16px; margin-bottom: 6px; font-weight: 700; }
    .card p { font-size: 13px; color: ${c.subtext}; line-height: 1.6; }
    .card .tag {
      display: inline-block;
      margin-top: 12px;
      font-size: 10px;
      font-weight: 700;
      color: ${data.accentColor};
      letter-spacing: 1px;
    }
    .tags-cloud { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 48px; }
    .tag-pill {
      background: ${c.card};
      border: 1px solid ${c.border}55;
      padding: 8px 16px;
      border-radius: 30px;
      font-size: 12px;
      color: ${c.text};
      font-weight: 600;
    }
    footer {
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      padding-top: 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12px;
      color: ${c.subtext};
    }
    footer a { color: ${data.accentColor}; text-decoration: none; font-weight: 600; }
  </style>
</head>
<body>
  <div class="container">
    <div class="hero-badge">● TERVERIFIKASI // PORTFOLIO RESMI</div>
    <h1 class="hero-title">Halo, Saya <span>${data.name}</span>.</h1>
    <div class="hero-subtitle">${data.title}</div>
    <p class="hero-bio">${data.bio}</p>

    <div class="btn-group">
      ${data.whatsapp ? `<a href="https://wa.me/${data.whatsapp}" target="_blank" class="btn btn-primary">Hubungi via WhatsApp</a>` : ""}
      ${data.email ? `<a href="mailto:${data.email}" class="btn btn-outline">Kirim Email</a>` : ""}
    </div>

    ${data.services.length > 0 ? `
    <h2 class="section-title">Keahlian & Layanan</h2>
    <div class="tags-cloud">
      ${data.services.map((s) => `<span class="tag-pill">${s}</span>`).join("")}
    </div>` : ""}

    ${data.projects.length > 0 ? `
    <h2 class="section-title">Proyek & Karya Pilihan</h2>
    <div class="card-grid">
      ${data.projects.map((p) => `
      <div class="card">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="tag">${p.tag}</div>
      </div>`).join("")}
    </div>` : ""}

    <footer>
      <span>© ${new Date().getFullYear()} ${data.name}. All rights reserved.</span>
      <span>Dibuat dengan <a href="https://fernova.id" target="_blank">FERNOVA Instant Web Studio</a></span>
    </footer>
  </div>
</body>
</html>`;
  };

  const handleDownloadHTML = () => {
    const html = generateStandaloneHTML();
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${data.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}-website.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopyCode = () => {
    const html = generateStandaloneHTML();
    navigator.clipboard.writeText(html);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDeployWithFernova = () => {
    const msg = encodeURIComponent(
      `Halo FERNOVA Studio! Saya baru saja merancang website pribadi saya di FERNOVA 1-Click Builder:\n\nNama: ${data.name}\nProfesi: ${data.title}\nTheme: ${data.theme}\n\nSaya ingin berkonsultasi untuk mendeploy, menggunakan custom domain, atau mengembangkannya lebih lanjut.`
    );
    window.open(`https://wa.me/6281234567890?text=${msg}`, "_blank");
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6 bg-black/85 backdrop-blur-xl animate-fade-in"
      onClick={onClose}
    >
      <motion.div
        className="relative w-full max-w-6xl h-[92vh] max-h-[880px] bg-[#070b16] border border-[#3b82f6]/30 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-[#f4f2ef]"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#0d1629]/90">
          <div className="flex items-center gap-3">
            <FernovaLogo size={28} />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm tracking-wide text-white font-['Space_Grotesk']">
                  FERNOVA WEB STUDIO
                </span>
                <span className="text-[9px] bg-[#ff8a3d]/20 text-[#ff8a3d] border border-[#ff8a3d]/40 px-2 py-0.5 rounded-full font-bold">
                  1-CLICK BUILDER
                </span>
              </div>
              <p className="text-[10px] text-slate-400">
                Buat dan kustomisasi website pribadi Anda secara instan dalam 1 klik
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Device Switcher (Desktop / Mobile Preview) */}
            <div className="hidden sm:flex items-center bg-[#060b17] border border-white/10 rounded-lg p-1">
              <button
                type="button"
                onClick={() => setDeviceMode("desktop")}
                className={`p-1.5 rounded text-xs flex items-center gap-1.5 transition ${
                  deviceMode === "desktop" ? "bg-[#3b82f6] text-white font-bold" : "text-slate-400 hover:text-white"
                }`}
                title="Pratinjau Desktop"
              >
                <Laptop size={14} /> Desktop
              </button>
              <button
                type="button"
                onClick={() => setDeviceMode("mobile")}
                className={`p-1.5 rounded text-xs flex items-center gap-1.5 transition ${
                  deviceMode === "mobile" ? "bg-[#3b82f6] text-white font-bold" : "text-slate-400 hover:text-white"
                }`}
                title="Pratinjau Mobile"
              >
                <Smartphone size={14} /> Mobile
              </button>
            </div>

            {/* Mobile Tab Toggle (Edit / Preview) */}
            <div className="sm:hidden flex bg-[#060b17] border border-white/10 rounded-lg p-1 text-xs">
              <button
                type="button"
                onClick={() => setActiveTab("edit")}
                className={`px-2.5 py-1 rounded ${activeTab === "edit" ? "bg-[#3b82f6] text-white font-bold" : "text-slate-400"}`}
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("preview")}
                className={`px-2.5 py-1 rounded ${activeTab === "preview" ? "bg-[#3b82f6] text-white font-bold" : "text-slate-400"}`}
              >
                Preview
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition"
              aria-label="Tutup"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Modal Main Content: Split Workspace */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left Panel: Controls & Customizer */}
          <div
            className={`w-full lg:w-[420px] flex-shrink-0 border-r border-white/10 overflow-y-auto p-5 bg-[#0a1020]/95 space-y-6 ${
              activeTab === "preview" ? "hidden lg:block" : "block"
            }`}
          >
            {/* 1-Click Instant Presets */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[11px] font-bold tracking-wider text-[#ff8a3d] uppercase font-['Space_Grotesk'] flex items-center gap-1.5">
                  <Sparkles size={12} /> 1-Click Auto Fill
                </span>
                <span className="text-[10px] text-slate-400">Pilih profesi untuk generate</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { key: "developer", label: "💻 Developer", color: "#3B82F6" },
                  { key: "designer", label: "🎨 UI Designer", color: "#FF8A3D" },
                  { key: "creator", label: "🎥 Creator", color: "#EF4444" },
                  { key: "business", label: "💼 Bisnis / Owner", color: "#10B981" }
                ].map((p) => (
                  <button
                    key={p.key}
                    type="button"
                    onClick={() => handleApplyPreset(p.key)}
                    className="px-3 py-2 text-left rounded-lg text-xs bg-white/[0.03] border border-white/10 hover:border-white/30 hover:bg-white/[0.06] transition flex items-center justify-between group"
                  >
                    <span>{p.label}</span>
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400" />
                  </button>
                ))}
              </div>
            </div>

            {/* Profile Information */}
            <div className="space-y-3.5">
              <span className="text-[11px] font-bold tracking-wider text-slate-300 uppercase font-['Space_Grotesk'] flex items-center gap-1.5">
                <User size={13} /> Informasi Profil
              </span>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1 font-medium">Nama Lengkap</label>
                <input
                  type="text"
                  value={data.name}
                  onChange={(e) => setData({ ...data, name: e.target.value })}
                  className="w-full bg-[#060b17] border border-white/15 rounded-lg px-3 py-2 text-sm text-white focus:border-[#3b82f6] outline-none"
                  placeholder="Nama Anda"
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1 font-medium">Peran / Profesi</label>
                <input
                  type="text"
                  value={data.title}
                  onChange={(e) => setData({ ...data, title: e.target.value })}
                  className="w-full bg-[#060b17] border border-white/15 rounded-lg px-3 py-2 text-sm text-white focus:border-[#3b82f6] outline-none"
                  placeholder="Contoh: Fullstack Developer & Designer"
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1 font-medium">Bio / Pengantar Singkat</label>
                <textarea
                  value={data.bio}
                  onChange={(e) => setData({ ...data, bio: e.target.value })}
                  rows={3}
                  className="w-full bg-[#060b17] border border-white/15 rounded-lg px-3 py-2 text-xs text-white focus:border-[#3b82f6] outline-none resize-none"
                  placeholder="Deskripsikan diri atau spesialisasi Anda..."
                />
              </div>
            </div>

            {/* Theme & Style Selector */}
            <div className="space-y-3">
              <span className="text-[11px] font-bold tracking-wider text-slate-300 uppercase font-['Space_Grotesk'] flex items-center gap-1.5">
                <Palette size={13} /> Tema & Warna Aksen
              </span>

              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { id: "nova-dark", name: "Midnight Nova", desc: "Dark Blue Space" },
                  { id: "cyber-red", name: "Cyber Red", desc: "Bold High Tech" },
                  { id: "clean-minimal", name: "Slate Minimal", desc: "Clean & Sleek" },
                  { id: "executive-navy", name: "Royal Executive", desc: "Professional Navy" }
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setData({ ...data, theme: t.id as any })}
                    className={`p-2.5 text-left rounded-lg border transition ${
                      data.theme === t.id
                        ? "border-[#3b82f6] bg-[#3b82f6]/15 text-white font-semibold"
                        : "border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/25"
                    }`}
                  >
                    <div className="font-medium">{t.name}</div>
                    <div className="text-[9.5px] text-slate-400">{t.desc}</div>
                  </button>
                ))}
              </div>

              {/* Accent Color Picker */}
              <div>
                <label className="block text-[10px] text-slate-400 mb-1.5">Warna Aksen Utama</label>
                <div className="flex items-center gap-2">
                  {["#3B82F6", "#FF8A3D", "#10B981", "#8B5CF6", "#EF4444", "#F59E0B"].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setData({ ...data, accentColor: c })}
                      className={`w-7 h-7 rounded-full border-2 transition transform ${
                        data.accentColor === c ? "scale-110 border-white shadow-lg" : "border-transparent opacity-80 hover:opacity-100"
                      }`}
                      style={{ backgroundColor: c }}
                      title={c}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Services / Skills Tags */}
            <div className="space-y-2.5">
              <span className="text-[11px] font-bold tracking-wider text-slate-300 uppercase font-['Space_Grotesk'] flex items-center gap-1.5">
                <Code size={13} /> Keahlian & Layanan
              </span>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={newService}
                  onChange={(e) => setNewService(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleAddService())}
                  className="flex-1 bg-[#060b17] border border-white/15 rounded-lg px-3 py-1.5 text-xs text-white outline-none focus:border-[#3b82f6]"
                  placeholder="Tambah keahlian (e.g. Next.js)..."
                />
                <button
                  type="button"
                  onClick={handleAddService}
                  className="px-3 py-1.5 bg-[#3b82f6] text-white rounded-lg text-xs font-bold hover:bg-[#2563eb] transition"
                >
                  +
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                {data.services.map((s, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] bg-white/[0.05] border border-white/10 text-slate-300"
                  >
                    {s}
                    <button
                      type="button"
                      onClick={() => handleRemoveService(idx)}
                      className="text-slate-400 hover:text-red-400"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Social & Contact */}
            <div className="space-y-2.5">
              <span className="text-[11px] font-bold tracking-wider text-slate-300 uppercase font-['Space_Grotesk'] flex items-center gap-1.5">
                <MessageSquare size={13} /> Kontak & Media Sosial
              </span>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1">WhatsApp (628xxx)</label>
                  <input
                    type="text"
                    value={data.whatsapp}
                    onChange={(e) => setData({ ...data, whatsapp: e.target.value })}
                    className="w-full bg-[#060b17] border border-white/15 rounded-lg px-2.5 py-1.5 text-xs text-white outline-none"
                    placeholder="628123456789"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1">Email</label>
                  <input
                    type="email"
                    value={data.email}
                    onChange={(e) => setData({ ...data, email: e.target.value })}
                    className="w-full bg-[#060b17] border border-white/15 rounded-lg px-2.5 py-1.5 text-xs text-white outline-none"
                    placeholder="nama@email.com"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Interactive Live Mockup Preview */}
          <div
            className={`flex-1 bg-[#040711] flex flex-col items-center justify-center p-4 md:p-8 overflow-y-auto ${
              activeTab === "edit" ? "hidden lg:flex" : "flex"
            }`}
          >
            {/* Mockup Frame */}
            <div
              className={`transition-all duration-300 w-full rounded-2xl border border-white/15 shadow-2xl flex flex-col overflow-hidden bg-[#060b17] ${
                deviceMode === "mobile" ? "max-w-[360px] h-[640px]" : "max-w-3xl h-[640px]"
              }`}
            >
              {/* Fake Browser Chrome */}
              <div className="px-4 py-2.5 bg-[#0d1629] border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block" />
                </div>
                <div className="flex items-center gap-2 px-3 py-1 rounded bg-[#060b17] border border-white/10 text-[10px] text-slate-400 font-mono max-w-[260px] truncate">
                  <Globe size={11} className="text-[#3b82f6]" />
                  <span>https://{data.name.toLowerCase().replace(/[^a-z0-9]/g, "") || "user"}.fernova.site</span>
                </div>
                <span className="text-[10px] text-[#34d399] font-bold">● LIVE</span>
              </div>

              {/* Rendered Live Website Canvas */}
              <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
                {/* Hero Profile */}
                <div className="space-y-3">
                  <div
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border"
                    style={{
                      borderColor: `${data.accentColor}55`,
                      backgroundColor: `${data.accentColor}15`,
                      color: data.accentColor
                    }}
                  >
                    <span>●</span> VERIFIED // PORTFOLIO
                  </div>

                  <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight font-['Space_Grotesk'] text-white">
                    Halo, Saya <span style={{ color: data.accentColor }}>{data.name || "Nama Anda"}</span>
                  </h1>

                  <p className="text-sm font-semibold" style={{ color: data.accentColor }}>
                    {data.title || "Profesi / Peran Anda"}
                  </p>

                  <p className="text-xs text-slate-400 leading-relaxed max-w-lg">
                    {data.bio || "Deskripsi bio singkat tentang karya dan spesialisasi Anda..."}
                  </p>

                  {/* Action Buttons in Mockup */}
                  <div className="flex flex-wrap gap-2.5 pt-2">
                    {data.whatsapp && (
                      <a
                        href={`https://wa.me/${data.whatsapp}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5"
                        style={{
                          backgroundColor: data.accentColor,
                          color: "#060b17"
                        }}
                      >
                        Hubungi via WhatsApp <ArrowRight size={13} />
                      </a>
                    )}
                    {data.email && (
                      <a
                        href={`mailto:${data.email}`}
                        className="px-4 py-2 rounded-lg text-xs font-medium border border-white/20 text-white hover:bg-white/5 transition"
                      >
                        Kirim Email
                      </a>
                    )}
                  </div>
                </div>

                {/* Skills Section */}
                {data.services.length > 0 && (
                  <div className="pt-4 border-t border-white/10 space-y-2.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-['Space_Grotesk'] flex items-center gap-2">
                      <span className="w-1.5 h-3.5 rounded-sm" style={{ backgroundColor: data.accentColor }} />
                      Keahlian & Layanan
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {data.services.map((s, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-md text-[11px] bg-white/[0.04] border border-white/10 text-slate-300"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Projects Section */}
                {data.projects.length > 0 && (
                  <div className="pt-4 border-t border-white/10 space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-['Space_Grotesk'] flex items-center gap-2">
                      <span className="w-1.5 h-3.5 rounded-sm" style={{ backgroundColor: data.accentColor }} />
                      Proyek Pilihan
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {data.projects.map((p, i) => (
                        <div
                          key={i}
                          className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 hover:border-white/25 transition space-y-1.5"
                        >
                          <h4 className="text-xs font-bold text-white">{p.title}</h4>
                          <p className="text-[11px] text-slate-400 line-clamp-2">{p.desc}</p>
                          <span className="inline-block text-[9.5px] font-semibold" style={{ color: data.accentColor }}>
                            {p.tag}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Mockup Footer */}
                <div className="pt-6 border-t border-white/10 flex justify-between items-center text-[10px] text-slate-500">
                  <span>© {new Date().getFullYear()} {data.name}.</span>
                  <span className="flex items-center gap-1">
                    Powered by <strong className="text-white">FERNOVA</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Bottom Action Ribbon */}
        <div className="px-5 py-3 border-t border-white/10 bg-[#0d1629] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck size={16} className="text-[#10b981]" />
            <span>Website mandiri 100% siap pakai — dapat langsung diunduh atau dideploy.</span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyCode}
              className="px-3.5 py-2 rounded-lg text-xs font-medium border border-white/20 text-white hover:bg-white/5 transition flex items-center gap-1.5"
            >
              {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
              <span>{copied ? "Kode Disalin!" : "Salin Kode HTML"}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadHTML}
              className="px-4 py-2 rounded-lg text-xs font-bold bg-[#ff8a3d] text-[#0b1f44] hover:bg-[#ffa94d] transition flex items-center gap-1.5 shadow-lg shadow-[#ff8a3d]/20"
            >
              <Download size={14} /> Download Website (.html)
            </button>

            <button
              type="button"
              onClick={handleDeployWithFernova}
              className="px-4 py-2 rounded-lg text-xs font-bold bg-[#3b82f6] text-white hover:bg-[#2563eb] transition flex items-center gap-1.5 shadow-lg shadow-[#3b82f6]/25"
            >
              <Send size={14} /> Deploy via FERNOVA
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
