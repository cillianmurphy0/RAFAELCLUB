"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SegmentedToggle from "@/components/SegmentedToggle";

/* ─── Product Asset: AEON Pen (frosted vial) ─── */
function AeonPen() {
  return (
    <motion.div
      key="pen"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.35 }}
      style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}
    >
      <div style={{ position: "relative", width: 72, height: 220 }}>
        {/* Pen cap */}
        <div style={{
          width: "100%", height: 36, borderRadius: "8px 8px 0 0",
          background: "linear-gradient(160deg, #1e293b 0%, #0f172a 100%)",
          boxShadow: "0 -4px 20px rgba(0,0,0,0.3)",
        }} />
        {/* Pen body */}
        <div style={{
          width: "100%",
          height: "calc(100% - 36px)",
          borderRadius: "0 0 36px 36px",
          background: "linear-gradient(160deg, rgba(255,255,255,0.88) 0%, rgba(226,232,240,0.65) 40%, rgba(203,213,225,0.5) 100%)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          border: "1px solid rgba(255,255,255,0.7)",
          boxShadow: "0 8px 40px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.8)",
          position: "relative",
          overflow: "hidden",
        }}>
          {/* Glare */}
          <div style={{
            position: "absolute", top: "5%", left: "18%",
            width: 4, height: "55%", borderRadius: 99,
            background: "linear-gradient(180deg, rgba(255,255,255,0.9) 0%, transparent 100%)",
          }} />
          {/* Dose marker lines */}
          {[25, 40, 55, 70].map((pct) => (
            <div key={pct} style={{
              position: "absolute", left: "20%", right: "20%",
              top: `${pct}%`, height: 1,
              background: "rgba(15,23,42,0.12)",
            }} />
          ))}
          {/* Label */}
          <div style={{
            position: "absolute", top: "42%", left: "50%",
            transform: "translateX(-50%) rotate(90deg)",
            fontSize: 7.5, fontWeight: 800, letterSpacing: "0.15em",
            color: "rgba(15,23,42,0.6)", textTransform: "uppercase",
            whiteSpace: "nowrap", fontFamily: "var(--font-body)",
          }}>
            AEON · GLP-1 Rx
          </div>
          {/* Needle tip */}
          <div style={{
            position: "absolute", bottom: -10, left: "50%",
            transform: "translateX(-50%)",
            width: 8, height: 14, borderRadius: "0 0 4px 4px",
            background: "linear-gradient(180deg, #94a3b8, #64748b)",
          }} />
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Product Asset: AEON Pill (jar) ─── */
function AeonPill() {
  return (
    <motion.div
      key="pill"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.35 }}
      style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}
    >
      {/* Lid */}
      <div style={{
        width: 130, height: 26, borderRadius: "10px 10px 0 0",
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: "0 -4px 16px rgba(0,0,0,0.25)",
      }}>
        <div style={{ width: 44, height: 3, borderRadius: 99, background: "rgba(255,255,255,0.2)" }} />
      </div>
      {/* Body */}
      <div style={{
        width: 130, height: 160, borderRadius: "0 0 18px 18px",
        background: "linear-gradient(160deg, rgba(255,255,255,0.88) 0%, rgba(241,245,249,0.7) 50%, rgba(226,232,240,0.55) 100%)",
        backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)",
        border: "1px solid rgba(255,255,255,0.7)", borderTop: "none",
        boxShadow: "0 16px 48px rgba(0,0,0,0.1), inset 0 0 0 1px rgba(255,255,255,0.4)",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: "8%", left: "14%",
          width: 4, height: "55%", borderRadius: 99,
          background: "linear-gradient(180deg, rgba(255,255,255,0.85), transparent)",
        }} />
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", gap: 4,
        }}>
          <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "rgba(15,23,42,0.5)", fontFamily: "var(--font-body)" }}>Daily</span>
          <span style={{ fontSize: 19, fontWeight: 900, color: "#050505", letterSpacing: "-0.03em", fontFamily: "var(--font-heading)" }}>AEON</span>
          <span style={{ fontSize: 8, color: "rgba(15,23,42,0.35)", letterSpacing: "0.08em", fontFamily: "var(--font-body)" }}>30 CAPSULES</span>
        </div>
        {/* Scattered mini capsules */}
        {[{x:"12%",y:"78%",r:"8deg"},{x:"72%",y:"82%",r:"-12deg"},{x:"44%",y:"88%",r:"4deg"}].map((pos, i) => (
          <div key={i} style={{
            position: "absolute", left: pos.x, top: pos.y,
            width: 16, height: 8, borderRadius: 99,
            background: "linear-gradient(90deg, #0f172a 50%, #334155 50%)",
            transform: `rotate(${pos.r}) translateX(-50%)`,
            opacity: 0.35,
          }} />
        ))}
      </div>
    </motion.div>
  );
}

