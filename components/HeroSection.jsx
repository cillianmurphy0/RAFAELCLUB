"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ──────────────────────────────────────────
   ROTATING STARBURST BADGE
   ────────────────────────────────────────── */
function StarburstBadge() {
  return (
    <div
      aria-label="New lower prices"
      style={{
        position: "absolute",
        top: -28,
        right: -28,
        width: 88,
        height: 88,
        zIndex: 20,
      }}
    >
      {/* Rotating star shape */}
      <motion.div
        className="starburst"
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(135deg, #FBBF24 0%, #F59E0B 50%, #D97706 100%)",
        }}
      />
      {/* Static text — counter-rotates to stay upright */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          pointerEvents: "none",
        }}
      >
        <span
          className="font-display"
          style={{
            fontSize: "7.5px",
            fontWeight: 900,
            letterSpacing: "0.06em",
            color: "#000",
            lineHeight: 1.25,
            textTransform: "uppercase",
          }}
        >
          NEW<br />LOWER<br />PRICES
        </span>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────
   FROSTED GLASS VIAL (Weekly Pen)
   ────────────────────────────────────────── */
function VialAsset() {
  return (
    <motion.div
      key="vial"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}
    >
      <div
        style={{
          width: 80,
          height: 220,
          borderRadius: "40px 40px 14px 14px",
          background: "linear-gradient(160deg, rgba(255,255,255,0.5) 0%, rgba(167,139,250,0.3) 40%, rgba(109,40,217,0.2) 100%)",
          backdropFilter: "blur(28px)",
          WebkitBackdropFilter: "blur(28px)",
          border: "1.5px solid rgba(255,255,255,0.55)",
          boxShadow: "0 8px 40px rgba(109,40,217,0.28), inset 0 1px 0 rgba(255,255,255,0.6), 0 0 80px rgba(109,40,217,0.12)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Neck */}
        <div style={{
          position: "absolute", top: -16, left: "50%", transform: "translateX(-50%)",
          width: 24, height: 20, borderRadius: "5px 5px 0 0",
          background: "linear-gradient(160deg, rgba(255,255,255,0.7), rgba(167,139,250,0.5))",
          border: "1.5px solid rgba(255,255,255,0.5)",
        }} />
        {/* Liquid fill */}
        <motion.div
          initial={{ height: "0%" }}
          animate={{ height: "60%" }}
          transition={{ duration: 1.4, delay: 0.3, ease: "easeOut" }}
          style={{
            position: "absolute", bottom: 0, left: 0, right: 0,
            background: "linear-gradient(180deg, rgba(167,139,250,0.45) 0%, rgba(109,40,217,0.65) 100%)",
            borderRadius: "0 0 12px 12px",
          }}
        />
        {/* Glare */}
        <div style={{
          position: "absolute", top: "8%", left: "16%",
          width: 3, height: "52%", borderRadius: 99,
          background: "linear-gradient(180deg, rgba(255,255,255,0.95) 0%, transparent 100%)",
        }} />
        {/* Label */}
        <div style={{
          position: "absolute", top: "38%", left: "50%", transform: "translateX(-50%)",
          fontSize: 8, fontWeight: 700, letterSpacing: "0.14em",
          color: "rgba(59,7,100,0.8)", textTransform: "uppercase", whiteSpace: "nowrap",
        }}>
          GLP-1 Rx
        </div>
      </div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────
   PILL JAR (Daily Pill)
   ────────────────────────────────────────── */
function PillJarAsset() {
  return (
    <motion.div
      key="jar"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}
    >
      {/* Lid */}
      <div style={{
        width: 140, height: 30, borderRadius: "14px 14px 0 0",
        background: "linear-gradient(135deg, #4C1D95, #6D28D9, #7C3AED)",
        boxShadow: "0 -4px 16px rgba(109,40,217,0.4)",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <div style={{ width: 50, height: 3, borderRadius: 99, background: "rgba(255,255,255,0.35)" }} />
      </div>
      {/* Body */}
      <div style={{
        width: 140, height: 150, borderRadius: "0 0 18px 18px",
        background: "linear-gradient(160deg, rgba(255,255,255,0.6) 0%, rgba(221,214,254,0.5) 50%, rgba(196,181,253,0.4) 100%)",
        backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
        border: "1.5px solid rgba(255,255,255,0.55)", borderTop: "none",
        boxShadow: "0 16px 48px rgba(109,40,217,0.22), inset 0 0 0 1px rgba(255,255,255,0.3)",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: "8%", left: "12%",
          width: 5, height: "58%", borderRadius: 99,
          background: "linear-gradient(180deg, rgba(255,255,255,0.85), transparent)",
        }} />
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 3,
        }}>
          <span style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(59,7,100,0.7)" }}>Daily</span>
          <span style={{ fontSize: 18, fontWeight: 900, color: "#4C1D95", letterSpacing: "-0.02em" }}>SLIM+</span>
          <span style={{ fontSize: 8, color: "rgba(59,7,100,0.45)", letterSpacing: "0.08em" }}>30 CAPSULES</span>
        </div>
      </div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────
   POINTER PILLS (radiating benefit labels)
   ────────────────────────────────────────── */
function BenefitPill({ children, style }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, delay: 0.8 }}
      style={{
        position: "absolute",
        display: "flex",
        alignItems: "center",
        gap: 8,
        ...style,
      }}
    >
      <div style={{
        background: "rgba(59,7,100,0.07)",
        border: "1.5px solid rgba(109,40,217,0.22)",
        borderRadius: 9999,
        padding: "7px 14px",
        fontSize: "0.8125rem",
        fontWeight: 700,
        color: "#3B0764",
        whiteSpace: "nowrap",
        letterSpacing: "-0.01em",
        backdropFilter: "blur(8px)",
        boxShadow: "0 4px 16px rgba(109,40,217,0.08)",
      }}>
        {children}
      </div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────
   SVG POINTER LINES (absolute overlay)
   ────────────────────────────────────────── */
function PointerLines() {
  return (
    <svg
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        overflow: "visible",
      }}
      aria-hidden="true"
    >
      {/* Top Left → Center */}
      <motion.path
        d="M 22% 28% Q 38% 40% 50% 48%"
        fill="none"
        stroke="rgba(109,40,217,0.35)"
        strokeWidth="1"
        strokeDasharray="5 4"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.6 }}
      />
      {/* Top Right → Center */}
      <motion.path
        d="M 78% 28% Q 62% 40% 50% 48%"
        fill="none"
        stroke="rgba(109,40,217,0.35)"
        strokeWidth="1"
        strokeDasharray="5 4"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.75 }}
      />
      {/* Bottom Left → Center */}
      <motion.path
        d="M 18% 68% Q 36% 62% 50% 55%"
        fill="none"
        stroke="rgba(109,40,217,0.35)"
        strokeWidth="1"
        strokeDasharray="5 4"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.9 }}
      />
    </svg>
  );
}

