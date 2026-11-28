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
      text: "Hello! I'm **Nova**, the official AI Web Consultant of FERNOVA Studio. ✦\n\nI can help you explore modern website architectures, pick the optimal niche template, or scope bespoke digital engineering for your brand or enterprise.",
      timestamp: "Just now",
      suggestedActions: [
        { label: "💼 Personal Portfolio", action: "builder", payload: "developer" },
        { label: "🏢 Corporate & Advisory", action: "template", payload: "tpl-corporate" },
        { label: "🛒 E-Commerce & Retail", action: "template", payload: "tpl-ecommerce" },
        { label: "💰 Pricing & Packages", action: "pricing" },
        { label: "💬 Chat with Ferdinand", action: "whatsapp" }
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
    return d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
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

    // 1. Pricing & Packages
    if (
      query.includes("cost") ||
      query.includes("price") ||
      query.includes("pricing") ||
      query.includes("package") ||
      query.includes("rate") ||
      query.includes("how much") ||
      query.includes("biaya") ||
      query.includes("harga")
    ) {
      return {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: `At **FERNOVA Studio**, we offer 3 commercial website solutions tailored to your scope:\n\n1. **Individual Standalone Template** (IDR 129k – 179k / ~$10–$12)\n   Full production HTML5 + Tailwind CSS source code, ready for self-hosting or managed deployment.\n\n2. **Master 10-in-1 Template Pack** (IDR 299,000 — 80% Bundle Discount)\n   All 10 premium templates (SaaS, Agency, Law/Finance, E-Commerce, Creator, Dining, Real Estate, Clinic, Event, Academy) with official commercial licensing.\n\n3. **Full Custom Engineering & Bespoke Studio** (Starting at IDR 1,500,000+)\n   Architected directly by Ferdinand Leandro: custom UI/UX design, custom domains (.com/.id), high-performance cloud hosting, headless CMS, and automated WhatsApp/payment checkout.`,
        timestamp: time,
        suggestedActions: [
          { label: "📦 Get Master Pack (IDR 299k)", action: "whatsapp", payload: "Order Master Pack" },
          { label: "⚡ Launch 1-Click Studio", action: "builder", payload: "developer" },
          { label: "💬 Inquire Custom Build", action: "whatsapp", payload: "Custom Web Consultation" }
        ]
      };
    }

    // 2. Personal Portfolio / CV
    if (
      query.includes("portfolio") ||
      query.includes("portofolio") ||
      query.includes("cv") ||
      query.includes("resume") ||
      query.includes("personal") ||
      query.includes("creator")
    ) {
      const tpl = (templatesData as TemplateData[]).find((t) => t.id === "tpl-creator");
      return {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: `For a **Personal Portfolio & Dossier**, we recommend two rapid paths:\n\n✨ **Option 1: FERNOVA 1-Click Studio Builder**\nPick your discipline (Developer, Designer, Creator, Photographer, Executive), input your bio, and tailor theme colors in real time.\n\n✨ **Option 2: NovaCraft — Creator & Influencer Template**\nAn editorial bento-grid aesthetic featuring work showcases, video reels, and sponsor brand partnerships.`,
        timestamp: time,
        recommendedTemplate: tpl,
        suggestedActions: [
          { label: "⚡ Launch 1-Click Studio", action: "builder", payload: "developer" },
          { label: "View NovaCraft Template", action: "template", payload: "tpl-creator" }
        ]
      };
    }

    // 3. E-Commerce / Store
    if (
      query.includes("shop") ||
      query.includes("store") ||
      query.includes("ecommerce") ||
      query.includes("e-commerce") ||
      query.includes("product") ||
      query.includes("toko") ||
      query.includes("sell")
    ) {
      const tpl = (templatesData as TemplateData[]).find((t) => t.id === "tpl-ecommerce");
      return {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: `For digital retail and high-converting storefronts, **VogueStore — Luxe Digital Store** (IDR 159,000) is the benchmark.\n\nHighlights:\n• Instant responsive shopping cart & category filters\n• Direct WhatsApp 1-click checkout ordering\n• Flash-sale banners and 5-star customer review grids.`,
        timestamp: time,
        recommendedTemplate: tpl,
        suggestedActions: [
          { label: "View VogueStore Demo", action: "template", payload: "tpl-ecommerce" },
          { label: "💬 Order License via WhatsApp", action: "whatsapp", payload: "VogueStore License" }
        ]
      };
    }

    // 4. Corporate / Law / Advisory / Business
    if (
      query.includes("corporate") ||
      query.includes("business") ||
      query.includes("company") ||
      query.includes("office") ||
      query.includes("law") ||
      query.includes("consultant") ||
      query.includes("agency") ||
      query.includes("perusahaan")
    ) {
      const tpl = (templatesData as TemplateData[]).find((t) => t.id === "tpl-corporate");
      return {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: `For authoritative enterprise presence, **LexisConsult — Corporate & Advisory** (IDR 169,000) delivers executive prestige.\n\nHighlights:\n• Midnight Navy aesthetic with refined serif & grotesque typography\n• Leadership profiles & landmark case-study showcases\n• Client consultation scheduler and interactive office locator.`,
        timestamp: time,
        recommendedTemplate: tpl,
        suggestedActions: [
          { label: "View LexisConsult Demo", action: "template", payload: "tpl-corporate" },
          { label: "Open Business Preset in Studio", action: "builder", payload: "business" }
        ]
      };
    }

    // 5. Dining / Restaurant / Cafe
    if (
      query.includes("restaurant") ||
      query.includes("dining") ||
      query.includes("cafe") ||
      query.includes("coffee") ||
      query.includes("food") ||
      query.includes("resto") ||
      query.includes("kuliner")
    ) {
      const tpl = (templatesData as TemplateData[]).find((t) => t.id === "tpl-dining");
      return {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: `For hospitality and dining experiences, **GustoBistro — Gourmet Dining & Bar** (IDR 149,000) creates immediate culinary allure.\n\nHighlights:\n• Interactive digital food & drinks menu with HD imagery\n• Table reservation module connected to WhatsApp / Email\n• Operational hours & Google Maps location embed.`,
        timestamp: time,
        recommendedTemplate: tpl,
        suggestedActions: [
          { label: "View GustoBistro Demo", action: "template", payload: "tpl-dining" },
          { label: "💬 Inquire via WhatsApp", action: "whatsapp", payload: "GustoBistro License" }
        ]
      };
    }

    // 6. Real Estate / Architecture
    if (
      query.includes("real estate") ||
      query.includes("property") ||
      query.includes("architect") ||
      query.includes("house") ||
      query.includes("villa") ||
      query.includes("properti")
    ) {
      const tpl = (templatesData as TemplateData[]).find((t) => t.id === "tpl-property");
      return {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: `**PrimeEstate — Luxury Real Estate** (IDR 179,000) is built specifically for property developers, brokers, and architects.\n\nHighlights:\n• Unit specification filters (bedrooms, lot area, price)\n• Virtual tour showcase & interactive floor plan viewer\n• On-site viewing scheduler linked directly to agents.`,
        timestamp: time,
        recommendedTemplate: tpl,
        suggestedActions: [
          { label: "View PrimeEstate Demo", action: "template", payload: "tpl-property" },
          { label: "Open Architect Studio", action: "builder", payload: "architect" }
        ]
      };
    }

    // 7. Medical / Clinic / Healthcare
    if (
      query.includes("clinic") ||
      query.includes("doctor") ||
      query.includes("medical") ||
      query.includes("health") ||
      query.includes("hospital") ||
      query.includes("klinik") ||
      query.includes("medis")
    ) {
      const tpl = (templatesData as TemplateData[]).find((t) => t.id === "tpl-clinic");
      return {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: `**VitaCare — Modern Clinic & Wellness** (IDR 159,000) communicates cleanliness, professional authority, and patient-first care.\n\nHighlights:\n• Specialist rosters and consultation timetable\n• Online appointment booking form\n• Wellness articles & verified patient testimonials.`,
        timestamp: time,
        recommendedTemplate: tpl,
        suggestedActions: [
          { label: "View VitaCare Demo", action: "template", payload: "tpl-clinic" },
          { label: "💬 Consult via WhatsApp", action: "whatsapp", payload: "VitaCare License" }
        ]
      };
    }

    // 8. Event / Concert / Summit
    if (
      query.includes("event") ||
      query.includes("concert") ||
      query.includes("festival") ||
      query.includes("ticket") ||
      query.includes("summit") ||
      query.includes("acara")
    ) {
      const tpl = (templatesData as TemplateData[]).find((t) => t.id === "tpl-event");
      return {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: `**PulseFest — Live Festival & Summit** (IDR 139,000) provides high-energy excitement engineered to drive ticket sales.\n\nHighlights:\n• Live countdown timer to event launch\n• Artist & speaker lineup with modal dossiers\n• Tiered ticketing matrix (Early Bird, VIP) with direct purchase flow.`,
        timestamp: time,
        recommendedTemplate: tpl,
        suggestedActions: [
          { label: "View PulseFest Demo", action: "template", payload: "tpl-event" },
          { label: "💬 Inquire Event Template", action: "whatsapp", payload: "PulseFest License" }
        ]
      };
    }

    // 9. Workflow & Development Process
    if (
      query.includes("process") ||
      query.includes("step") ||
      query.includes("how") ||
      query.includes("timeline") ||
      query.includes("workflow") ||
      query.includes("alur") ||
      query.includes("cara")
    ) {
      return {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: `The website production journey at FERNOVA is transparent and rapid:\n\n1. **Needs Assessment** (via this AI chat or WhatsApp)\n2. **Select Direction**:\n   • Use the *1-Click Studio Builder* for instant self-customization\n   • Purchase a *Commercial Template Pack*\n   • Commission *Full-Service Custom Web Development*\n3. **Content & Brand Integration** (typography, photography, copywriting, services)\n4. **Deployment & Go-Live** (custom domain .com/.id, SSL, and cloud CDN live within 24 hours to 5 business days).`,
        timestamp: time,
        suggestedActions: [
          { label: "⚡ Launch 1-Click Studio", action: "builder", payload: "developer" },
          { label: "💬 Direct Consultation", action: "whatsapp", payload: "Website Workflow Inquiry" }
        ]
      };
    }

    // 10. Domain & Cloud Hosting
    if (
      query.includes("domain") ||
      query.includes("hosting") ||
      query.includes("server") ||
      query.includes(".com") ||
      query.includes("online") ||
      query.includes("cloud")
    ) {
      return {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: `Certainly! FERNOVA provides **Fully Managed Cloud Infrastructure**:\n\n• Domain procurement & DNS management (.com, .id, .co.id, .net, .org)\n• Ultra-fast Cloud hosting (Edge CDN / Vercel / Cloudflare)\n• Permanent SSL encryption certificates (HTTPS)\n• Professional business email configuration (e.g. *you@yourdomain.com*).\n\nZero technical hassle — our studio configures everything from DNS propagation to production launch!`,
        timestamp: time,
        suggestedActions: [
          { label: "💬 Consult Domain & Hosting", action: "whatsapp", payload: "Domain & Hosting Consultation" }
        ]
      };
    }

    // Default Fallback Response
    return {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: `Thank you! Regarding your website vision for: **"${rawQuery}"**, Ferdinand Leandro and the FERNOVA studio team are ready to bring it to life.\n\nWould you like to design an initial layout in the **1-Click Web Studio**, explore the **10 Master Template Pack**, or discuss directly via WhatsApp?`,
      timestamp: time,
      suggestedActions: [
        { label: "⚡ Launch 1-Click Studio", action: "builder", payload: "developer" },
        { label: "📦 Explore Template Pack", action: "template", payload: "tpl-saas" },
        { label: "💬 Chat with Ferdinand", action: "whatsapp", payload: rawQuery }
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
      handleSendMessage("What are the pricing and packages for websites at FERNOVA?");
    } else if (action.action === "whatsapp") {
      const queryText = action.payload || "Hello FERNOVA Studio! I would like to consult on building a website.";
      const msg = encodeURIComponent(
        `Hello Ferdinand Leandro / FERNOVA Studio! I am browsing the website and would like to discuss:\n\n"${queryText}"\n\nPlease let me know your recommended solution.`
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
                Website Advisory <span className="text-[#ff8a3d]">✦</span>
              </div>
              <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
                Need guidance selecting or customizing your website? Ask Nova!
              </p>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setHasOpenedBefore(true);
              }}
              className="text-slate-400 hover:text-white p-0.5"
              aria-label="Close notification"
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
          aria-label="Open Website Consultant Chatbot"
        >
          {isOpen ? (
            <>
              <X size={16} />
              <span>Close Consultant</span>
            </>
          ) : (
            <>
              <div className="relative">
                <FernovaLogo size={20} glow={false} />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 border border-[#060b17] animate-pulse" />
              </div>
              <span>Website Consultant</span>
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
                  Online • Ready to architect your web concept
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
                      text: "Conversation has been reset. What website concept or digital goals would you like to discuss?",
                      timestamp: getCurrentTimeStr(),
                      suggestedActions: [
                        { label: "💼 Personal Portfolio", action: "builder", payload: "developer" },
                        { label: "💰 Pricing & Packages", action: "pricing" },
                        { label: "💬 Chat with Ferdinand", action: "whatsapp" }
                      ]
                    }
                  ]);
                }}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition"
                title="Restart Conversation"
              >
                <RotateCcw size={14} />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition"
                title="Close Chat"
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
                          ✦ Recommended Template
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
                        <span>Open Preview &amp; Details</span>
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
                  <span className="text-[10px] text-slate-400 ml-1">Nova is drafting suggestions...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick FAQ Pills Row */}
          <div className="px-3 py-2 bg-[#060b17] border-t border-white/10 flex items-center gap-1.5 overflow-x-auto custom-scrollbar">
            {[
              "Website pricing & packages",
              "Portfolio templates",
              "E-Commerce web store",
              "Domain & cloud hosting"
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
              placeholder="Ask about website architecture, templates, or pricing..."
              className="flex-1 px-3 py-2.5 bg-[#040812] border border-white/15 focus:border-[#3b82f6] rounded-xl text-xs text-white placeholder-slate-500 outline-none transition"
            />
            <button
              type="submit"
              disabled={!inputMessage.trim()}
              className="p-2.5 rounded-xl bg-gradient-to-r from-[#3b82f6] to-[#ff8a3d] hover:brightness-110 disabled:opacity-40 text-white font-bold transition flex items-center justify-center flex-shrink-0 shadow-lg"
              aria-label="Send Message"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