/* ─── Pointer Pill (benefit label) ─── */
function DataPointer({ text, side = "left", style }) {
  return (
    <div style={{ position: "absolute", display: "flex", alignItems: "center", gap: 8, ...style }}>
      {side === "right" && (
        <svg width="48" height="1" aria-hidden="true" style={{ flexShrink: 0 }}>
          <line x1="0" y1="0.5" x2="48" y2="0.5" stroke="rgba(5,5,5,0.18)" strokeWidth="1" strokeDasharray="4 3" />
        </svg>
      )}
      <div
        className="clinical-glass font-body"
        style={{
          borderRadius: 9999,
          padding: "7px 14px",
          fontSize: "0.6875rem",
          fontWeight: 700,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          color: "#050505",
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </div>
      {side === "left" && (
        <svg width="48" height="1" aria-hidden="true" style={{ flexShrink: 0 }}>
          <line x1="0" y1="0.5" x2="48" y2="0.5" stroke="rgba(5,5,5,0.18)" strokeWidth="1" strokeDasharray="4 3" />
        </svg>
      )}
    </div>
  );
}

/* ─── Main HeroEngine ─── */
export default function HeroEngine({ onCTAClick }) {
  const [product, setProduct] = useState("pen");

  return (
    <header
      id="hero"
      style={{
        minHeight: "95vh",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: 164, // clears banner (44px) + nav (60px start + 50px height) + gap
        paddingBottom: 72,
        overflow: "hidden",
        background: "#F9F9F9",
      }}
    >
      {/* ── Massive background headline ── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "18%",
          left: "50%",
          transform: "translateX(-50%)",
          textAlign: "center",
          whiteSpace: "nowrap",
          userSelect: "none",
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <div
          className="font-heading"
          style={{
            fontSize: "clamp(3.5rem, 12vw, 10rem)",
            fontWeight: 900,
            letterSpacing: "-0.04em",
            textTransform: "uppercase",
            color: "rgba(229,229,229,0.65)",
            lineHeight: 0.85,
            display: "block",
          }}
        >
          EFFORTLESS
        </div>
        <div
          className="font-heading"
          style={{
            fontSize: "clamp(3.5rem, 12vw, 10rem)",
            fontWeight: 900,
            letterSpacing: "-0.04em",
            textTransform: "uppercase",
            color: "rgba(229,229,229,0.65)",
            lineHeight: 0.85,
            display: "block",
          }}
        >
          WEIGHT LOSS
        </div>
      </div>

      {/* ── Toggle (z-10) ── */}
      <div style={{ position: "relative", zIndex: 10, marginBottom: 48 }}>
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <SegmentedToggle selected={product} onChange={setProduct} />
        </motion.div>
      </div>

      {/* ── Floating asset + pointers (z-20) ── */}
      <div
        style={{
          position: "relative",
          zIndex: 20,
          width: 300,
          height: 400,
          marginBottom: 48,
          flexShrink: 0,
        }}
      >
        {/* Pointer 1 — Top Left */}
        <DataPointer
          text="Quiets Food Noise"
          side="left"
          style={{ top: "22%", right: "calc(100% + 12px)", flexDirection: "row-reverse" }}
        />
        {/* Pointer 2 — Top Right */}
        <DataPointer
          text="Curb Cravings"
          side="right"
          style={{ top: "34%", left: "calc(100% + 8px)" }}
        />
        {/* Pointer 3 — Bottom Left */}
        <DataPointer
          text="Burns Stubborn Fat"
          side="left"
          style={{ bottom: "22%", right: "calc(100% + 4px)", flexDirection: "row-reverse" }}
        />

        {/* Floating container */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          style={{ width: "100%", height: "100%", position: "relative" }}
        >
          {/* Ground shadow */}
          <div style={{
            position: "absolute", bottom: -16, left: "50%",
            transform: "translateX(-50%)",
            width: "55%", height: 18,
            background: "radial-gradient(ellipse, rgba(5,5,5,0.1) 0%, transparent 70%)",
            filter: "blur(6px)",
          }} />

          <AnimatePresence mode="wait">
            {product === "pen" ? <AeonPen key="pen" /> : <AeonPill key="pill" />}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* ── Sub-headline ── */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="font-body"
        style={{
          position: "relative", zIndex: 10,
          fontSize: "1rem",
          fontWeight: 400,
          color: "rgba(5,5,5,0.5)",
          textAlign: "center",
          maxWidth: 380,
          lineHeight: 1.65,
          marginBottom: "auto",
          padding: "0 24px",
        }}
      >
        The metabolic protocol of the elite. Clinically proven GLP‑1 therapy to strip up to{" "}
        <strong style={{ color: "#050505", fontWeight: 600 }}>22% of your body weight.</strong>{" "}
        No clinic visits required.
      </motion.p>

      {/* ── Primary CTA (mt-auto pushes to bottom of flex col) ── */}
      <motion.button
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        whileHover={{ scale: 1.025, boxShadow: "0 0 60px -10px rgba(37,99,235,0.7)" }}
        whileTap={{ scale: 0.975 }}
        onClick={onCTAClick}
        className="font-body"
        style={{
          position: "relative", zIndex: 20,
          marginTop: 36, marginBottom: 0,
          padding: "16px 44px",
          borderRadius: 9999,
          border: "none",
          background: "#2563EB",
          color: "#fff",
          fontSize: "1.0625rem",
          fontWeight: 500,
          letterSpacing: "-0.01em",
          cursor: "pointer",
          fontFamily: "inherit",
          boxShadow: "0 0 40px -10px rgba(37,99,235,0.55)",
          transition: "box-shadow 0.3s",
        }}
      >
        Claim Your $1.99 Allocation →
      </motion.button>

      {/* ── Social proof micro-line ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        style={{
          marginTop: 20, zIndex: 10,
          display: "flex", alignItems: "center", gap: 10,
          fontSize: "0.8125rem",
          color: "rgba(5,5,5,0.4)",
          fontFamily: "var(--font-body)",
        }}
      >
        <div style={{ display: "flex" }}>
          {["#A","#B","#C","#D","#E"].map((_, i) => (
            <div key={i} style={{
              width: 24, height: 24, borderRadius: "50%",
              background: `hsl(220, ${30 + i * 8}%, ${60 - i * 5}%)`,
              border: "2px solid #F9F9F9",
              marginLeft: i > 0 ? -7 : 0,
              fontSize: 9, display: "flex", alignItems: "center",
              justifyContent: "center", fontWeight: 700, color: "#fff",
            }}>
              {String.fromCharCode(65 + i)}
            </div>
          ))}
        </div>
        <span>Trusted by <strong style={{ color: "#050505" }}>1,000,000+ patients</strong></span>
      </motion.div>
    </header>
  );
}
