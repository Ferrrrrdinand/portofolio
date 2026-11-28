"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, Download, Copy, Sparkles, Check, Laptop, Smartphone, Tablet,
  ExternalLink, Globe, Palette, User, Code, Layers, MessageSquare,
  ArrowRight, ShieldCheck, RefreshCw, Send, Plus, Trash2, Briefcase,
  Star, Phone, Mail, Instagram, Github, Linkedin, FileCode, Upload,
  Sliders, Award, Clock, Heart, Eye
} from "lucide-react";
import FernovaLogo from "@/components/FernovaLogo";

export interface StatItem {
  value: string;
  label: string;
}

export interface ProjectItem {
  title: string;
  desc: string;
  tag: string;
  link?: string;
  image?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  desc: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
  company?: string;
}

export interface WebsiteData {
  name: string;
  title: string;
  tagline: string;
  bio: string;
  aboutDetail: string;
  location: string;
  avatarUrl: string;
  theme: "nova-dark" | "cyber-red" | "clean-minimal" | "executive-navy" | "emerald-luxury" | "sunset-glow" | "clean-light";
  accentColor: string;
  fontFamily: "Space Grotesk" | "Inter" | "Outfit" | "Playfair Display";
  stats: StatItem[];
  services: string[];
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  testimonials: TestimonialItem[];
  whatsapp: string;
  email: string;
  instagram: string;
  github: string;
  linkedin: string;
  website: string;
}

interface WebsiteBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: Partial<WebsiteData>;
  initialCategory?: string;
}

