"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  MessageSquare, X, Send, Sparkles, ArrowRight, ExternalLink,
  Bot, User, ChevronRight, PhoneCall, CheckCircle2, RotateCcw
} from "lucide-react";
import FernovaLogo from "@/components/FernovaLogo";
import templatesData from "@/data/templates.json";
import { TemplateData } from "@/lib/templateGenerators";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: string;
  suggestedActions?: {
    label: string;
    action: "template" | "builder" | "whatsapp" | "pricing";
    payload?: string;
  }[];
  recommendedTemplate?: TemplateData;
}

interface WebConsultantChatbotProps {
  onOpenBuilder?: (presetKey?: string) => void;
  onSelectTemplate?: (template: TemplateData) => void;
}

export default function WebConsultantChatbot({
  onOpenBuilder,
  onSelectTemplate
}: WebConsultantChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpenedBefore, setHasOpenedBefore] = useState(false);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-1",
      sender: "bot",
      text: "Halo! Saya **Nova**, AI Web Consultant resmi FERNOVA Studio. ✦\n\nSaya siap membantu Anda menemukan konsep website terbaik, memilih template yang pas, atau merancang website kustom untuk portofolio dan bisnis Anda.",
      timestamp: "Baru saja",
      suggestedActions: [
        { label: "💼 Portofolio Pribadi", action: "builder", payload: "developer" },
        { label: "🏢 Website Profil Bisnis", action: "template", payload: "tpl-corporate" },
        { label: "🛒 Toko Online / E-Commerce", action: "template", payload: "tpl-ecommerce" },
        { label: "💰 Rincian Harga & Paket", action: "pricing" },
        { label: "💬 Chat Langsung Ferdinand", action: "whatsapp" }
      ]
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setHasOpenedBefore(true);
    }
  }, [isOpen, messages, isTyping]);

  const getCurrentTimeStr = () => {
    const d = new Date();
    return d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
  };

  const handleSendMessage = (textToSend?: string) => {
    const q = (textToSend || inputMessage).trim();
    if (!q) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: q,
      timestamp: getCurrentTimeStr()
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputMessage("");
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = generateConsultantResponse(q);
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 750);
  };

  const generateConsultantResponse = (rawQuery: string): ChatMessage => {
    const query = rawQuery.toLowerCase();
    const time = getCurrentTimeStr();

    // 1. Pricing & Paket Biaya
    if (
      query.includes("biaya") ||
      query.includes("harga") ||
      query.includes("paket") ||
      query.includes("tarif") ||
      query.includes("berapa")
    ) {
      return {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: `Di **FERNOVA Studio**, kami menyediakan 3 pilihan opsi pembuatan website berlisensi resmi:\n\n1. **Template Satuan Siap Pakai** (Rp 129.000 – Rp 179.000)\n   Akses source code HTML5 responsive lengkap, siap hosting sendiri atau via FERNOVA.\n\n2. **Master 10-in-1 Template Pack** (Rp 299.000 — Diskon 80%)\n   Semua 10 template (SaaS, Agency, Law, E-Commerce, Creator, Resto, Properti, Klinik, Event, Edukasi) + Lisensi Komersial.\n\n3. **Layanan Custom Web Development Penuh** (Mulai Rp 1.500.000+)\n   Dikerjakan khusus oleh Ferdinand Leandro: desain UI eksklusif, domain .com/.id, server cloud, CMS, dan integrasi WhatsApp payment.`,
        timestamp: time,
        suggestedActions: [
          { label: "📦 Beli Master Pack (Rp 299rb)", action: "whatsapp", payload: "Beli Master Pack" },
          { label: "⚡ Buka 1-Klik Studio Builder", action: "builder", payload: "developer" },
          { label: "💬 Tanya Ferdinand via WA", action: "whatsapp", payload: "Konsultasi Custom Web" }
        ]
      };
    }

    // 2. Personal Portfolio / CV
    if (
      query.includes("portofolio") ||
      query.includes("portfolio") ||
      query.includes("cv") ||
      query.includes("resume") ||
      query.includes("pribadi") ||
      query.includes("personal")
    ) {
      const tpl = (templatesData as TemplateData[]).find((t) => t.id === "tpl-creator");
      return {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: `Untuk **Website Portofolio Pribadi**, ada 2 cara tercepat:\n\n✨ **Cara 1: Gunakan FERNOVA 1-Click Studio Builder**\nAnda bisa langsung memilih profesi (Developer, Designer, Creator, Fotografer, dll), isi nama, dan kustomisasi konten secara instan.\n\n✨ **Cara 2: Template NovaCraft — Creator & Influencer**\nDesain editorial bento-grid elegan dengan showcase karya, video reels, dan link sponsor.`,
        timestamp: time,
        recommendedTemplate: tpl,
        suggestedActions: [
          { label: "⚡ Buka 1-Click Studio Builder", action: "builder", payload: "developer" },
          { label: "Lihat Template NovaCraft", action: "template", payload: "tpl-creator" }
        ]
      };
    }

    // 3. Toko Online / E-Commerce
    if (
      query.includes("toko") ||
      query.includes("shop") ||
      query.includes("jual") ||
      query.includes("e-commerce") ||
      query.includes("produk") ||
      query.includes("baju") ||
      query.includes("olshop")
    ) {
      const tpl = (templatesData as TemplateData[]).find((t) => t.id === "tpl-ecommerce");
      return {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: `Untuk bisnis ritel dan penjualan online, kami sangat merekomendasikan template **VogueStore — Luxe Digital Store** (Rp 159.000).\n\nFitur unggulan:\n• Keranjang belanja instan & filter kategori katalog\n• Tombol checkout langsung terhubung ke WhatsApp otomatis\n• Banner flash-sale dan ulasan pembeli bintang 5.`,
        timestamp: time,
        recommendedTemplate: tpl,
        suggestedActions: [
          { label: "Lihat Demo VogueStore", action: "template", payload: "tpl-ecommerce" },
          { label: "💬 Pesan Lisensi via WA", action: "whatsapp", payload: "Lisensi VogueStore" }
        ]
      };
    }

    // 4. Perusahaan / Corporate / Law / Konsultan
    if (
      query.includes("perusahaan") ||
      query.includes("bisnis") ||
      query.includes("kantor") ||
      query.includes("corporate") ||
      query.includes("law") ||
      query.includes("hukum") ||
      query.includes("konsultan") ||
      query.includes("pt") ||
      query.includes("cv.")
    ) {
      const tpl = (templatesData as TemplateData[]).find((t) => t.id === "tpl-corporate");
      return {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: `Untuk citra kredibilitas tinggi, template **LexisConsult — Corporate & Advisory** (Rp 169.000) adalah standar terbaik.\n\nFitur:\n• Desain berwibawa Midnight Blue & Clean Typography\n• Profil eksekutif & riwayat kasus sukses\n• Formulir appointment klien & peta kantor interaktif.`,
        timestamp: time,
        recommendedTemplate: tpl,
        suggestedActions: [
          { label: "Lihat Demo LexisConsult", action: "template", payload: "tpl-corporate" },
          { label: "Buka Preset Bisnis di Studio", action: "builder", payload: "business" }
        ]
      };
    }

    // 5. Kuliner / Resto / Cafe
    if (
      query.includes("makan") ||
      query.includes("resto") ||
      query.includes("restoran") ||
      query.includes("cafe") ||
      query.includes("kafe") ||
      query.includes("kopi") ||
      query.includes("kuliner")
    ) {
      const tpl = (templatesData as TemplateData[]).find((t) => t.id === "tpl-dining");
      return {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: `Untuk industri F&B, template **GustoBistro — Gourmet Dining & Bar** (Rp 149.000) dirancang untuk memikat selera audiens Anda.\n\nFitur:\n• Buku menu digital interaktif dengan foto hidangan HD\n• Modul reservasi meja via WhatsApp / Email\n• Jam operasional & integrasi Google Maps.`,
        timestamp: time,
        recommendedTemplate: tpl,
        suggestedActions: [
          { label: "Lihat Demo GustoBistro", action: "template", payload: "tpl-dining" },
          { label: "💬 Hubungi via WhatsApp", action: "whatsapp", payload: "Lisensi GustoBistro" }
        ]
      };
    }

    // 6. Properti / Real Estate / Arsitektur
    if (
      query.includes("properti") ||
      query.includes("rumah") ||
      query.includes("vila") ||
      query.includes("villa") ||
      query.includes("arsitek") ||
      query.includes("tanah") ||
      query.includes("estate")
    ) {
      const tpl = (templatesData as TemplateData[]).find((t) => t.id === "tpl-property");
      return {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: `Template **PrimeEstate — Luxury Real Estate** (Rp 179.000) adalah pilihan utama untuk developer properti, broker, dan arsitek.\n\nFitur:\n• Filter spesifikasi unit (kamar, luas tanah, harga)\n• Virtual tour showcase & denah lantai\n• Tombol jadwalkan survei lokasi langsung.`,
        timestamp: time,
        recommendedTemplate: tpl,
        suggestedActions: [
          { label: "Lihat Demo PrimeEstate", action: "template", payload: "tpl-property" },
          { label: "Buka Studio Arsitek", action: "builder", payload: "architect" }
        ]
      };
    }

    // 7. Klinik / Dokter / Rumah Sakit / Medis
    if (
      query.includes("klinik") ||
      query.includes("dokter") ||
      query.includes("medis") ||
      query.includes("gigi") ||
      query.includes("sehat") ||
      query.includes("obat")
    ) {
      const tpl = (templatesData as TemplateData[]).find((t) => t.id === "tpl-clinic");
      return {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: `Template **VitaCare — Modern Clinic & Wellness** (Rp 159.000) menghadirkan nuansa bersih, terpercaya, dan ramah pasien.\n\nFitur:\n• Jadwal praktik dokter & keahlian spesialis\n• Form konsultasi & janji temu online\n• Edukasi kesehatan & testimoni pasien puas.`,
        timestamp: time,
        recommendedTemplate: tpl,
        suggestedActions: [
          { label: "Lihat Demo VitaCare", action: "template", payload: "tpl-clinic" },
          { label: "💬 Konsultasi via WhatsApp", action: "whatsapp", payload: "Lisensi VitaCare" }
        ]
      };
    }

    // 8. Event / Konser / Festival
    if (
      query.includes("event") ||
      query.includes("acara") ||
      query.includes("konser") ||
      query.includes("festival") ||
      query.includes("tiket") ||
      query.includes("lomba")
    ) {
      const tpl = (templatesData as TemplateData[]).find((t) => t.id === "tpl-event");
      return {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: `Template **PulseFest — Live Festival & Summit** (Rp 139.000) dirancang dengan energi tinggi untuk mendongkrak penjualan tiket acara Anda.\n\nFitur:\n• Hitung mundur acara (countdown timer live)\n• Lineup musisi / pembicara dengan modal bio\n• Tabel harga tiket (Early Bird, Presale, VIP) & link pembelian.`,
        timestamp: time,
        recommendedTemplate: tpl,
        suggestedActions: [
          { label: "Lihat Demo PulseFest", action: "template", payload: "tpl-event" },
          { label: "💬 Tanya Pemesanan Tiket Web", action: "whatsapp", payload: "Lisensi PulseFest" }
        ]
      };
    }

    // 9. Alur / Cara Pembuatan / Langkah
    if (
      query.includes("alur") ||
      query.includes("cara") ||
      query.includes("langkah") ||
      query.includes("proses") ||
      query.includes("tahap") ||
      query.includes("gimana")
    ) {
      return {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: `Alur pembuatan website di FERNOVA sangat cepat dan transparan:\n\n1. **Konsultasi Kebutuhan** (via chat ini atau WhatsApp)\n2. **Pilih Opsi**:\n   • Gunakan *1-Click Studio Builder* untuk edit mandiri\n   • Beli *Template Pack* berlisensi\n   • Pesan *Full-Service Custom Web* ke tim Ferdinand Leandro\n3. **Kustomisasi & Isi Konten** (teks, foto, logo, layanan)\n4. **Peluncuran & Domain Live** (.com / .id / .fernova.site) siap dikunjungi publik dalam 1x24 jam hingga 5 hari kerja (tergantung kompleksitas).`,
        timestamp: time,
        suggestedActions: [
          { label: "⚡ Buka 1-Click Studio", action: "builder", payload: "developer" },
          { label: "💬 Diskusi Langsung via WA", action: "whatsapp", payload: "Konsultasi Alur Web" }
        ]
      };
    }

    // 10. Domain & Hosting
    if (
      query.includes("domain") ||
      query.includes("hosting") ||
      query.includes("server") ||
      query.includes(".com") ||
      query.includes("online")
    ) {
      return {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: `Tentu saja! FERNOVA menyediakan layanan **Full-Managed Deployment**:\n\n• Pembelian & konfigurasi domain resmi (.com, .id, .co.id, .net, dll)\n• Setup Cloud Hosting kencang (Vercel / Cloudflare / VPS)\n• Sertifikat keamanan SSL gratis seumur hidup (HTTPS)\n• Setup email bisnis profesional (contoh: *nama@domainanda.com*).\n\nAnda tidak perlu pusing soal teknis — tim kami yang siapkan semuanya sampai live!`,
        timestamp: time,
        suggestedActions: [
          { label: "💬 Hubungi Ferdinand untuk Domain", action: "whatsapp", payload: "Konsultasi Domain & Hosting" }
        ]
      };
    }

    // Default Fallback Response
    return {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: `Terima kasih! Mengenai kebutuhan website Anda: **"${rawQuery}"**, Ferdinand Leandro dan studio FERNOVA siap merealisasikannya secara profesional.\n\nApakah Anda ingin mencoba merancang tampilan awal di **1-Click Web Studio**, melihat katalog **10 Template Pack**, atau langsung berkonsultasi detail via WhatsApp?`,
      timestamp: time,
      suggestedActions: [
        { label: "⚡ Buka 1-Click Studio Builder", action: "builder", payload: "developer" },
        { label: "📦 Lihat Master Template Pack", action: "template", payload: "tpl-saas" },
        { label: "💬 Chat WhatsApp Ferdinand", action: "whatsapp", payload: rawQuery }
      ]
    };
  };

  const handleActionClick = (action: { label: string; action: string; payload?: string }) => {
    if (action.action === "builder") {
      onOpenBuilder?.(action.payload || "developer");
      setIsOpen(false);
    } else if (action.action === "template") {
      const found = (templatesData as TemplateData[]).find((t) => t.id === action.payload);
      if (found) {
        onSelectTemplate?.(found);
        setIsOpen(false);
      }
    } else if (action.action === "pricing") {
      handleSendMessage("Berapa rincian harga dan paket website di FERNOVA?");
    } else if (action.action === "whatsapp") {
      const queryText = action.payload || "Halo FERNOVA Studio! Saya ingin berkonsultasi seputar pembuatan website.";
      const msg = encodeURIComponent(
        `Halo Ferdinand Leandro / FERNOVA Studio! Saya sedang membuka konsultasi di website dan ingin berdiskusi lebih lanjut mengenai:\n\n"${queryText}"\n\nMohon informasi rekomendasi terbaiknya.`
      );
      window.open(`https://wa.me/6281234567890?text=${msg}`, "_blank");
    }
  };

  return (
    <>
      {/* Floating Chat Trigger Button */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2 select-none animate-fade-in">
        {/* Teaser notification bubble if not opened yet */}
        {!isOpen && !hasOpenedBefore && (
          <div
            onClick={() => setIsOpen(true)}
            className="cursor-pointer max-w-[260px] p-3 rounded-2xl bg-[#0b1f44]/95 border border-[#3b82f6]/40 shadow-2xl backdrop-blur-md text-xs text-slate-200 flex items-start gap-2.5 animate-bounce"
            style={{ animationDuration: "3s" }}
          >
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#3b82f6] to-[#ff8a3d] flex-shrink-0 flex items-center justify-center text-[10px] text-white font-bold">
              ✦
            </div>
            <div>
              <div className="font-bold text-white flex items-center gap-1">
                Konsultasi Website <span className="text-[#ff8a3d]">✦</span>
              </div>
              <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
                Bingung konsep website yang cocok? Tanya saya di sini!
              </p>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setHasOpenedBefore(true);
              }}
              className="text-slate-400 hover:text-white p-0.5"
              aria-label="Tutup pesan"
            >
              <X size={12} />
            </button>
          </div>
        )}

        {/* Floating Bubble Pill */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`flex items-center gap-2.5 px-4 py-3 rounded-full font-bold text-xs tracking-wide shadow-2xl transition-all duration-300 border ${
            isOpen
              ? "bg-[#0b1f44] text-white border-white/20 hover:bg-[#13223f]"
              : "bg-gradient-to-r from-[#0b1f44] via-[#1d4ed8] to-[#ff8a3d] text-white border-[#3b82f6]/50 hover:scale-105 hover:shadow-[0_0_25px_rgba(59,130,246,0.6)]"
          }`}
          aria-label="Buka Chatbot Konsultasi Website"
        >
          {isOpen ? (
            <>
              <X size={16} />
              <span>Tutup Konsultasi</span>
            </>
          ) : (
            <>
              <div className="relative">
                <FernovaLogo size={20} glow={false} />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 border border-[#060b17] animate-pulse" />
              </div>
              <span>Konsultasi Website</span>
              <span className="px-1.5 py-0.5 rounded-full bg-white/20 text-[10px] font-extrabold text-[#ffa05c]">
                AI
              </span>
            </>
          )}
        </button>
      </div>

      {/* Main Chatbot Window Box */}
      {isOpen && (
        <div className="fixed bottom-20 right-3 sm:right-6 z-50 w-[calc(100vw-24px)] sm:w-[400px] h-[580px] max-h-[85vh] bg-[#070b16] border border-[#3b82f6]/35 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.8)] backdrop-blur-2xl flex flex-col overflow-hidden text-[#f4f2ef] animate-fade-in font-['DM_Sans',sans-serif]">
          {/* Top Header Bar */}
          <div className="px-4 py-3.5 bg-gradient-to-r from-[#0b1f44] via-[#0d1e3d] to-[#070b16] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <FernovaLogo size={28} />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#070b16]" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-bold text-xs text-white tracking-wide font-['Space_Grotesk']">
                    Nova Web Consultant
                  </h3>
                  <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                    FERNOVA AI
                  </span>
                </div>
                <p className="text-[10px] text-slate-300 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse" />
                  Online • Siap Rekomendasikan Konsep Web
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setMessages([
                    {
                      id: "welcome-reset",
                      sender: "bot",
                      text: "Percakapan telah diatur ulang. Ada ide atau konsep website yang ingin Anda diskusikan?",
                      timestamp: getCurrentTimeStr(),
                      suggestedActions: [
                        { label: "💼 Portofolio Pribadi", action: "builder", payload: "developer" },
                        { label: "💰 Rincian Biaya", action: "pricing" },
                        { label: "💬 Chat Ferdinand", action: "whatsapp" }
                      ]
                    }
                  ]);
                }}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition"
                title="Mulai Ulang Percakapan"
              >
                <RotateCcw size={14} />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition"
                title="Tutup Chat"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4 bg-gradient-to-b from-[#060b17] to-[#040810]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.sender === "user" ? "flex-row-reverse" : "flex-row"}`}
              >
                {/* Avatar */}
                {msg.sender === "bot" ? (
                  <div className="w-7 h-7 rounded-lg bg-[#0b1f44] border border-[#3b82f6]/40 flex-shrink-0 flex items-center justify-center p-1">
                    <FernovaLogo size={18} glow={false} />
                  </div>
                ) : (
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#3b82f6] to-[#ff8a3d] flex-shrink-0 flex items-center justify-center text-white text-xs font-bold">
                    <User size={13} />
                  </div>
                )}

                {/* Bubble Container */}
                <div
                  className={`max-w-[82%] rounded-2xl p-3 text-xs leading-relaxed space-y-2.5 ${
                    msg.sender === "user"
                      ? "bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white rounded-tr-none shadow-md"
                      : "bg-[#0b162c] text-slate-200 border border-white/10 rounded-tl-none shadow-lg"
                  }`}
                >
                  {/* Message Prose */}
                  <div className="whitespace-pre-line">
                    {msg.text.split("\n\n").map((par, pIdx) => (
                      <p key={pIdx} className={pIdx > 0 ? "mt-2" : ""}>
                        {par.split("**").map((chunk, cIdx) =>
                          cIdx % 2 === 1 ? (
                            <strong key={cIdx} className="text-white font-bold">
                              {chunk}
                            </strong>
                          ) : (
                            chunk
                          )
                        )}
                      </p>
                    ))}
                  </div>

                  {/* Recommended Template Mini Card */}
                  {msg.recommendedTemplate && (
                    <div className="mt-2.5 p-2.5 rounded-xl bg-[#060b17] border border-[#3b82f6]/40 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-[#ff8a3d] uppercase tracking-wider">
                          ✦ Rekomendasi Template
                        </span>
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                          {msg.recommendedTemplate.price}
                        </span>
                      </div>
                      <div className="font-bold text-white text-xs">
                        {msg.recommendedTemplate.name}
                      </div>
                      <p className="text-[11px] text-slate-400 line-clamp-2">
                        {msg.recommendedTemplate.description}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          if (msg.recommendedTemplate) {
                            onSelectTemplate?.(msg.recommendedTemplate);
                            setIsOpen(false);
                          }
                        }}
                        className="w-full py-1.5 px-3 bg-gradient-to-r from-[#3b82f6] to-[#1d4ed8] hover:brightness-110 text-white rounded-lg text-[11px] font-bold flex items-center justify-center gap-1.5 transition"
                      >
                        <span>Buka Pratinjau &amp; Detail</span>
                        <ArrowRight size={12} />
                      </button>
                    </div>
                  )}

                  {/* Suggested Action Buttons */}
                  {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {msg.suggestedActions.map((act, aIdx) => (
                        <button
                          key={aIdx}
                          type="button"
                          onClick={() => handleActionClick(act)}
                          className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-[#3b82f6]/30 text-white hover:text-[#93c5fd] border border-white/10 text-[10.5px] font-medium transition flex items-center gap-1 text-left"
                        >
                          <span>{act.label}</span>
                          <ChevronRight size={11} className="opacity-60" />
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Timestamp */}
                  <div
                    className={`text-[9.5px] pt-1 text-right ${
                      msg.sender === "user" ? "text-blue-200" : "text-slate-500"
                    }`}
                  >
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex gap-2.5 items-center">
                <div className="w-7 h-7 rounded-lg bg-[#0b1f44] border border-[#3b82f6]/40 flex-shrink-0 flex items-center justify-center p-1">
                  <FernovaLogo size={18} glow={false} />
                </div>
                <div className="bg-[#0b162c] text-slate-400 border border-white/10 rounded-2xl rounded-tl-none px-3 py-2 text-xs flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6] animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff8a3d] animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6] animate-bounce" style={{ animationDelay: "300ms" }} />
                  <span className="text-[10px] text-slate-400 ml-1">Nova sedang merancang saran...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick FAQ Pills Row */}
          <div className="px-3 py-2 bg-[#060b17] border-t border-white/10 flex items-center gap-1.5 overflow-x-auto custom-scrollbar">
            {[
              "Berapa harga website?",
              "Template portofolio",
              "Website toko online",
              "Domain & hosting .com"
            ].map((faq, fIdx) => (
              <button
                key={fIdx}
                type="button"
                onClick={() => handleSendMessage(faq)}
                className="whitespace-nowrap px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 text-[10px] transition"
              >
                {faq}
              </button>
            ))}
          </div>

          {/* Bottom Chat Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 bg-[#081022] border-t border-white/10 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ketik pertanyaan website Anda di sini..."
              className="flex-1 px-3 py-2.5 bg-[#040812] border border-white/15 focus:border-[#3b82f6] rounded-xl text-xs text-white placeholder-slate-500 outline-none transition"
            />
            <button
              type="submit"
              disabled={!inputMessage.trim()}
              className="p-2.5 rounded-xl bg-gradient-to-r from-[#3b82f6] to-[#ff8a3d] hover:brightness-110 disabled:opacity-40 text-white font-bold transition flex items-center justify-center flex-shrink-0 shadow-lg"
              aria-label="Kirim Pesan"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