/* ──────────────────────────────────────────
   MAIN HeroSection
   ────────────────────────────────────────── */
export default function HeroSection({ selectedProduct, setSelectedProduct, scrollToCheckout }) {
  return (
    <header
      style={{
        minHeight: "90vh",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        paddingTop: 100,
        paddingBottom: 60,
        overflow: "hidden",
        background: "linear-gradient(180deg, #F4F0FF 0%, #FAF8FF 60%, #ffffff 100%)",
      }}
    >
      {/* ── Ambient radial glow ── */}
      <div style={{
        position: "absolute",
        top: "10%",
        left: "50%",
        transform: "translateX(-50%)",
        width: "70vw",
        height: "60vh",
        background: "radial-gradient(ellipse at center, rgba(109,40,217,0.07) 0%, rgba(167,139,250,0.04) 50%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* ── Massive Background Text ── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          whiteSpace: "nowrap",
          textAlign: "center",
          userSelect: "none",
          pointerEvents: "none",
          zIndex: 0,
          lineHeight: 0.88,
        }}
      >
        <div
          className="font-display"
          style={{
            fontSize: "clamp(4rem, 11.5vw, 11rem)",
            fontWeight: 900,
            letterSpacing: "-0.03em",
            textTransform: "uppercase",
            color: "rgba(59,7,100,0.08)",
            display: "block",
            lineHeight: 0.92,
          }}
        >
          EFFORTLESS
        </div>
        <div
          className="font-display"
          style={{
            fontSize: "clamp(4rem, 11.5vw, 11rem)",
            fontWeight: 900,
            letterSpacing: "-0.03em",
            textTransform: "uppercase",
            color: "rgba(59,7,100,0.08)",
            display: "block",
            lineHeight: 0.92,
          }}
        >
          WEIGHT LOSS
        </div>
      </div>

      {/* ── Toggle (product selector) ── */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        style={{
          position: "relative",
          zIndex: 10,
          display: "inline-flex",
          background: "rgba(59,7,100,0.06)",
          borderRadius: 9999,
          padding: 4,
          marginBottom: 36,
          border: "1px solid rgba(109,40,217,0.12)",
        }}
      >
        {[
          { value: "pen", label: "Weekly Pen" },
          { value: "pill", label: "Daily Pill" },
        ].map((opt) => (
          <button
            key={opt.value}
            onClick={() => setSelectedProduct(opt.value)}
            style={{
              position: "relative",
              padding: "9px 24px",
              borderRadius: 9999,
              border: "none",
              background: "transparent",
              cursor: "pointer",
              fontSize: "0.875rem",
              fontWeight: 600,
              letterSpacing: "-0.01em",
              color: selectedProduct === opt.value ? "#fff" : "rgba(59,7,100,0.55)",
              transition: "color 0.2s",
              zIndex: 1,
              fontFamily: "inherit",
            }}
          >
            {selectedProduct === opt.value && (
              <motion.div
                layoutId="hero-toggle"
                style={{
                  position: "absolute", inset: 0, borderRadius: 9999,
                  background: "linear-gradient(135deg, #4C1D95, #6D28D9)",
                  zIndex: -1,
                  boxShadow: "0 4px 16px rgba(109,40,217,0.35)",
                }}
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            {opt.label}
          </button>
        ))}
      </motion.div>

      {/* ── Central interactive zone: lines + product + badges ── */}
      <div
        style={{
          position: "relative",
          zIndex: 5,
          width: "100%",
          maxWidth: 640,
          height: 340,
          marginBottom: 40,
        }}
      >
        {/* SVG pointer lines */}
        <PointerLines />

        {/* Benefit pills */}
        <BenefitPill style={{ top: "18%", left: "3%" }}>
          ✦ Quiet food noise
        </BenefitPill>
        <BenefitPill style={{ top: "18%", right: "3%" }}>
          Curb cravings ✦
        </BenefitPill>
        <BenefitPill style={{ bottom: "18%", left: "5%" }}>
          ✦ Lose belly fat
        </BenefitPill>

        {/* Floating product asset — center */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 200,
            height: 260,
            zIndex: 10,
          }}
        >
          {/* Starburst badge */}
          <StarburstBadge />

          {/* Continuous float animation */}
          <motion.div
            animate={{ y: [-14, 14, -14] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            style={{ width: "100%", height: "100%" }}
          >
            {/* Drop shadow that moves with float */}
            <div style={{
              position: "absolute",
              bottom: -20,
              left: "50%",
              transform: "translateX(-50%)",
              width: "60%",
              height: 20,
              background: "radial-gradient(ellipse, rgba(109,40,217,0.25) 0%, transparent 70%)",
              borderRadius: "50%",
              filter: "blur(8px)",
            }} />

            <AnimatePresence mode="wait">
              {selectedProduct === "pen" ? (
                <VialAsset key="vial" />
              ) : (
                <PillJarAsset key="jar" />
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* ── Headline + subtext ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.25 }}
        style={{
          position: "relative",
          zIndex: 10,
          textAlign: "center",
          marginBottom: 36,
          padding: "0 24px",
        }}
      >
        <h1
          className="font-display"
          style={{
            fontSize: "clamp(2.2rem, 5.5vw, 4rem)",
            fontWeight: 900,
            letterSpacing: "-0.025em",
            textTransform: "uppercase",
            color: "#0A0A0A",
            lineHeight: 1.05,
            marginBottom: 16,
          }}
        >
          {selectedProduct === "pen"
            ? "One shot.\nAll week."
            : "One pill.\nEvery day."}
        </h1>
        <p
          style={{
            fontSize: "1.0625rem",
            color: "rgba(59,7,100,0.5)",
            maxWidth: 400,
            lineHeight: 1.65,
            margin: "0 auto",
          }}
        >
          {selectedProduct === "pen"
            ? "Clinically proven GLP-1 therapy. Weekly dosing. Real, lasting results."
            : "Precision metabolic support. Daily capsule. Zero injections required."}
        </p>
      </motion.div>

      {/* ── Massive CTA ── */}
      <motion.button
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={scrollToCheckout}
        className="btn-shimmer"
        style={{
          position: "relative",
          zIndex: 10,
          padding: "18px 52px",
          borderRadius: 9999,
          border: "none",
          color: "#fff",
          fontSize: "1.125rem",
          fontWeight: 700,
          letterSpacing: "-0.01em",
          cursor: "pointer",
          fontFamily: "inherit",
          boxShadow: "0 4px 24px rgba(0,0,0,0.3), 0 1px 0 rgba(255,255,255,0.1) inset",
        }}
      >
        Start Today →
      </motion.button>

      {/* ── Social proof micro-line ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        style={{
          position: "relative",
          zIndex: 10,
          marginTop: 20,
          display: "flex",
          alignItems: "center",
          gap: 10,
          fontSize: "0.8125rem",
          color: "rgba(59,7,100,0.45)",
        }}
      >
        <div style={{ display: "flex" }}>
          {["#A", "#B", "#C", "#D", "#E"].map((_, i) => (
            <div key={i} style={{
              width: 26, height: 26, borderRadius: "50%",
              background: `hsl(${260 + i * 15}, 50%, ${65 - i * 5}%)`,
              border: "2px solid #F4F0FF",
              marginLeft: i > 0 ? -8 : 0,
              fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: 700, color: "#fff",
            }}>
              {String.fromCharCode(65 + i)}
            </div>
          ))}
        </div>
        <span>Joined by <strong style={{ color: "rgba(59,7,100,0.7)" }}>12,400+</strong> members this month</span>
      </motion.div>
    </header>
  );
}