export const presets: Record<string, WebsiteData> = {
  developer: {
    name: "Alex Pratama",
    title: "Fullstack Web & Mobile Developer",
    tagline: "Tersedia untuk proyek lepas & kolaborasi baru",
    bio: "Membangun solusi digital modern berkinerja tinggi dengan arsitektur web terkini, clean code, dan pengalaman pengguna interaktif.",
    aboutDetail: "Berpengalaman lebih dari 4 tahun dalam ekosistem JavaScript, TypeScript, React, Next.js, dan cloud backend. Senang memecahkan masalah arsitektur kompleks dan mengoptimalkan performa web hingga 99+ di Lighthouse.",
    location: "Jakarta, Indonesia",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    theme: "nova-dark",
    accentColor: "#3B82F6",
    fontFamily: "Space Grotesk",
    stats: [
      { value: "4+", label: "Tahun Pengalaman" },
      { value: "32+", label: "Proyek Selesai" },
      { value: "100%", label: "Kepuasan Klien" }
    ],
    services: ["Fullstack Web Development", "React & Next.js Architecture", "RESTful API & GraphQL", "Mobile App (React Native)", "Database & Cloud Scaling"],
    projects: [
      { title: "SaaS Analytics Dashboard", desc: "Platform visualisasi metrik data real-time dengan latency ultra rendah.", tag: "Next.js • TypeScript • Tailwind", link: "https://example.com/demo1" },
      { title: "E-Commerce Digital Store", desc: "Aplikasi belanja online interaktif dengan checkout pembayaran instan terintegrasi.", tag: "React • Supabase • Midtrans", link: "https://example.com/demo2" },
      { title: "AI Content Automation Tool", desc: "Sistem otomasi pembuatan artikel dan konten media sosial berbasis generative AI.", tag: "OpenAI • Python • Fastify", link: "https://example.com/demo3" }
    ],
    experiences: [
      { period: "2023 — Sekarang", role: "Senior Fullstack Engineer", company: "Nova Labs Indonesia", desc: "Memimpin tim engineer dalam pengembangan platform e-commerce berkapasitas tinggi." },
      { period: "2021 — 2023", role: "Frontend Web Developer", company: "PixelCraft Studio", desc: "Mengembangkan lebih dari 20 antarmuka web interaktif dengan performa optimal." }
    ],
    testimonials: [
      { name: "Budi Santoso", role: "CEO at TechNusa", quote: "Alex menyelesaikan web app perusahaan kami 2 minggu lebih cepat dari estimasi dengan kualitas kode luar biasa." },
      { name: "Jessica Tan", role: "Product Manager at FinSync", quote: "Kemampuan Alex memadukan estetika UI dengan logika backend yang solid sangat mengagumkan." }
    ],
    whatsapp: "6281234567890",
    email: "alex@example.com",
    instagram: "alexpratama.dev",
    github: "alexpratama",
    linkedin: "alex-pratama",
    website: "https://alexpratama.dev"
  },
  designer: {
    name: "Clara Salsabila",
    title: "UI/UX Designer & Art Director",
    tagline: "Membantu brand mentransformasi ide menjadi visual memukau",
    bio: "Membantu brand, startup, dan kreator mentransformasikan ide kompleks menjadi desain visual elegan, intuitif, dan berdampak tinggi bagi audiens.",
    aboutDetail: "Fokus pada human-centered design, micro-interactions, dan sistem desain yang scalable. Percaya bahwa produk digital terbaik lahir dari perpaduan fungsi yang presisi dan estetika yang bernyawa.",
    location: "Bandung, Indonesia",
    avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    theme: "executive-navy",
    accentColor: "#FF8A3D",
    fontFamily: "Outfit",
    stats: [
      { value: "5+", label: "Tahun di Desain" },
      { value: "48+", label: "Brand Didesain" },
      { value: "3x", label: "Penghargaan Desain" }
    ],
    services: ["UI/UX Mobile & Web App", "Design System & Figma Architecture", "Brand Identity & Guidelines", "Interactive Prototyping", "Pitch Deck & Presentation"],
    projects: [
      { title: "Fintech Mobile Banking Experience", desc: "Redesain menyeluruh alur transfer uang, investasi mikro, dan tabungan otomatis.", tag: "Figma • User Research • iOS/Android", link: "https://example.com/fintech" },
      { title: "Brand Identity Lifestyle Studio", desc: "Panduan identitas visual lengkap dari logo, typography, hingga packaging merchandise.", tag: "Branding • Art Direction • Typography", link: "https://example.com/branding" },
      { title: "HealthTech Telemedicine Web App", desc: "Desain sistem konsultasi dokter daring yang ramah pengguna lanjut usia.", tag: "UX Research • Accessibility", link: "https://example.com/health" }
    ],
    experiences: [
      { period: "2022 — Sekarang", role: "Lead Product Designer", company: "Creative Sparks Agency", desc: "Mengelola riset pengguna dan arahan visual untuk klien korporat nasional." },
      { period: "2020 — 2022", role: "UI/UX Designer", company: "DigiVisi Studio", desc: "Merancang wireframe, mockup presisi tinggi, dan design library Figma." }
    ],
    testimonials: [
      { name: "Dimas Anggara", role: "Founder of KopiKala", quote: "Brand kami mengalami lonjakan konversi 45% setelah menggunakan desain identitas baru buatan Clara." },
      { name: "Maya Putri", role: "Head of Marketing at SehatPedia", quote: "Clara tidak hanya mendesain visual yang indah, tapi juga memahami psikologi dan kebutuhan pengguna kami." }
    ],
    whatsapp: "6281234567891",
    email: "clara@example.com",
    instagram: "clara.designstudio",
    github: "",
    linkedin: "clara-salsabila",
    website: "https://clarasalsabila.com"
  },
  creator: {
    name: "Rian Aditya",
    title: "Content Creator & Video Producer",
    tagline: "Bercerita lewat sinematografi & narasi visual berdaya sentuh",
    bio: "Membuat video sinematik, visual storytelling, dan konten kreatif bernilai tinggi untuk audiens digital lintas platform dengan jutaan penayangan.",
    aboutDetail: "Berpengalaman menggarap kampanye komersial, dokumenter mini, video profil perusahaan, serta podcast produksi tinggi. Memadukan peralatan kamera sinema, color grading DaVinci, dan animasi dinamis.",
    location: "Surabaya, Indonesia",
    avatarUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
    theme: "cyber-red",
    accentColor: "#EF4444",
    fontFamily: "Space Grotesk",
    stats: [
      { value: "3.5M+", label: "Total Video Views" },
      { value: "120+", label: "Video Diproduksi" },
      { value: "25+", label: "Kolaborasi Brand" }
    ],
    services: ["Commercial Video Production", "Cinematic Reels & Shorts", "Podcast Studio & Live Stream", "Color Grading & Editing", "Creative Content Strategy"],
    projects: [
      { title: "Commercial Series: Neo Automotif", desc: "Kampanye peluncuran kendaraan listrik dengan sinematografi malam hari yang futuristik.", tag: "DaVinci Resolve • Premiere Pro • 4K", link: "https://example.com/video1" },
      { title: "Dokumenter Kuliner Nusantara", desc: "Eksplorasi budaya kuliner lokal dengan narasi mendalam dan sound design imersif.", tag: "Documentary • Storytelling", link: "https://example.com/video2" },
      { title: "Podcast Creative Setup & Motion", desc: "Desain visual studio podcast lengkap dengan animasi bumper dan lower thirds.", tag: "After Effects • Lighting", link: "https://example.com/video3" }
    ],
    experiences: [
      { period: "2021 — Sekarang", role: "Creative Director", company: "Rian Creative Cinema", desc: "Memproduksi video komersial dan digital kampanye untuk berbagai brand ternama." },
      { period: "2019 — 2021", role: "Senior Video Editor", company: "MediaKarya Visual", desc: "Mengelola pascaproduksi video berdurasi panjang dan serial YouTube." }
    ],
    testimonials: [
      { name: "Hendro Wibowo", role: "Brand Manager at AutoNeo", quote: "Video kampanye yang dibuat Rian berhasil menembus 1.5 juta views organik dan menaikkan pesanan." },
      { name: "Siti Rahma", role: "Produser at SuaraKarya Podcast", quote: "Kualitas audio-visual garapan Rian setara dengan siaran studio televisi internasional." }
    ],
    whatsapp: "6281234567892",
    email: "rian@example.com",
    instagram: "rianaditya.cinema",
    github: "",
    linkedin: "rian-aditya",
    website: "https://rianaditya.media"
  },
  business: {
    name: "Hendrik Wijaya",
    title: "Entrepreneur & Digital Business Owner",
    tagline: "Membimbing bisnis konvensional menuju skala digital modern",
    bio: "Membimbing dan membangun lini bisnis berbasis teknologi, mengoptimalkan proses operasional, serta memperluas pasar digital melalui inovasi terintegrasi.",
    aboutDetail: "Mendirikan dan mengembangkan 3 lini usaha di bidang retail, konsultasi manajemen, dan teknologi digital. Membantu lebih dari 50 UMKM dan perusahaan menengah bertransformasi menuju efisiensi digital.",
    location: "Semarang, Indonesia",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    theme: "clean-minimal",
    accentColor: "#10B981",
    fontFamily: "Inter",
    stats: [
      { value: "8+", label: "Tahun Berbisnis" },
      { value: "50+", label: "Klien Konsultasi" },
      { value: "280%", label: "Rata-rata Pertumbuhan" }
    ],
    services: ["Business Strategy & Scaling", "Digital Transformation Consulting", "E-Commerce Omnichannel", "Operational Automation", "Executive Mentoring"],
    projects: [
      { title: "Ekspansi Retail Omnichannel", desc: "Meningkatkan omzet bisnis 280% dalam 6 bulan melalui integrasi kanal penjualan online dan POS modern.", tag: "Business Strategy • Omnichannel", link: "https://example.com/retail" },
      { title: "Modernisasi Rantai Pasok Digital", desc: "Mendigitalkan pelacakan inventaris gudang dan logistik antar cabang secara real-time.", tag: "Supply Chain • Automation", link: "https://example.com/supply" },
      { title: "Inkubator Startup Regional", desc: "Program akselerasi 12 startup lokal hingga berhasil meraih pendanaan tahap awal.", tag: "Mentorship • Venture", link: "https://example.com/incubator" }
    ],
    experiences: [
      { period: "2020 — Sekarang", role: "Managing Director", company: "Wijaya Digital Group", desc: "Memimpin holding bisnis di bidang konsultasi strategi dan solusi teknologi ritel." },
      { period: "2016 — 2020", role: "Founder & CEO", company: "NusaRetail Solution", desc: "Membangun jaringan gerai ritel modern terintegrasi sistem cloud." }
    ],
    testimonials: [
      { name: "Agus Pratama", role: "Owner of Mandiri Jaya Perkasa", quote: "Bimbingan Pak Hendrik menyelamatkan toko kami saat pandemi dan mengubahnya jadi bisnis online yang stabil." },
      { name: "Dewi Lestari", role: "Co-Founder of OrganikKita", quote: "Saran strategis Hendrik sangat tajam, terukur, dan langsung berdampak positif pada profitabilitas kami." }
    ],
    whatsapp: "6281234567893",
    email: "hendrik@wijayagroup.id",
    instagram: "hendrikwijaya.biz",
    github: "",
    linkedin: "hendrik-wijaya",
    website: "https://wijayagroup.id"
  },
  photographer: {
    name: "David Kurniawan",
    title: "Commercial & Editorial Photographer",
    tagline: "Menangkap esensi keindahan dan narasi melalui lensa",
    bio: "Spesialis fotografi komersial, potret editorial, fesyen, dan arsitektur dengan pendekatan pencahayaan presisi dan atmosfer dramatis.",
    aboutDetail: "Karya telah dipublikasikan di berbagai majalah fesyen nasional dan materi kampanye global. Memiliki studio lengkap di Jakarta Selatan dengan standar pencahayaan internasional.",
    location: "Jakarta Selatan, Indonesia",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    theme: "sunset-glow",
    accentColor: "#F59E0B",
    fontFamily: "Playfair Display",
    stats: [
      { value: "6+", label: "Tahun di Fotografi" },
      { value: "200+", label: "Sesi Foto Selesai" },
      { value: "12x", label: "Cover Majalah" }
    ],
    services: ["Commercial Product Shoot", "Editorial & Fashion Portrait", "Corporate Executive Profile", "Architecture & Interior", "High-End Photo Retouching"],
    projects: [
      { title: "Koleksi Fesyen Musim Panas: Élan", desc: "Foto lookbook dan editorial katalog pakaian mewah dengan pencahayaan sinar matahari alami.", tag: "Editorial • Fashion • Hasselblad", link: "https://example.com/photo1" },
      { title: "Arsitektur Villa Tropis Bali", desc: "Dokumentasi arsitektural resor privat bintang 5 dengan visual senja dan fajar.", tag: "Interior • Architecture", link: "https://example.com/photo2" }
    ],
    experiences: [
      { period: "2020 — Sekarang", role: "Principal Photographer", company: "David Kurniawan Studio", desc: "Menangani pemotretan merek terkemuka, perhotelan, dan selebritas." }
    ],
    testimonials: [
      { name: "Nadia Utami", role: "Creative Director at Élan Wear", quote: "David selalu berhasil menangkap mood yang kami bayangkan bahkan melampaui ekspektasi dewan direksi." }
    ],
    whatsapp: "6281234567894",
    email: "david@davidkurniawan.photo",
    instagram: "davidkurniawan.photo",
    github: "",
    linkedin: "david-kurniawan",
    website: "https://davidkurniawan.photo"
  },
  consultant: {
    name: "Dr. Nadia Rahma, M.M.",
    title: "Executive Coach & Management Consultant",
    tagline: "Mentransformasikan kepemimpinan dan kinerja tim korporat",
    bio: "Membantu para eksekutif puncak dan pemimpin perusahaan menavigasi perubahan strategis, membangun budaya kerja berkinerja tinggi, dan mempercepat pertumbuhan organisasi.",
    aboutDetail: "Tersertifikasi ICF Master Certified Coach (MCC) dengan rekam jejak mendampingi lebih dari 40 perusahaan multinasional dan BUMN di Asia Tenggara.",
    location: "Jakarta Pusat, Indonesia",
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    theme: "emerald-luxury",
    accentColor: "#059669",
    fontFamily: "Playfair Display",
    stats: [
      { value: "12+", label: "Tahun Pengalaman" },
      { value: "850+", label: "Jam Coaching" },
      { value: "40+", label: "Klien Korporat" }
    ],
    services: ["C-Suite Executive Coaching", "Organizational Change Strategy", "Leadership Alignment Workshop", "High-Performance Team Culture", "Corporate Governance"],
    projects: [
      { title: "Transformasi Budaya Bank Nasional", desc: "Restrukturisasi nilai kerja dan program pelatihan kepemimpinan untuk 1.200 manajer cabang.", tag: "Leadership • Corporate Culture", link: "https://example.com/banking-culture" },
      { title: "Program Suksesi Eksekutif FMCG", desc: "Perancangan jalur suksesi kepemimpinan direksi untuk perusahaan FMCG terkemuka.", tag: "Talent Succession • C-Suite", link: "https://example.com/fmcg-succession" }
    ],
    experiences: [
      { period: "2018 — Sekarang", role: "Senior Partner", company: "Rahma & Partners Consulting", desc: "Memberikan bimbingan strategis kepada jajaran direksi dan komisaris." }
    ],
    testimonials: [
      { name: "Irwan Setiadi", role: "President Director at Astra Indo Group", quote: "Ibu Nadia memiliki intuisi tajam dalam mengungkap akar masalah kepemimpinan dan memberikan solusi praktis." }
    ],
    whatsapp: "6281234567895",
    email: "nadia@rahmapartners.id",
    instagram: "dr.nadiarahma",
    github: "",
    linkedin: "dr-nadia-rahma",
    website: "https://rahmapartners.id"
  },
  musician: {
    name: "Arya Seno",
    title: "Music Producer & Sound Designer",
    tagline: "Menciptakan komposisi musik bernyawa untuk film & artis",
    bio: "Memproduksi lagu, aransemen audio, dan scoring musik untuk industri rekaman komersial, film layar lebar, dan video game interaktif.",
    aboutDetail: "Berbasis di studio rekaman pribadi dengan instrumen analog vintage dan teknologi DAW modern. Berpengalaman menangani artis major label dan mixing surround sound Dolby Atmos.",
    location: "Yogyakarta, Indonesia",
    avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
    theme: "nova-dark",
    accentColor: "#8B5CF6",
    fontFamily: "Space Grotesk",
    stats: [
      { value: "8M+", label: "Streams di Spotify" },
      { value: "45+", label: "Lagu Diproduksi" },
      { value: "6x", label: "Film Score" }
    ],
    services: ["Music Production & Arrangement", "Audio Mixing & Mastering", "Film & Game Scoring", "Podcast & Commercial Sound Design", "Voiceover Recording & Post"],
    projects: [
      { title: "Original Soundtrack Film: Lentera", desc: "Komposisi orkestra megah berpadu dengan gamelan tradisional untuk film drama sejarah.", tag: "Film Scoring • Orchestra • Dolby Atmos", link: "https://example.com/ost-lentera" },
      { title: "Album Musik Pop: Melodi Jiwa", desc: "Aransemen dan produksi penuh 8 lagu dalam album pop elektronik artis ternama.", tag: "Music Production • Ableton Live", link: "https://example.com/album-melodi" }
    ],
    experiences: [
      { period: "2019 — Sekarang", role: "Head Producer", company: "Seno Soundworks", desc: "Mengerjakan produksi lagu artis rekaman dan tata suara film." }
    ],
    testimonials: [
      { name: "Rina Maharani", role: "Singer-Songwriter", quote: "Arya mampu membaca warna vokal saya dan membungkusnya dalam aransemen musik yang magis." }
    ],
    whatsapp: "6281234567896",
    email: "arya@senosoundworks.com",
    instagram: "aryaseno.music",
    github: "",
    linkedin: "arya-seno",
    website: "https://senosoundworks.com"
  },
  architect: {
    name: "Farhan Hakim, IAI",
    title: "Architect & Spatial Designer",
    tagline: "Merancang ruang hidup berkelanjutan yang harmonis dengan alam",
    bio: "Fokus pada arsitektur tropis modern, residensial mewah, dan ruang komersial ramah lingkungan yang mengedepankan efisiensi energi dan material lokal.",
    aboutDetail: "Lulusan Arsitektur ITB dengan pengalaman proyek di Bali, Jakarta, dan Singapura. Menggabungkan pemodelan BIM tingkat lanjut dengan visualisasi fotorealistis 3D.",
    location: "Bali & Jakarta, Indonesia",
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
    theme: "clean-minimal",
    accentColor: "#0D9488",
    fontFamily: "Inter",
    stats: [
      { value: "7+", label: "Tahun Praktik" },
      { value: "28+", label: "Vila & Rumah Selesai" },
      { value: "2x", label: "Penghargaan IAI" }
    ],
    services: ["Residential Architectural Design", "Commercial & Hospitality Design", "Interior & Spatial Layout", "Photorealistic 3D Rendering", "Sustainable Eco-Architecture"],
    projects: [
      { title: "Vila Tropis Kayu Asri (Ubud)", desc: "Residensial ramah lingkungan 4 kamar dengan sistem sirkulasi udara alami dan kolam infinity.", tag: "Architecture • Sustainable • Bali", link: "https://example.com/villa-ubud" },
      { title: "Kafe & Co-Working Space Minimalis", desc: "Pemanfaatan bangunan tua menjadi ruang komunal modern dengan skylight kaca.", tag: "Adaptive Reuse • Interior", link: "https://example.com/cafe-coworking" }
    ],
    experiences: [
      { period: "2021 — Sekarang", role: "Principal Architect", company: "Studio Farhan Hakim", desc: "Memimpin proyek rancang bangun hunian privat dan hospitality." }
    ],
    testimonials: [
      { name: "Michael Wong", role: "Villa Investor", quote: "Desain Farhan tidak hanya memukau mata tapi juga sangat sejuk dan hemat energi listrik saat ditinggali." }
    ],
    whatsapp: "6281234567897",
    email: "farhan@studiohakim.id",
    instagram: "farhanhakim.architect",
    github: "",
    linkedin: "farhan-hakim",
    website: "https://studiohakim.id"
  }
};

