"use client";

import { useState } from "react";
import {
  X, Monitor, Tablet, Smartphone, Copy, Check, Download,
  Sparkles, ExternalLink, Code2, Eye, ArrowRight
} from "lucide-react";
import { TemplateData, generateTemplateHtml } from "@/lib/templateGenerators";

interface TemplatePreviewModalProps {
  template: TemplateData | null;
  onClose: () => void;
  onOpenBuilderPreset: (presetKey: string) => void;
}

export default function TemplatePreviewModal({
  template,
  onClose,
  onOpenBuilderPreset
}: TemplatePreviewModalProps) {
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [viewMode, setViewMode] = useState<"preview" | "code">("preview");
  const [copied, setCopied] = useState(false);

  if (!template) return null;

  const htmlCode = generateTemplateHtml(template);

  const handleCopyCode = () => {
    // Copy demo snippet with license disclaimer
    const snippetWithLicense = `<!--
================================================================================
FERNOVA COMMERCIAL TEMPLATE — PROPRIETARY & CONFIDENTIAL
Template: ${template.name} (${template.category})
Price: ${template.price}
Lisensi: Berbayar / Commercial License FERNOVA
Pemesanan & Pembelian: https://wa.me/6281234567890
Dilarang mendistribusikan ulang tanpa lisensi resmi FERNOVA Studio.
================================================================================
-->
` + htmlCode;
    navigator.clipboard.writeText(snippetWithLicense);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const buyWhatsAppUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(
    `Halo FERNOVA Studio! Saya ingin membeli Lisensi Resmi Template "${template.name}" seharga ${template.price}.\n\nMohon informasi nomor rekening/metode pembayaran dan pengiriman paket kode sumber lengkapnya.`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-xl animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-7xl h-[94vh] max-h-[920px] bg-[#070b16] border border-[#3b82f6]/30 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-[#f4f2ef]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar */}
        <div className="flex flex-wrap items-center justify-between px-4 sm:px-6 py-3 border-b border-white/10 bg-[#0d1629]/95 gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#3b82f6] to-[#ff8a3d] flex items-center justify-center text-xs font-bold text-white shadow-md">
              ✦
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm text-white tracking-wide">{template.name}</h3>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
                  {template.badge}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">{template.category} • {template.tag}</p>
            </div>
          </div>

          {/* Mode Switcher: Live Preview vs Source Code */}
          <div className="flex items-center gap-1 p-1 bg-slate-900/90 rounded-xl border border-white/10">
            <button
              onClick={() => setViewMode("preview")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                viewMode === "preview"
                  ? "bg-blue-600 text-white shadow"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Eye size={13} /> Live Preview
            </button>
            <button
              onClick={() => setViewMode("code")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                viewMode === "code"
                  ? "bg-blue-600 text-white shadow"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Code2 size={13} /> Source Code
            </button>
          </div>

          {/* Device Responsive Controls (Only in Preview mode) */}
          {viewMode === "preview" && (
            <div className="hidden md:flex items-center gap-1 p-1 bg-slate-900/90 rounded-xl border border-white/10">
              <button
                onClick={() => setDevice("desktop")}
                className={`p-1.5 rounded-lg transition ${
                  device === "desktop" ? "bg-slate-800 text-blue-400" : "text-slate-500 hover:text-slate-300"
                }`}
                title="Desktop View (100%)"
              >
                <Monitor size={15} />
              </button>
              <button
                onClick={() => setDevice("tablet")}
                className={`p-1.5 rounded-lg transition ${
                  device === "tablet" ? "bg-slate-800 text-blue-400" : "text-slate-500 hover:text-slate-300"
                }`}
                title="Tablet View (768px)"
              >
                <Tablet size={15} />
              </button>
              <button
                onClick={() => setDevice("mobile")}
                className={`p-1.5 rounded-lg transition ${
                  device === "mobile" ? "bg-slate-800 text-blue-400" : "text-slate-500 hover:text-slate-300"
                }`}
                title="Mobile View (375px)"
              >
                <Smartphone size={15} />
              </button>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyCode}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 text-xs font-semibold flex items-center gap-1.5 transition"
              title="Salin kode HTML pratinjau"
            >
              {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
              <span>{copied ? "Tersalin!" : "Salin Kode Demo"}</span>
            </button>

            <a
              href={buyWhatsAppUrl}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-orange-500/25 transition transform hover:-translate-y-0.5"
              title="Beli lisensi resmi template ini via WhatsApp"
            >
              <span>Beli Lisensi ({template.price}) →</span>
            </a>

            <button
              onClick={() => {
                onClose();
                onOpenBuilderPreset(template.builderPreset);
              }}
              className="px-3 py-1.5 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-500/40 text-xs font-bold flex items-center gap-1.5 transition"
              title="Buka dan kustomisasi di FERNOVA Web Studio"
            >
              <Sparkles size={13} />
              <span>Kustom di Builder</span>
            </button>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-xl bg-slate-800/80 hover:bg-red-500/20 hover:text-red-400 flex items-center justify-center text-slate-400 transition"
              aria-label="Tutup preview"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Modal Body Area */}
        <div className="flex-1 overflow-hidden bg-[#050811] flex items-center justify-center p-3 sm:p-6">
          {viewMode === "preview" ? (
            <div
              className={`h-full bg-slate-950 rounded-xl overflow-hidden border border-white/10 shadow-2xl transition-all duration-300 ${
                device === "desktop"
                  ? "w-full"
                  : device === "tablet"
                  ? "w-[768px] max-w-full"
                  : "w-[375px] max-w-full"
              }`}
            >
              <iframe
                title={template.name}
                srcDoc={htmlCode}
                className="w-full h-full border-none bg-[#070b14]"
                sandbox="allow-scripts allow-same-origin allow-popups"
              />
            </div>
          ) : (
            <div className="w-full h-full flex flex-col bg-slate-950 rounded-xl border border-white/10 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-white/10 text-xs text-slate-400 font-mono">
                <span>{template.slug}.html • Lisensi Berbayar FERNOVA ({template.price})</span>
                <span>{htmlCode.length} karakter</span>
              </div>
              <pre className="flex-1 p-4 overflow-auto custom-scrollbar text-xs font-mono text-slate-300 selection:bg-blue-600 leading-relaxed bg-[#050811]">
                <code>{htmlCode}</code>
              </pre>
            </div>
          )}
        </div>

        {/* Bottom Commercial Bar */}
        <div className="px-6 py-3 bg-[#090e1c] border-t border-white/10 flex flex-wrap items-center justify-between text-xs text-slate-300 gap-3">
          <div className="flex items-center gap-3">
            <span className="text-amber-400 font-bold flex items-center gap-1.5">
              💎 Lisensi Komersial: <b>{template.price}</b>
            </span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-400">Termasuk Source Code Lengkap, Aset Grafis &amp; Hak Penggunaan Komersial</span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={buyWhatsAppUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 transition"
            >
              Order via WhatsApp Sekarang →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
