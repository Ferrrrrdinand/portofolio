"use client";

import { useEffect } from "react";
import FernovaLogo from "@/components/FernovaLogo";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("FERNOVA Client-side exception caught:", error);
  }, [error]);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#070B16",
        color: "#F4F2EF",
        padding: "24px",
        textAlign: "center",
        fontFamily: "'Space Grotesk', system-ui, sans-serif"
      }}
    >
      <div
        style={{
          maxWidth: "480px",
          width: "100%",
          padding: "36px 28px",
          background: "rgba(11, 31, 68, 0.7)",
          border: "1px solid rgba(59, 130, 246, 0.35)",
          borderRadius: "20px",
          boxShadow: "0 25px 60px rgba(0, 0, 0, 0.6)",
          backdropFilter: "blur(16px)"
        }}
      >
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "16px" }}>
          <FernovaLogo size={52} />
        </div>
        <h2 style={{ fontSize: "21px", fontWeight: 700, margin: "0 0 10px", color: "#FFFFFF" }}>
          Sistem Sedang Menyinkronkan Data
        </h2>
        <p style={{ fontSize: "13px", color: "#94A3B8", lineHeight: 1.6, margin: "0 0 24px" }}>
          Telah terjadi pembaruan pada modul interaktif. Silakan klik tombol di bawah untuk menyegarkan tampilan studio FERNOVA.
        </p>
        <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              padding: "10px 22px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)",
              color: "#FFFFFF",
              fontWeight: 700,
              fontSize: "13px",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 4px 15px rgba(59, 130, 246, 0.4)"
            }}
          >
            Muat Ulang Halaman
          </button>
          <a
            href="/"
            style={{
              padding: "10px 22px",
              borderRadius: "12px",
              background: "rgba(255, 255, 255, 0.08)",
              color: "#E2E8F0",
              fontWeight: 600,
              fontSize: "13px",
              textDecoration: "none",
              border: "1px solid rgba(255, 255, 255, 0.15)"
            }}
          >
            Kembali ke Beranda
          </a>
        </div>
      </div>
    </div>
  );
}
