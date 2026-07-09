"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ─── SVG Vial (Weekly Pen) ─── */
function VialAsset() {
  return (
    <motion.div
      key="vial"
      initial={{ opacity: 0, scale: 0.92, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, y: -10 }}
      transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: 90,
          height: 240,
          borderRadius: "45px 45px 16px 16px",
          background:
            "linear-gradient(160deg, rgba(255,255,255,0.55) 0%, rgba(147,197,253,0.35) 40%, rgba(37,99,235,0.25) 100%)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          border: "1.5px solid rgba(255,255,255,0.5)",
          boxShadow:
            "0 8px 32px rgba(37,99,235,0.25), inset 0 1px 0 rgba(255,255,255,0.6), 0 0 60px rgba(37,99,235,0.15)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Neck */}
        <div
          style={{
            position: "absolute",
            top: -18,
            left: "50%",
            transform: "translateX(-50%)",
            width: 26,
            height: 22,
            borderRadius: "6px 6px 0 0",
            background:
              "linear-gradient(160deg, rgba(255,255,255,0.7), rgba(147,197,253,0.5))",
            border: "1.5px solid rgba(255,255,255,0.5)",
          }}
        />
        {/* Inner liquid fill */}
        <motion.div
          initial={{ height: "0%" }}
          animate={{ height: "62%" }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            background:
              "linear-gradient(180deg, rgba(96,165,250,0.4) 0%, rgba(37,99,235,0.6) 100%)",
            borderRadius: "0 0 14px 14px",
          }}
        />
        {/* Glare line */}
        <div
          style={{
            position: "absolute",
            top: "10%",
            left: "18%",
            width: 3,
            height: "55%",
            borderRadius: 9999,
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.9) 0%, transparent 100%)",
          }}
        />
        {/* Label */}
        <div
          style={{
            position: "absolute",
            top: "38%",
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: 9,
            fontWeight: 700,
            letterSpacing: "0.12em",
            color: "rgba(15,23,42,0.7)",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
          }}
        >
          GLP-1 Rx
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Pill Jar (Daily Pill) ─── */
function PillJarAsset() {
  return (
    <motion.div
      key="jar"
      initial={{ opacity: 0, scale: 0.92, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, y: -10 }}
      transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 0,
      }}
    >
      {/* Lid */}
      <div
        style={{
          width: 160,
          height: 34,
          borderRadius: "16px 16px 0 0",
          background:
            "linear-gradient(135deg, #1D4ED8 0%, #2563EB 60%, #3B82F6 100%)",
          boxShadow: "0 -4px 16px rgba(37,99,235,0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 60,
            height: 4,
            borderRadius: 99,
            background: "rgba(255,255,255,0.4)",
          }}
        />
      </div>
      {/* Body */}
      <div
        style={{
          width: 160,
          height: 160,
          borderRadius: "0 0 20px 20px",
          background:
            "linear-gradient(160deg, rgba(255,255,255,0.65) 0%, rgba(219,234,254,0.5) 50%, rgba(191,219,254,0.4) 100%)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1.5px solid rgba(255,255,255,0.55)",
          borderTop: "none",
          boxShadow:
            "0 16px 48px rgba(37,99,235,0.2), inset 0 0 0 1px rgba(255,255,255,0.3)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Glare */}
        <div
          style={{
            position: "absolute",
            top: "8%",
            left: "12%",
            width: 6,
            height: "60%",
            borderRadius: 99,
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.85), transparent)",
          }}
        />
        {/* Label text area */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 4,
          }}
        >
          <span
            style={{
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "rgba(15,23,42,0.75)",
            }}
          >
            Daily
          </span>
          <span
            style={{
              fontSize: 20,
              fontWeight: 900,
              color: "#1D4ED8",
              letterSpacing: "-0.02em",
            }}
          >
            SLIM+
          </span>
          <span
            style={{
              fontSize: 9,
              color: "rgba(15,23,42,0.5)",
              letterSpacing: "0.08em",
            }}
          >
            30 CAPSULES
          </span>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── SVG Radiating Lines ─── */
function RadiatingLines({ containerRef }) {
  const [dims, setDims] = useState({ cx: 0, cy: 0, w: 0, h: 0 });
  const svgRef = useRef(null);

  useEffect(() => {
    const measure = () => {
      if (!containerRef.current || !svgRef.current) return;
      const wrapper = svgRef.current.parentElement;
      const rect = containerRef.current.getBoundingClientRect();
      const parentRect = wrapper.getBoundingClientRect();
      setDims({
        cx: rect.left - parentRect.left + rect.width / 2,
        cy: rect.top - parentRect.top + rect.height / 2,
        w: parentRect.width,
        h: parentRect.height,
      });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [containerRef]);

  if (!dims.w) return null;

  const { cx, cy, w, h } = dims;

  const nodes = [
    {
      label: "Silences Food Noise",
      tx: w * 0.04,
      ty: cy - 40,
      lx: cx - 130,
      ly: cy - 30,
      anchor: "end",
    },
    {
      label: "Crushes Cravings",
      tx: w * 0.04,
      ty: cy + 50,
      lx: cx - 130,
      ly: cy + 40,
      anchor: "end",
    },
    {
      label: "Targets Stubborn Fat",
      tx: w * 0.86,
      ty: cy - 10,
      lx: cx + 130,
      ly: cy - 10,
      anchor: "start",
    },
  ];

  return (
    <svg
      ref={svgRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        overflow: "visible",
      }}
    >
      {nodes.map((n, i) => (
        <g key={n.label}>
          <motion.line
            x1={cx}
            y1={cy}
            x2={n.lx}
            y2={n.ly}
            stroke="rgba(37,99,235,0.4)"
            strokeWidth={1}
            strokeDasharray="4 4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 + i * 0.15, ease: "easeOut" }}
          />
          <motion.circle
            cx={n.lx}
            cy={n.ly}
            r={3}
            fill="#2563EB"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.9 + i * 0.15 }}
          />
          <motion.text
            x={n.tx}
            y={n.ty}
            textAnchor={n.anchor}
            fill="currentColor"
            fontSize="12"
            fontWeight="600"
            fontFamily="var(--font-sans, sans-serif)"
            letterSpacing="0.03em"
            initial={{ opacity: 0, x: n.anchor === "end" ? -8 : 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 1.0 + i * 0.15 }}
          >
            {n.label}
          </motion.text>
        </g>
      ))}
    </svg>
  );
}