export default function WebsiteBuilderModal({
  isOpen,
  onClose,
  initialData,
  initialCategory = "developer"
}: WebsiteBuilderModalProps) {
  const [data, setData] = useState<WebsiteData>(() => {
    const basePreset = (initialCategory && presets[initialCategory]) ? presets[initialCategory] : presets.developer;
    return {
      ...basePreset,
      name: initialData?.name || basePreset.name
    };
  });

  const [deviceMode, setDeviceMode] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [editorSection, setEditorSection] = useState<"presets" | "profile" | "design" | "skills" | "projects" | "experience" | "testimonials" | "contact">("presets");
  const [activeMobileView, setActiveMobileView] = useState<"edit" | "preview">("edit");
  const [copied, setCopied] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Quick addition states
  const [newSkill, setNewSkill] = useState("");
  const [newProject, setNewProject] = useState({ title: "", desc: "", tag: "", link: "" });
  const [newExp, setNewExp] = useState({ period: "", role: "", company: "", desc: "" });
  const [newTestimonial, setNewTestimonial] = useState({ name: "", role: "", quote: "" });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow || "unset";
    };
  }, [onClose]);

  if (!isOpen) return null;

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleApplyPreset = (key: string) => {
    if (presets[key]) {
      setData({ ...presets[key] });
      showToast(`Preset "${presets[key].title}" berhasil dimuat!`);
    }
  };

  const handleRandomize = () => {
    const keys = Object.keys(presets);
    const randomKey = keys[Math.floor(Math.random() * keys.length)];
    handleApplyPreset(randomKey);
  };

  const handleAddSkill = () => {
    if (newSkill.trim()) {
      setData((prev) => ({ ...prev, services: [...prev.services, newSkill.trim()] }));
      setNewSkill("");
    }
  };

  const handleRemoveSkill = (index: number) => {
    setData((prev) => ({
      ...prev,
      services: prev.services.filter((_, i) => i !== index)
    }));
  };

  const handleAddProject = () => {
    if (newProject.title.trim()) {
      setData((prev) => ({
        ...prev,
        projects: [
          ...prev.projects,
          {
            title: newProject.title.trim(),
            desc: newProject.desc.trim() || "Proyek digital unggulan dengan fokus kepuasan pengguna.",
            tag: newProject.tag.trim() || "Portfolio Project",
            link: newProject.link.trim()
          }
        ]
      }));
      setNewProject({ title: "", desc: "", tag: "", link: "" });
      showToast("Proyek baru berhasil ditambahkan!");
    }
  };

  const handleRemoveProject = (index: number) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index)
    }));
  };

  const handleAddExperience = () => {
    if (newExp.role.trim() && newExp.company.trim()) {
      setData((prev) => ({
        ...prev,
        experiences: [
          ...prev.experiences,
          {
            period: newExp.period.trim() || "2023 — Sekarang",
            role: newExp.role.trim(),
            company: newExp.company.trim(),
            desc: newExp.desc.trim() || "Mengemban tanggung jawab utama dalam pengelolaan tugas dan target tim."
          }
        ]
      }));
      setNewExp({ period: "", role: "", company: "", desc: "" });
      showToast("Riwayat karier baru berhasil ditambahkan!");
    }
  };

  const handleRemoveExperience = (index: number) => {
    setData((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((_, i) => i !== index)
    }));
  };

  const handleAddTestimonial = () => {
    if (newTestimonial.name.trim() && newTestimonial.quote.trim()) {
      setData((prev) => ({
        ...prev,
        testimonials: [
          ...prev.testimonials,
          {
            name: newTestimonial.name.trim(),
            role: newTestimonial.role.trim() || "Klien / Partner",
            quote: newTestimonial.quote.trim()
          }
        ]
      }));
      setNewTestimonial({ name: "", role: "", quote: "" });
      showToast("Testimoni baru berhasil ditambahkan!");
    }
  };

  const handleRemoveTestimonial = (index: number) => {
    setData((prev) => ({
      ...prev,
      testimonials: prev.testimonials.filter((_, i) => i !== index)
    }));
  };

  // Color theme definitions
  const themePalette = {
    "nova-dark": { bg: "#060b17", card: "#0b1730", text: "#ffffff", subtext: "#94a3b8", border: "#1e3a8a", pill: "rgba(59, 130, 246, 0.15)" },
    "cyber-red": { bg: "#09090b", card: "#14141a", text: "#ffffff", subtext: "#a1a1aa", border: "#ef4444", pill: "rgba(239, 68, 68, 0.15)" },
    "clean-minimal": { bg: "#0b0f19", card: "#131b2e", text: "#ffffff", subtext: "#cbd5e1", border: "#334155", pill: "rgba(148, 163, 184, 0.12)" },
    "executive-navy": { bg: "#091428", card: "#102347", text: "#ffffff", subtext: "#93c5fd", border: "#2563eb", pill: "rgba(37, 99, 235, 0.15)" },
    "emerald-luxury": { bg: "#041410", card: "#0a261f", text: "#ffffff", subtext: "#a7f3d0", border: "#059669", pill: "rgba(5, 150, 105, 0.18)" },
    "sunset-glow": { bg: "#140a08", card: "#24130f", text: "#ffffff", subtext: "#fed7aa", border: "#f59e0b", pill: "rgba(245, 158, 11, 0.18)" },
    "clean-light": { bg: "#f8fafc", card: "#ffffff", text: "#0f172a", subtext: "#475569", border: "#cbd5e1", pill: "rgba(15, 23, 42, 0.06)" }
  };

  const curTheme = themePalette[data.theme] || themePalette["nova-dark"];

  // Generate 100% Standalone, Self-Contained HTML File
  const generateStandaloneHTML = () => {
    const isLight = data.theme === "clean-light";
    const bg = curTheme.bg;
    const cardBg = curTheme.card;
    const textColor = curTheme.text;
    const subtextColor = curTheme.subtext;
    const borderColor = curTheme.border;
    const accent = data.accentColor || "#3B82F6";

    return `<!--
================================================================================
FERNOVA DIGITAL ECOSYSTEM — LICENSED PERSONAL WEBSITE
Crafted with FERNOVA Instant Web Studio by Ferdinand Leandro
Licensed for: ${data.name} (${data.title})
Official Studio & Deployment Support: https://wa.me/6281234567890
© 2026 FERNOVA. "Satu Nama, Banyak Kemungkinan." All rights reserved.
================================================================================
-->
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${data.name} — ${data.title}</title>
  <meta name="description" content="${data.bio.replace(/"/g, '&quot;')}">
  <meta property="og:title" content="${data.name} — ${data.title}">
  <meta property="og:description" content="${data.bio.replace(/"/g, '&quot;')}">
  ${data.avatarUrl ? `<meta property="og:image" content="${data.avatarUrl}">` : ''}
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,700;1,400&family=Space+Grotesk:wght@500;600;700;800&family=Outfit:wght@400;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body {
      background-color: ${bg};
      color: ${textColor};
      font-family: '${data.fontFamily || "DM Sans"}', sans-serif;
      line-height: 1.6;
      padding: 0 20px;
      overflow-x: hidden;
      min-height: 100vh;
    }
    a { color: inherit; text-decoration: none; }
    .page-wrap { max-width: 900px; margin: 0 auto; padding: 60px 0 100px; }
    
    /* Top Bar */
    header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 24px;
      border-bottom: 1px solid ${borderColor}40;
      margin-bottom: 50px;
    }
    .brand-mark {
      font-family: 'Space Grotesk', sans-serif;
      font-weight: 800;
      font-size: 16px;
      letter-spacing: -0.5px;
      color: ${textColor};
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .brand-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: ${accent};
      box-shadow: 0 0 10px ${accent};
    }
    .brand-loc {
      font-size: 11px;
      color: ${subtextColor};
      font-family: monospace;
    }
    
    /* Hero Section */
    .hero-layout {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 36px;
      align-items: center;
      margin-bottom: 48px;
    }
    @media (max-width: 720px) {
      .hero-layout { grid-template-columns: 1fr; }
      .hero-avatar { order: -1; }
    }
    .hero-avatar {
      width: 140px;
      height: 140px;
      border-radius: 24px;
      object-fit: cover;
      border: 3px solid ${accent};
      box-shadow: 0 16px 40px ${accent}35;
    }
    .status-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 14px;
      border-radius: 30px;
      background: ${accent}18;
      border: 1px solid ${accent}45;
      color: ${accent};
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.5px;
      margin-bottom: 16px;
    }
    .status-ping {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: ${accent};
      animation: ping 1.8s infinite;
    }
    @keyframes ping {
      0% { transform: scale(1); opacity: 1; }
      50% { transform: scale(1.6); opacity: 0.4; }
      100% { transform: scale(1); opacity: 1; }
    }
    h1 {
      font-family: '${data.fontFamily || "Space Grotesk"}', sans-serif;
      font-size: clamp(34px, 5vw, 52px);
      font-weight: 800;
      line-height: 1.1;
      letter-spacing: -1.5px;
      color: ${textColor};
      margin-bottom: 10px;
    }
    .hero-title {
      font-size: clamp(17px, 2.5vw, 22px);
      font-weight: 600;
      color: ${accent};
      margin-bottom: 16px;
    }
    .hero-bio {
      font-size: 15px;
      line-height: 1.75;
      color: ${subtextColor};
      max-width: 620px;
      margin-bottom: 24px;
    }
    
    /* Action Buttons */
    .btn-group {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 40px;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 12px 24px;
      border-radius: 12px;
      font-size: 13.5px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.25s ease;
      border: none;
    }
    .btn-primary {
      background: ${accent};
      color: #ffffff;
      box-shadow: 0 8px 24px ${accent}45;
    }
    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 30px ${accent}60;
    }
    .btn-outline {
      background: ${cardBg};
      color: ${textColor};
      border: 1px solid ${borderColor}70;
    }
    .btn-outline:hover {
      border-color: ${accent};
      transform: translateY(-2px);
    }
    
    /* Stats Strip */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
      margin-bottom: 50px;
    }
    @media (max-width: 600px) {
      .stats-grid { grid-template-columns: 1fr; }
    }
    .stat-card {
      background: ${cardBg};
      border: 1px solid ${borderColor}50;
      border-radius: 16px;
      padding: 20px;
      text-align: center;
    }
    .stat-num {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 32px;
      font-weight: 800;
      color: ${accent};
      line-height: 1;
      margin-bottom: 6px;
    }
    .stat-txt {
      font-size: 12px;
      color: ${subtextColor};
      font-weight: 600;
    }
    
    /* Section Headings */
    .section-title {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 22px;
      font-weight: 800;
      letter-spacing: -0.5px;
      margin: 40px 0 20px;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .section-title::before {
      content: "";
      width: 14px;
      height: 3px;
      background: ${accent};
      border-radius: 2px;
    }
    
    /* Services / Skills */
    .skills-row {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 30px;
    }
    .skill-chip {
      background: ${cardBg};
      border: 1px solid ${borderColor}60;
      color: ${textColor};
      font-size: 13px;
      font-weight: 600;
      padding: 8px 16px;
      border-radius: 30px;
      transition: all 0.2s ease;
    }
    .skill-chip:hover {
      border-color: ${accent};
      color: ${accent};
    }
    
    /* Projects Grid */
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 20px;
      margin-bottom: 40px;
    }
    .project-card {
      background: ${cardBg};
      border: 1px solid ${borderColor}50;
      border-radius: 18px;
      padding: 24px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: transform 0.3s ease, border-color 0.3s ease;
    }
    .project-card:hover {
      transform: translateY(-4px);
      border-color: ${accent}90;
    }
    .project-tag {
      font-size: 10px;
      font-weight: 700;
      color: ${accent};
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 8px;
    }
    .project-title {
      font-size: 18px;
      font-weight: 700;
      color: ${textColor};
      margin-bottom: 10px;
    }
    .project-desc {
      font-size: 13.5px;
      line-height: 1.6;
      color: ${subtextColor};
      margin-bottom: 16px;
      flex-grow: 1;
    }
    .project-link {
      font-size: 12px;
      font-weight: 700;
      color: ${accent};
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    
    /* Timeline Experience */
    .timeline {
      border-left: 2px solid ${borderColor}60;
      padding-left: 20px;
      margin-left: 10px;
      margin-bottom: 40px;
    }
    .timeline-item {
      position: relative;
      margin-bottom: 24px;
    }
    .timeline-item::before {
      content: "";
      position: absolute;
      left: -27px;
      top: 5px;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: ${accent};
      border: 2px solid ${bg};
    }
    .timeline-period {
      font-size: 11px;
      color: ${accent};
      font-weight: 700;
      letter-spacing: 1px;
    }
    .timeline-role {
      font-size: 16px;
      font-weight: 700;
      color: ${textColor};
      margin: 2px 0;
    }
    .timeline-company {
      font-size: 13px;
      color: ${subtextColor};
      margin-bottom: 6px;
    }
    .timeline-desc {
      font-size: 13px;
      color: ${subtextColor};
      line-height: 1.6;
    }

    /* Testimonials */
    .testimonials-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 16px;
      margin-bottom: 40px;
    }
    .testi-card {
      background: ${cardBg};
      border: 1px solid ${borderColor}50;
      border-radius: 16px;
      padding: 22px;
    }
    .testi-quote {
      font-size: 13.5px;
      font-style: italic;
      color: ${subtextColor};
      line-height: 1.6;
      margin-bottom: 14px;
    }
    .testi-author {
      font-size: 13px;
      font-weight: 700;
      color: ${textColor};
    }
    .testi-role {
      font-size: 11px;
      color: ${accent};
    }
    
    /* Footer */
    footer {
      border-top: 1px solid ${borderColor}40;
      padding-top: 30px;
      margin-top: 60px;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      font-size: 12px;
      color: ${subtextColor};
    }
    .fernova-credit a {
      color: ${accent};
      font-weight: 700;
    }
  </style>
</head>
<body>
  <div class="page-wrap">
    <header>
      <div class="brand-mark">
        <span class="brand-dot"></span>
        <span>${data.name}</span>
      </div>
      <div class="brand-loc">📍 ${data.location}</div>
    </header>

    <div class="hero-layout">
      <div>
        <div class="status-badge">
          <span class="status-ping"></span>
          <span>${data.tagline || "TERSEDIA UNTUK KOLABORASI"}</span>
        </div>
        <h1>Halo, Saya ${data.name}</h1>
        <div class="hero-title">${data.title}</div>
        <p class="hero-bio">${data.bio}</p>

        <div class="btn-group">
          ${data.whatsapp ? `<a href="https://wa.me/${data.whatsapp.replace(/[^0-9]/g, '')}" class="btn btn-primary" target="_blank">Hubungi via WhatsApp →</a>` : ''}
          ${data.email ? `<a href="mailto:${data.email}" class="btn btn-outline">Kirim Email</a>` : ''}
          ${data.instagram ? `<a href="https://instagram.com/${data.instagram}" class="btn btn-outline" target="_blank">Instagram</a>` : ''}
          ${data.linkedin ? `<a href="https://linkedin.com/in/${data.linkedin}" class="btn btn-outline" target="_blank">LinkedIn</a>` : ''}
          ${data.github ? `<a href="https://github.com/${data.github}" class="btn btn-outline" target="_blank">GitHub</a>` : ''}
        </div>
      </div>
      ${data.avatarUrl ? `<img src="${data.avatarUrl}" alt="${data.name}" class="hero-avatar">` : ''}
    </div>

    <!-- Stats -->
    ${data.stats && data.stats.length > 0 ? `
    <div class="stats-grid">
      ${data.stats.map(s => `
        <div class="stat-card">
          <div class="stat-num">${s.value}</div>
          <div class="stat-txt">${s.label}</div>
        </div>
      `).join('')}
    </div>` : ''}

    <!-- About Me Detail -->
    ${data.aboutDetail ? `
    <h2 class="section-title">Tentang Saya</h2>
    <p style="font-size: 14.5px; line-height: 1.8; color: ${subtextColor}; margin-bottom: 30px;">
      ${data.aboutDetail}
    </p>` : ''}

    <!-- Services / Skills -->
    ${data.services && data.services.length > 0 ? `
    <h2 class="section-title">Keahlian &amp; Layanan</h2>
    <div class="skills-row">
      ${data.services.map(s => `<span class="skill-chip">${s}</span>`).join('')}
    </div>` : ''}

    <!-- Projects -->
    ${data.projects && data.projects.length > 0 ? `
    <h2 class="section-title">Proyek &amp; Karya Pilihan</h2>
    <div class="projects-grid">
      ${data.projects.map(p => `
        <div class="project-card">
          <div>
            <div class="project-tag">${p.tag}</div>
            <div class="project-title">${p.title}</div>
            <p class="project-desc">${p.desc}</p>
          </div>
          ${p.link ? `<a href="${p.link}" target="_blank" class="project-link">Lihat Detail Proyek →</a>` : ''}
        </div>
      `).join('')}
    </div>` : ''}

    <!-- Work Experience / Timeline -->
    ${data.experiences && data.experiences.length > 0 ? `
    <h2 class="section-title">Riwayat Karier &amp; Edukasi</h2>
    <div class="timeline">
      ${data.experiences.map(e => `
        <div class="timeline-item">
          <div class="timeline-period">${e.period}</div>
          <div class="timeline-role">${e.role}</div>
          <div class="timeline-company">${e.company}</div>
          <div class="timeline-desc">${e.desc}</div>
        </div>
      `).join('')}
    </div>` : ''}

    <!-- Testimonials -->
    ${data.testimonials && data.testimonials.length > 0 ? `
    <h2 class="section-title">Ulasan &amp; Testimoni</h2>
    <div class="testimonials-grid">
      ${data.testimonials.map(t => `
        <div class="testi-card">
          <div class="testi-quote">“${t.quote}”</div>
          <div class="testi-author">${t.name}</div>
          <div class="testi-role">${t.role}</div>
        </div>
      `).join('')}
    </div>` : ''}

    <footer>
      <span>© ${new Date().getFullYear()} ${data.name}. All rights reserved.</span>
      <span class="fernova-credit">Dibuat dengan <a href="https://portofolio-zt5s.vercel.app" target="_blank">FERNOVA Web Studio</a></span>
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
    showToast("Website HTML berhasil diunduh! Siap dibuka offline atau di-hosting.");
  };

  const handleCopyCode = () => {
    const html = generateStandaloneHTML();
    navigator.clipboard.writeText(html);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
    showToast("Seluruh kode HTML website berhasil disalin ke clipboard!");
  };

  const handleExportJSON = () => {
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${data.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}-config.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast("Konfigurasi website berhasil disimpan (.json)!");
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        setData(imported);
        showToast("Konfigurasi website berhasil dimuat dari file JSON!");
      } catch (err) {
        alert("File JSON tidak valid!");
      }
    };
    reader.readAsText(file);
  };

  const handleDeployWithFernova = () => {
    const msg = encodeURIComponent(
      `Halo FERNOVA Studio! Saya baru saja merancang website pribadi saya di FERNOVA Web Studio Builder:\n\nNama: ${data.name}\nProfesi: ${data.title}\nTheme: ${data.theme}\nJumlah Proyek: ${data.projects.length}\nWhatsApp: ${data.whatsapp}\n\nSaya ingin berkonsultasi untuk mendeploy website ini ke custom domain (.com / .fernova.site) atau mengembangkannya lebih lanjut.`
    );
    window.open(`https://wa.me/6281234567890?text=${msg}`, "_blank");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-xl animate-fade-in"
      onClick={onClose}
    >
      <motion.div
        className="relative w-full max-w-7xl h-[94vh] max-h-[920px] bg-[#070b16] border border-[#3b82f6]/30 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-[#f4f2ef]"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Navbar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-white/10 bg-[#0d1629]/90">
          <div className="flex items-center gap-3">
            <FernovaLogo size={30} />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm tracking-wide text-white font-['Space_Grotesk']">
                  FERNOVA WEB STUDIO
                </span>
                <span className="text-[9px] bg-[#ff8a3d]/20 text-[#ff8a3d] border border-[#ff8a3d]/40 px-2 py-0.5 rounded-full font-bold">
                  PRO BUILDER
                </span>
              </div>
              <p className="text-[10.5px] text-slate-400 hidden sm:block">
                Platform studio resmi untuk merancang, mengkostumisasi, dan mendeploy website pribadi Anda bersama FERNOVA
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Viewport Device Switcher */}
            <div className="hidden md:flex items-center bg-[#060b17] border border-white/10 rounded-lg p-1 text-xs">
              <button
                type="button"
                onClick={() => setDeviceMode("desktop")}
                className={`px-2.5 py-1 rounded flex items-center gap-1.5 transition ${
                  deviceMode === "desktop" ? "bg-[#3b82f6] text-white font-bold" : "text-slate-400 hover:text-white"
                }`}
                title="Pratinjau Laptop / Desktop"
              >
                <Laptop size={14} /> Desktop
              </button>
              <button
                type="button"
                onClick={() => setDeviceMode("tablet")}
                className={`px-2.5 py-1 rounded flex items-center gap-1.5 transition ${
                  deviceMode === "tablet" ? "bg-[#3b82f6] text-white font-bold" : "text-slate-400 hover:text-white"
                }`}
                title="Pratinjau Tablet"
              >
                <Tablet size={14} /> Tablet
              </button>
              <button
                type="button"
                onClick={() => setDeviceMode("mobile")}
                className={`px-2.5 py-1 rounded flex items-center gap-1.5 transition ${
                  deviceMode === "mobile" ? "bg-[#3b82f6] text-white font-bold" : "text-slate-400 hover:text-white"
                }`}
                title="Pratinjau Smartphone"
              >
                <Smartphone size={14} /> Mobile
              </button>
            </div>

            {/* Mobile View Toggle */}
            <div className="md:hidden flex bg-[#060b17] border border-white/10 rounded-lg p-1 text-xs">
              <button
                type="button"
                onClick={() => setActiveMobileView("edit")}
                className={`px-2.5 py-1 rounded ${activeMobileView === "edit" ? "bg-[#3b82f6] text-white font-bold" : "text-slate-400"}`}
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => setActiveMobileView("preview")}
                className={`px-2.5 py-1 rounded ${activeMobileView === "preview" ? "bg-[#3b82f6] text-white font-bold" : "text-slate-400"}`}
              >
                Preview
              </button>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition"
              aria-label="Tutup"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Modal Workspace: Left Panel (Controls) + Right Panel (Live Preview) */}
        <div className="flex-1 flex overflow-hidden">
          {/* LEFT PANEL: Comprehensive Editor */}
          <div
            className={`w-full lg:w-[460px] xl:w-[480px] flex-shrink-0 border-r border-white/10 flex flex-col bg-[#090e1c] ${
              activeMobileView === "preview" ? "hidden lg:flex" : "flex"
            }`}
          >
            {/* Editor Category Tabs */}
            <div className="flex border-b border-white/10 overflow-x-auto no-scrollbar bg-[#0b1224] p-1.5 gap-1 text-[11px] font-semibold">
              {[
                { id: "presets", label: "Presets", icon: Sparkles },
                { id: "profile", label: "Profil", icon: User },
                { id: "design", label: "Desain", icon: Palette },
                { id: "skills", label: "Keahlian", icon: Code },
                { id: "projects", label: "Proyek", icon: Layers },
                { id: "experience", label: "Karier", icon: Briefcase },
                { id: "testimonials", label: "Ulasan", icon: Star },
                { id: "contact", label: "Kontak", icon: MessageSquare }
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = editorSection === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setEditorSection(tab.id as any)}
                    className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 whitespace-nowrap transition ${
                      isActive
                        ? "bg-[#3b82f6] text-white shadow-sm font-bold"
                        : "text-slate-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <Icon size={12} /> {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Content Form Container */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-5 space-y-6">
              {/* TAB 1: PRESETS */}
              {editorSection === "presets" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                        <Sparkles size={14} className="text-[#ff8a3d]" /> 8 Template Profesi Siap Pakai
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Pilih satu untuk mengisi seluruh data & konten secara otomatis dalam 1 detik.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleRandomize}
                      className="text-xs bg-[#ff8a3d]/20 text-[#ff8a3d] border border-[#ff8a3d]/40 px-2.5 py-1 rounded-md font-bold hover:bg-[#ff8a3d]/30 flex items-center gap-1 transition"
                    >
                      <RefreshCw size={11} /> Acak Ide
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      { key: "developer", label: "Fullstack Developer", tag: "Web & Mobile", icon: "💻" },
                      { key: "designer", label: "UI/UX Designer", tag: "Design & Figma", icon: "🎨" },
                      { key: "creator", label: "Content Creator", tag: "Video & Media", icon: "🎥" },
                      { key: "business", label: "Digital Entrepreneur", tag: "Bisnis & Toko", icon: "💼" },
                      { key: "photographer", label: "Fotografer Komersial", tag: "Studio & Mode", icon: "📷" },
                      { key: "consultant", label: "Executive Consultant", tag: "Coaching & BUMN", icon: "📊" },
                      { key: "musician", label: "Music Producer", tag: "Audio & Scoring", icon: "🎧" },
                      { key: "architect", label: "Arsitek Tropis", tag: "Hunian & 3D", icon: "🏛️" }
                    ].map((p) => (
                      <button
                        key={p.key}
                        type="button"
                        onClick={() => handleApplyPreset(p.key)}
                        className="p-3 bg-[#0f172a] hover:bg-[#1e293b] border border-white/10 hover:border-[#3b82f6] rounded-xl text-left transition group"
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-base">{p.icon}</span>
                          <span className="text-xs font-bold text-white group-hover:text-[#3b82f6] transition">
                            {p.label}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-400 block">{p.tag}</span>
                      </button>
                    ))}
                  </div>

                  <div className="p-3.5 bg-[#0f172a]/60 border border-white/5 rounded-xl text-xs text-slate-400 space-y-1">
                    <div className="font-semibold text-slate-200 flex items-center gap-1">
                      💡 Tip Kustomisasi
                    </div>
                    <p>
                      Setelah memilih template di atas, Anda bisa bebas mengubah nama, foto, warna tema, proyek, dan kontak Anda di tab lainnya.
                    </p>
                  </div>
                </div>
              )}

              {/* TAB 2: PROFILE & BIO */}
              {editorSection === "profile" && (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Nama Lengkap / Brand</label>
                    <input
                      type="text"
                      value={data.name}
                      onChange={(e) => setData({ ...data, name: e.target.value })}
                      className="w-full px-3 py-2 bg-[#060b17] border border-white/10 rounded-lg text-sm text-white focus:border-[#3b82f6] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Peran / Profesi Utama</label>
                    <input
                      type="text"
                      value={data.title}
                      onChange={(e) => setData({ ...data, title: e.target.value })}
                      className="w-full px-3 py-2 bg-[#060b17] border border-white/10 rounded-lg text-sm text-white focus:border-[#3b82f6] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Tagline Status / Ketersediaan</label>
                    <input
                      type="text"
                      value={data.tagline}
                      onChange={(e) => setData({ ...data, tagline: e.target.value })}
                      placeholder="Contoh: Tersedia untuk proyek lepas & kolaborasi baru"
                      className="w-full px-3 py-2 bg-[#060b17] border border-white/10 rounded-lg text-sm text-white focus:border-[#3b82f6] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Bio / Pengantar Singkat</label>
                    <textarea
                      rows={3}
                      value={data.bio}
                      onChange={(e) => setData({ ...data, bio: e.target.value })}
                      className="w-full px-3 py-2 bg-[#060b17] border border-white/10 rounded-lg text-sm text-white focus:border-[#3b82f6] focus:outline-none resize-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Kisah Lengkap (Tentang Saya)</label>
                    <textarea
                      rows={3}
                      value={data.aboutDetail}
                      onChange={(e) => setData({ ...data, aboutDetail: e.target.value })}
                      placeholder="Ceritakan latar belakang, visi, dan keunikan karya Anda..."
                      className="w-full px-3 py-2 bg-[#060b17] border border-white/10 rounded-lg text-sm text-white focus:border-[#3b82f6] focus:outline-none resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-slate-400 block mb-1">Lokasi Domisili</label>
                      <input
                        type="text"
                        value={data.location}
                        onChange={(e) => setData({ ...data, location: e.target.value })}
                        className="w-full px-3 py-2 bg-[#060b17] border border-white/10 rounded-lg text-sm text-white focus:border-[#3b82f6] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 block mb-1">URL Foto Profil / Avatar</label>
                      <input
                        type="text"
                        value={data.avatarUrl}
                        onChange={(e) => setData({ ...data, avatarUrl: e.target.value })}
                        placeholder="https://..."
                        className="w-full px-3 py-2 bg-[#060b17] border border-white/10 rounded-lg text-sm text-white focus:border-[#3b82f6] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Stats customizer */}
                  <div>
                    <label className="text-xs text-slate-400 block mb-2">3 Angka Pencapaian (Statistik)</label>
                    <div className="space-y-2">
                      {data.stats.map((s, idx) => (
                        <div key={idx} className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={s.value}
                            onChange={(e) => {
                              const newStats = [...data.stats];
                              newStats[idx].value = e.target.value;
                              setData({ ...data, stats: newStats });
                            }}
                            placeholder="Nilai (e.g. 5+)"
                            className="px-3 py-1.5 bg-[#060b17] border border-white/10 rounded text-xs text-white"
                          />
                          <input
                            type="text"
                            value={s.label}
                            onChange={(e) => {
                              const newStats = [...data.stats];
                              newStats[idx].label = e.target.value;
                              setData({ ...data, stats: newStats });
                            }}
                            placeholder="Label (e.g. Tahun Pengalaman)"
                            className="px-3 py-1.5 bg-[#060b17] border border-white/10 rounded text-xs text-white"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: DESIGN & THEME */}
              {editorSection === "design" && (
                <div className="space-y-5">
                  <div>
                    <label className="text-xs text-slate-400 block mb-2 font-semibold">
                      Pilihan Tema Visual Website:
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      {[
                        { id: "nova-dark", name: "Midnight Nova", desc: "Dark Blue Cosmic Space", color: "#3B82F6" },
                        { id: "cyber-red", name: "Cyber Red", desc: "Bold High-Tech Studio", color: "#EF4444" },
                        { id: "clean-minimal", name: "Slate Minimal", desc: "Clean, Sleek & Modern", color: "#64748B" },
                        { id: "executive-navy", name: "Royal Executive", desc: "Corporate Professional Navy", color: "#2563EB" },
                        { id: "emerald-luxury", name: "Emerald Luxury", desc: "Rich Forest Green Prestige", color: "#059669" },
                        { id: "sunset-glow", name: "Sunset Amber", desc: "Warm Creative Golden Hour", color: "#F59E0B" },
                        { id: "clean-light", name: "Modern Clean Light", desc: "Bright Editorial Aesthetics", color: "#0F172A" }
                      ].map((th) => (
                        <button
                          key={th.id}
                          type="button"
                          onClick={() => setData({ ...data, theme: th.id as any })}
                          className={`p-3 rounded-xl border text-left transition ${
                            data.theme === th.id
                              ? "border-[#3b82f6] bg-[#3b82f6]/15 shadow-sm"
                              : "border-white/10 bg-[#0f172a] hover:border-white/30"
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: th.color }} />
                            <span className="text-xs font-bold text-white">{th.name}</span>
                          </div>
                          <p className="text-[10px] text-slate-400">{th.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-slate-400 block mb-2 font-semibold">
                      Warna Aksen Tombol & Sorotan:
                    </label>
                    <div className="flex items-center gap-2 flex-wrap">
                      {[
                        "#3B82F6", "#FF8A3D", "#EF4444", "#10B981", "#8B5CF6", "#F59E0B", "#EC4899", "#06B6D4"
                      ].map((hex) => (
                        <button
                          key={hex}
                          type="button"
                          onClick={() => setData({ ...data, accentColor: hex })}
                          className={`w-7 h-7 rounded-full border-2 transition ${
                            data.accentColor === hex ? "border-white scale-110 shadow-lg" : "border-transparent opacity-75 hover:opacity-100"
                          }`}
                          style={{ backgroundColor: hex }}
                          title={hex}
                        />
                      ))}
                      <div className="flex items-center gap-1.5 ml-2">
                        <span className="text-xs text-slate-400">Hex:</span>
                        <input
                          type="text"
                          value={data.accentColor}
                          onChange={(e) => setData({ ...data, accentColor: e.target.value })}
                          className="w-20 px-2 py-1 bg-[#060b17] border border-white/10 rounded text-xs text-white"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-slate-400 block mb-2 font-semibold">
                      Gaya Tipografi (Font Family):
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: "Space Grotesk", desc: "Modern Tech & Studio" },
                        { id: "Inter", desc: "Clean & International" },
                        { id: "Outfit", desc: "Contemporary & Friendly" },
                        { id: "Playfair Display", desc: "Luxury & Editorial Serif" }
                      ].map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setData({ ...data, fontFamily: f.id as any })}
                          className={`p-2.5 rounded-lg border text-left transition ${
                            data.fontFamily === f.id
                              ? "border-[#3b82f6] bg-[#3b82f6]/15"
                              : "border-white/10 bg-[#0f172a] hover:border-white/20"
                          }`}
                        >
                          <div className="text-xs font-bold text-white">{f.id}</div>
                          <div className="text-[10px] text-slate-400">{f.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: SKILLS & SERVICES */}
              {editorSection === "skills" && (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Tambah Keahlian / Layanan Baru</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleAddSkill()}
                        placeholder="Contoh: Motion Graphics, React.js..."
                        className="flex-1 px-3 py-2 bg-[#060b17] border border-white/10 rounded-lg text-sm text-white focus:border-[#3b82f6] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleAddSkill}
                        className="px-4 bg-[#3b82f6] text-white rounded-lg text-xs font-bold hover:bg-[#2563eb] transition flex items-center gap-1"
                      >
                        <Plus size={14} /> Tambah
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-slate-400 block mb-2 font-semibold">
                      Daftar Keahlian Aktif ({data.services.length}):
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {data.services.map((skill, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#1e293b] border border-white/10 text-white rounded-full text-xs"
                        >
                          {skill}
                          <button
                            type="button"
                            onClick={() => handleRemoveSkill(idx)}
                            className="text-slate-400 hover:text-red-400 transition"
                          >
                            <X size={12} />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: PROJECTS */}
              {editorSection === "projects" && (
                <div className="space-y-5">
                  {/* Add New Project */}
                  <div className="p-3.5 bg-[#0f172a] border border-white/10 rounded-xl space-y-3">
                    <span className="text-xs font-bold text-white flex items-center gap-1">
                      <Plus size={13} className="text-[#3b82f6]" /> Tambah Proyek Baru
                    </span>
                    <input
                      type="text"
                      placeholder="Judul Proyek..."
                      value={newProject.title}
                      onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                      className="w-full px-3 py-1.5 bg-[#060b17] border border-white/10 rounded text-xs text-white"
                    />
                    <input
                      type="text"
                      placeholder="Tag Kategori (e.g. Next.js • Design)..."
                      value={newProject.tag}
                      onChange={(e) => setNewProject({ ...newProject, tag: e.target.value })}
                      className="w-full px-3 py-1.5 bg-[#060b17] border border-white/10 rounded text-xs text-white"
                    />
                    <textarea
                      rows={2}
                      placeholder="Deskripsi singkat proyek..."
                      value={newProject.desc}
                      onChange={(e) => setNewProject({ ...newProject, desc: e.target.value })}
                      className="w-full px-3 py-1.5 bg-[#060b17] border border-white/10 rounded text-xs text-white resize-none"
                    />
                    <input
                      type="text"
                      placeholder="Tautan Link Proyek (Opsional: https://...)"
                      value={newProject.link}
                      onChange={(e) => setNewProject({ ...newProject, link: e.target.value })}
                      className="w-full px-3 py-1.5 bg-[#060b17] border border-white/10 rounded text-xs text-white"
                    />
                    <button
                      type="button"
                      onClick={handleAddProject}
                      className="w-full py-2 bg-[#3b82f6] text-white rounded text-xs font-bold hover:bg-[#2563eb] transition"
                    >
                      + Simpan Proyek ke Portofolio
                    </button>
                  </div>

                  {/* List of current projects */}
                  <div className="space-y-2.5">
                    <label className="text-xs text-slate-400 font-semibold block">
                      Daftar Proyek Aktif ({data.projects.length}):
                    </label>
                    {data.projects.map((proj, idx) => (
                      <div key={idx} className="p-3 bg-[#0a1020] border border-white/10 rounded-xl relative group">
                        <button
                          type="button"
                          onClick={() => handleRemoveProject(idx)}
                          className="absolute top-2.5 right-2.5 text-slate-500 hover:text-red-400 transition"
                          title="Hapus proyek"
                        >
                          <Trash2 size={13} />
                        </button>
                        <span className="text-[10px] font-bold text-[#3b82f6] uppercase tracking-wider block">
                          {proj.tag}
                        </span>
                        <div className="text-xs font-bold text-white mt-0.5">{proj.title}</div>
                        <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">{proj.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 6: EXPERIENCE & CAREER */}
              {editorSection === "experience" && (
                <div className="space-y-5">
                  <div className="p-3.5 bg-[#0f172a] border border-white/10 rounded-xl space-y-3">
                    <span className="text-xs font-bold text-white flex items-center gap-1">
                      <Plus size={13} className="text-[#3b82f6]" /> Tambah Riwayat Karier / Studi
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Periode (e.g. 2022 — 2024)"
                        value={newExp.period}
                        onChange={(e) => setNewExp({ ...newExp, period: e.target.value })}
                        className="px-3 py-1.5 bg-[#060b17] border border-white/10 rounded text-xs text-white"
                      />
                      <input
                        type="text"
                        placeholder="Perusahaan / Instansi"
                        value={newExp.company}
                        onChange={(e) => setNewExp({ ...newExp, company: e.target.value })}
                        className="px-3 py-1.5 bg-[#060b17] border border-white/10 rounded text-xs text-white"
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="Jabatan / Peran (e.g. Senior Frontend)"
                      value={newExp.role}
                      onChange={(e) => setNewExp({ ...newExp, role: e.target.value })}
                      className="w-full px-3 py-1.5 bg-[#060b17] border border-white/10 rounded text-xs text-white"
                    />
                    <textarea
                      rows={2}
                      placeholder="Penjelasan tanggung jawab..."
                      value={newExp.desc}
                      onChange={(e) => setNewExp({ ...newExp, desc: e.target.value })}
                      className="w-full px-3 py-1.5 bg-[#060b17] border border-white/10 rounded text-xs text-white resize-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddExperience}
                      className="w-full py-2 bg-[#3b82f6] text-white rounded text-xs font-bold hover:bg-[#2563eb] transition"
                    >
                      + Simpan Riwayat Karier
                    </button>
                  </div>

                  <div className="space-y-2">
                    {data.experiences.map((exp, idx) => (
                      <div key={idx} className="p-3 bg-[#0a1020] border border-white/10 rounded-xl relative">
                        <button
                          type="button"
                          onClick={() => handleRemoveExperience(idx)}
                          className="absolute top-2.5 right-2.5 text-slate-500 hover:text-red-400 transition"
                        >
                          <Trash2 size={13} />
                        </button>
                        <span className="text-[10px] text-[#ff8a3d] font-bold">{exp.period}</span>
                        <div className="text-xs font-bold text-white">{exp.role}</div>
                        <div className="text-[11px] text-slate-400">{exp.company}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 7: TESTIMONIALS */}
              {editorSection === "testimonials" && (
                <div className="space-y-5">
                  <div className="p-3.5 bg-[#0f172a] border border-white/10 rounded-xl space-y-3">
                    <span className="text-xs font-bold text-white flex items-center gap-1">
                      <Plus size={13} className="text-[#3b82f6]" /> Tambah Testimoni / Ulasan Klien
                    </span>
                    <input
                      type="text"
                      placeholder="Nama Pemberi Ulasan (e.g. Budi Santoso)"
                      value={newTestimonial.name}
                      onChange={(e) => setNewTestimonial({ ...newTestimonial, name: e.target.value })}
                      className="w-full px-3 py-1.5 bg-[#060b17] border border-white/10 rounded text-xs text-white"
                    />
                    <input
                      type="text"
                      placeholder="Jabatan / Perusahaan (e.g. CEO at TechNusa)"
                      value={newTestimonial.role}
                      onChange={(e) => setNewTestimonial({ ...newTestimonial, role: e.target.value })}
                      className="w-full px-3 py-1.5 bg-[#060b17] border border-white/10 rounded text-xs text-white"
                    />
                    <textarea
                      rows={2}
                      placeholder="Isi ulasan atau kutipan..."
                      value={newTestimonial.quote}
                      onChange={(e) => setNewTestimonial({ ...newTestimonial, quote: e.target.value })}
                      className="w-full px-3 py-1.5 bg-[#060b17] border border-white/10 rounded text-xs text-white resize-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddTestimonial}
                      className="w-full py-2 bg-[#3b82f6] text-white rounded text-xs font-bold hover:bg-[#2563eb] transition"
                    >
                      + Simpan Testimoni
                    </button>
                  </div>

                  <div className="space-y-2">
                    {data.testimonials.map((testi, idx) => (
                      <div key={idx} className="p-3 bg-[#0a1020] border border-white/10 rounded-xl relative">
                        <button
                          type="button"
                          onClick={() => handleRemoveTestimonial(idx)}
                          className="absolute top-2.5 right-2.5 text-slate-500 hover:text-red-400 transition"
                        >
                          <Trash2 size={13} />
                        </button>
                        <p className="text-[11px] text-slate-300 italic mb-1.5">“{testi.quote}”</p>
                        <div className="text-xs font-bold text-white">{testi.name}</div>
                        <div className="text-[10px] text-slate-400">{testi.role}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 8: CONTACT & SOCIAL */}
              {editorSection === "contact" && (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Nomor WhatsApp (Contoh: 6281234567890)</label>
                    <input
                      type="text"
                      value={data.whatsapp}
                      onChange={(e) => setData({ ...data, whatsapp: e.target.value })}
                      className="w-full px-3 py-2 bg-[#060b17] border border-white/10 rounded-lg text-sm text-white focus:border-[#3b82f6] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Email Profesional</label>
                    <input
                      type="email"
                      value={data.email}
                      onChange={(e) => setData({ ...data, email: e.target.value })}
                      className="w-full px-3 py-2 bg-[#060b17] border border-white/10 rounded-lg text-sm text-white focus:border-[#3b82f6] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Username Instagram (tanpa @)</label>
                    <input
                      type="text"
                      value={data.instagram}
                      onChange={(e) => setData({ ...data, instagram: e.target.value })}
                      className="w-full px-3 py-2 bg-[#060b17] border border-white/10 rounded-lg text-sm text-white focus:border-[#3b82f6] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-slate-400 block mb-1">Username LinkedIn</label>
                      <input
                        type="text"
                        value={data.linkedin}
                        onChange={(e) => setData({ ...data, linkedin: e.target.value })}
                        className="w-full px-3 py-2 bg-[#060b17] border border-white/10 rounded-lg text-sm text-white focus:border-[#3b82f6] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 block mb-1">Username GitHub</label>
                      <input
                        type="text"
                        value={data.github}
                        onChange={(e) => setData({ ...data, github: e.target.value })}
                        className="w-full px-3 py-2 bg-[#060b17] border border-white/10 rounded-lg text-sm text-white focus:border-[#3b82f6] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Website Pribadi / Portofolio Lain</label>
                    <input
                      type="text"
                      value={data.website}
                      onChange={(e) => setData({ ...data, website: e.target.value })}
                      placeholder="https://..."
                      className="w-full px-3 py-2 bg-[#060b17] border border-white/10 rounded-lg text-sm text-white focus:border-[#3b82f6] focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Config Backup / Restore Bar */}
            <div className="px-5 py-2.5 border-t border-white/10 bg-[#080c18] flex items-center justify-between text-xs text-slate-400">
              <span className="text-[11px]">Simpan / Buka Proyek:</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportJSON}
                  className="px-2.5 py-1 bg-white/5 hover:bg-white/10 rounded border border-white/10 text-slate-300 transition"
                  title="Unduh backup data konfigurasi website (.json)"
                >
                  Ekspor .json
                </button>
                <label className="px-2.5 py-1 bg-white/5 hover:bg-white/10 rounded border border-white/10 text-slate-300 transition cursor-pointer">
                  Impor .json
                  <input type="file" accept=".json" onChange={handleImportJSON} className="hidden" />
                </label>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: Live Interactive Preview */}
          <div
            className={`flex-1 bg-[#04060c] p-3 sm:p-6 flex flex-col items-center justify-center overflow-hidden ${
              activeMobileView === "edit" ? "hidden lg:flex" : "flex"
            }`}
          >
            {/* Simulation Device Frame Container */}
            <div
              className={`w-full h-full flex flex-col bg-[#0b0e14] border border-white/10 shadow-2xl transition-all duration-300 overflow-hidden ${
                deviceMode === "desktop"
                  ? "max-w-5xl rounded-2xl"
                  : deviceMode === "tablet"
                  ? "max-w-xl rounded-3xl border-4 border-slate-700"
                  : "max-w-[370px] rounded-[36px] border-8 border-slate-800 shadow-[0_0_50px_rgba(0,0,0,0.9)]"
              }`}
            >
              {/* Browser Simulation Header */}
              <div className="bg-[#121622] px-4 py-2 border-b border-white/10 flex items-center justify-between flex-shrink-0 text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block" />
                </div>
                <div className="bg-[#080b12] text-slate-400 px-4 py-1 rounded-full text-[11px] font-mono flex items-center gap-2 border border-white/5 truncate max-w-[260px]">
                  <Globe size={11} className="text-[#3b82f6]" />
                  <span className="text-slate-200">
                    https://{data.name.toLowerCase().replace(/[^a-z0-9]/g, "")}.fernova.site
                  </span>
                </div>
                <span className="text-[10px] text-emerald-400 font-bold hidden sm:inline">
                  ● LIVE
                </span>
              </div>

              {/* Inner Website Document Preview */}
              <div
                className="flex-1 overflow-y-auto custom-scrollbar p-6 sm:p-8 space-y-8"
                style={{
                  backgroundColor: curTheme.bg,
                  color: curTheme.text,
                  fontFamily: `'${data.fontFamily || "Space Grotesk"}', sans-serif`
                }}
              >
                {/* Hero Header in Preview */}
                <div className="flex items-start justify-between gap-6 flex-wrap-reverse sm:flex-nowrap">
                  <div className="space-y-3 flex-1">
                    <div
                      className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold"
                      style={{
                        backgroundColor: `${data.accentColor}18`,
                        color: data.accentColor,
                        border: `1px solid ${data.accentColor}40`
                      }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: data.accentColor }} />
                      <span>{data.tagline || "TERSEDIA UNTUK KOLABORASI"}</span>
                    </div>

                    <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                      Halo, Saya {data.name}
                    </h1>

                    <div className="text-base sm:text-lg font-semibold" style={{ color: data.accentColor }}>
                      {data.title}
                    </div>

                    <p className="text-xs sm:text-sm leading-relaxed" style={{ color: curTheme.subtext }}>
                      {data.bio}
                    </p>

                    {/* Preview Buttons */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      <button
                        type="button"
                        className="px-4 py-2 rounded-xl text-xs font-bold text-white transition shadow-md"
                        style={{ backgroundColor: data.accentColor }}
                      >
                        Hubungi via WhatsApp →
                      </button>
                      <button
                        type="button"
                        className="px-4 py-2 rounded-xl text-xs font-bold border"
                        style={{
                          backgroundColor: curTheme.card,
                          color: curTheme.text,
                          borderColor: `${curTheme.border}60`
                        }}
                      >
                        Kirim Email
                      </button>
                    </div>
                  </div>

                  {data.avatarUrl && (
                    <img
                      src={data.avatarUrl}
                      alt={data.name}
                      className="w-20 h-20 sm:w-28 sm:h-28 rounded-2xl object-cover border-2 shadow-xl flex-shrink-0"
                      style={{ borderColor: data.accentColor }}
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = "none";
                      }}
                    />
                  )}
                </div>

                {/* Stats in Preview */}
                {data.stats && data.stats.length > 0 && (
                  <div className="grid grid-cols-3 gap-3">
                    {data.stats.map((s, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl border text-center"
                        style={{
                          backgroundColor: curTheme.card,
                          borderColor: `${curTheme.border}40`
                        }}
                      >
                        <div className="text-xl font-extrabold font-['Space_Grotesk']" style={{ color: data.accentColor }}>
                          {s.value}
                        </div>
                        <div className="text-[10px] mt-0.5" style={{ color: curTheme.subtext }}>
                          {s.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* About Me in Preview */}
                {data.aboutDetail && (
                  <div className="space-y-2">
                    <h3 className="text-sm font-bold tracking-wider uppercase flex items-center gap-1.5" style={{ color: data.accentColor }}>
                      Tentang Saya
                    </h3>
                    <p className="text-xs leading-relaxed" style={{ color: curTheme.subtext }}>
                      {data.aboutDetail}
                    </p>
                  </div>
                )}

                {/* Skills in Preview */}
                {data.services && data.services.length > 0 && (
                  <div className="space-y-2.5">
                    <h3 className="text-sm font-bold tracking-wider uppercase" style={{ color: data.accentColor }}>
                      Keahlian &amp; Layanan
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {data.services.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-full text-xs font-semibold border"
                          style={{
                            backgroundColor: curTheme.card,
                            borderColor: `${curTheme.border}60`,
                            color: curTheme.text
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Projects in Preview */}
                {data.projects && data.projects.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold tracking-wider uppercase" style={{ color: data.accentColor }}>
                      Proyek &amp; Karya Pilihan
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {data.projects.map((proj, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl border flex flex-col justify-between"
                          style={{
                            backgroundColor: curTheme.card,
                            borderColor: `${curTheme.border}50`
                          }}
                        >
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-wider block mb-1" style={{ color: data.accentColor }}>
                              {proj.tag}
                            </span>
                            <h4 className="text-sm font-bold mb-1.5">{proj.title}</h4>
                            <p className="text-xs line-clamp-3 mb-3" style={{ color: curTheme.subtext }}>
                              {proj.desc}
                            </p>
                          </div>
                          {proj.link && (
                            <span className="text-[11px] font-bold flex items-center gap-1 mt-auto" style={{ color: data.accentColor }}>
                              Lihat Karya <ExternalLink size={10} />
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Work Experience in Preview */}
                {data.experiences && data.experiences.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold tracking-wider uppercase" style={{ color: data.accentColor }}>
                      Riwayat Karier
                    </h3>
                    <div className="border-l-2 pl-4 space-y-4" style={{ borderColor: `${curTheme.border}60` }}>
                      {data.experiences.map((exp, idx) => (
                        <div key={idx} className="relative">
                          <span className="text-[10px] font-bold block" style={{ color: data.accentColor }}>
                            {exp.period}
                          </span>
                          <div className="text-xs font-bold">{exp.role}</div>
                          <div className="text-[11px]" style={{ color: curTheme.subtext }}>{exp.company}</div>
                          <p className="text-[11px] mt-1" style={{ color: curTheme.subtext }}>{exp.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Testimonials in Preview */}
                {data.testimonials && data.testimonials.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold tracking-wider uppercase" style={{ color: data.accentColor }}>
                      Ulasan &amp; Testimoni
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {data.testimonials.map((t, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-xl border text-xs"
                          style={{
                            backgroundColor: curTheme.card,
                            borderColor: `${curTheme.border}50`
                          }}
                        >
                          <p className="italic mb-2" style={{ color: curTheme.subtext }}>“{t.quote}”</p>
                          <div className="font-bold">{t.name}</div>
                          <div className="text-[10px]" style={{ color: data.accentColor }}>{t.role}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Preview Footer */}
                <div
                  className="pt-6 border-t flex flex-wrap justify-between items-center text-[11px]"
                  style={{
                    borderColor: `${curTheme.border}40`,
                    color: curTheme.subtext
                  }}
                >
                  <span>© {new Date().getFullYear()} {data.name}</span>
                  <span className="font-bold" style={{ color: data.accentColor }}>
                    Dibuat dengan FERNOVA Instant Web Studio
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Footer Bar */}
        <div className="px-4 sm:px-6 py-3 border-t border-white/10 bg-[#070b16] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-400 text-xs">
            <ShieldCheck size={16} className="text-emerald-400" />
            <span className="hidden sm:inline">
              Lisensi Komersial FERNOVA Studio — Siap Deploy &amp; Kustomisasi Resmi
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={handleCopyCode}
              className="px-3.5 py-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-xl font-bold transition flex items-center gap-1.5"
            >
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              <span>{copied ? "Kode Disalin!" : "Salin HTML"}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadHTML}
              className="px-4 py-2 bg-gradient-to-r from-[#ff8a3d] to-[#ff6a1a] hover:brightness-110 text-[#0b1f44] font-extrabold rounded-xl shadow-lg transition flex items-center gap-1.5"
            >
              <Download size={14} />
              <span>Download Website (.html)</span>
            </button>

            <button
              type="button"
              onClick={handleDeployWithFernova}
              className="px-4 py-2 bg-gradient-to-r from-[#3b82f6] to-[#1d4ed8] hover:brightness-110 text-white font-extrabold rounded-xl shadow-lg transition flex items-center gap-1.5"
            >
              <Send size={14} />
              <span>Deploy via FERNOVA</span>
            </button>
          </div>
        </div>

        {/* Global Mini Toast Notification */}
        {toast && (
          <div className="absolute top-16 left-1/2 -translate-x-1/2 z-50 bg-[#1e293b] text-white px-4 py-2 rounded-xl border border-white/20 shadow-2xl text-xs font-bold animate-bounce flex items-center gap-2">
            <Sparkles size={14} className="text-[#ff8a3d]" />
            <span>{toast}</span>
          </div>
        )}
      </motion.div>
    </div>
  );
}