/* ─── Main HeroToggle Component ─── */
export default function HeroToggle({ selectedProduct, setSelectedProduct, scrollToCheckout }) {
  const containerRef = useRef(null);
  const wrapperRef = useRef(null);

  const isDesktop =
    typeof window !== "undefined" ? window.innerWidth >= 768 : true;

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 24px 60px",
        position: "relative",
      }}
    >
      {/* Ambient glow */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: 600,
          height: 400,
          background:
            "radial-gradient(ellipse, rgba(37,99,235,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Pill Toggle */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          position: "relative",
          display: "inline-flex",
          background: "rgba(15,23,42,0.06)",
          borderRadius: 9999,
          padding: 4,
          marginBottom: 48,
          border: "1px solid rgba(15,23,42,0.1)",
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
              padding: "10px 28px",
              borderRadius: 9999,
              border: "none",
              background: "transparent",
              cursor: "pointer",
              fontSize: "0.9375rem",
              fontWeight: 600,
              letterSpacing: "-0.01em",
              color:
                selectedProduct === opt.value
                  ? "#fff"
                  : "rgba(15,23,42,0.6)",
              transition: "color 0.2s",
              zIndex: 1,
              fontFamily: "inherit",
            }}
          >
            {selectedProduct === opt.value && (
              <motion.div
                layoutId="toggle-pill"
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: 9999,
                  background: "#0F172A",
                  zIndex: -1,
                }}
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            {opt.label}
          </button>
        ))}
      </motion.div>

      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        style={{
          fontSize: "clamp(2rem, 5vw, 3.5rem)",
          fontWeight: 900,
          letterSpacing: "-0.035em",
          textAlign: "center",
          lineHeight: 1.1,
          maxWidth: 700,
          marginBottom: 12,
        }}
      >
        {selectedProduct === "pen"
          ? "One Shot. All Week."
          : "One Pill. Every Day."}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        style={{
          fontSize: "1.0625rem",
          color: "rgba(15,23,42,0.55)",
          textAlign: "center",
          maxWidth: 420,
          lineHeight: 1.6,
          marginBottom: 56,
        }}
      >
        {selectedProduct === "pen"
          ? "Clinically-backed GLP-1 therapy. Weekly dosing. Dramatic results."
          : "Precision metabolic support. Daily capsule. Zero injections."}
      </motion.p>

      {/* Central Asset Container with SVG lines */}
      <div
        ref={wrapperRef}
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 680,
          height: 320,
          marginBottom: 52,
        }}
      >
        {/* The product visual */}
        <div
          ref={containerRef}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 220,
            height: 280,
          }}
        >
          <AnimatePresence mode="wait">
            {selectedProduct === "pen" ? (
              <VialAsset key="vial" />
            ) : (
              <PillJarAsset key="jar" />
            )}
          </AnimatePresence>
        </div>

        {/* SVG radiating lines (desktop only) */}
        {typeof window !== "undefined" && window.innerWidth >= 640 && (
          <RadiatingLines containerRef={containerRef} />
        )}

        {/* Mobile: stacked benefit chips */}
        <div
          style={{
            display: "flex",
            gap: 8,
            justifyContent: "center",
            position: "absolute",
            bottom: -10,
            left: 0,
            right: 0,
          }}
          className="flex sm:hidden flex-wrap"
        >
          {["Silences Food Noise", "Crushes Cravings", "Targets Stubborn Fat"].map(
            (label) => (
              <span
                key={label}
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  padding: "4px 12px",
                  borderRadius: 9999,
                  background: "rgba(37,99,235,0.08)",
                  border: "1px solid rgba(37,99,235,0.2)",
                  color: "#2563EB",
                }}
              >
                {label}
              </span>
            )
          )}
        </div>
      </div>

      {/* CTA */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        whileHover={{ scale: 1.025 }}
        whileTap={{ scale: 0.975 }}
        onClick={scrollToCheckout}
        className="btn-shimmer"
        style={{
          width: "100%",
          maxWidth: 420,
          padding: "18px 32px",
          borderRadius: 14,
          border: "none",
          color: "#fff",
          fontSize: "1.0625rem",
          fontWeight: 700,
          letterSpacing: "-0.01em",
          cursor: "pointer",
          boxShadow:
            "0 4px 24px rgba(37,99,235,0.4), 0 1px 0 rgba(255,255,255,0.15) inset",
          fontFamily: "inherit",
        }}
      >
        Get Your Supply Now →
      </motion.button>

      {/* Subtle scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        style={{
          position: "absolute",
          bottom: 28,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
        }}
      >
        <span
          style={{
            fontSize: "0.6875rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "rgba(15,23,42,0.3)",
          }}
        >
          Scroll to learn more
        </span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          style={{
            width: 20,
            height: 30,
            borderRadius: 10,
            border: "1.5px solid rgba(15,23,42,0.2)",
            display: "flex",
            justifyContent: "center",
            paddingTop: 5,
          }}
        >
          <div
            style={{
              width: 3,
              height: 6,
              borderRadius: 99,
              background: "rgba(15,23,42,0.35)",
            }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
