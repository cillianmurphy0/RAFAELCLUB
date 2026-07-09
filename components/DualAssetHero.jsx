"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const PRODUCTS = {
  pen: {
    tag: "Signature Treatment",
    title: "The AEON Pen",
    subtitle: "Weekly GLP-1 injection. One shot, all week.",
    img: "/aeon_veil.svg",
    alt: "AEON Pen — weekly GLP-1 injection",
    pointers: [
      { label: "Quiets Food Noise", pos: { top: "25%", left: "15%" }, arrow: "right" },
      { label: "Crushes Cravings", pos: { top: "50%", right: "12%" }, arrow: "left" },
      { label: "Accelerates Fat Burn", pos: { bottom: "25%", left: "15%" }, arrow: "right" },
    ],
  },
  pill: {
    tag: "Oral Treatment",
    title: "The AEON Pill",
    subtitle: "Daily GLP-1 tablet. No needles. Total convenience.",
    img: "/aeon_pill.svg",
    alt: "AEON Pill — daily GLP-1 tablet",
    pointers: [
      { label: "Zero Injections", pos: { top: "25%", left: "15%" }, arrow: "right" },
      { label: "Daily Convenience", pos: { top: "50%", right: "12%" }, arrow: "left" },
      { label: "Clinically Proven", pos: { bottom: "25%", left: "15%" }, arrow: "right" },
    ],
  },
};

function Pointer({ label, style, arrow }) {
  // arrow 'right' means it's on the left pointing right to the product.
  // arrow 'left' means it's on the right pointing left to the product.
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.7 }}
      className={`pointer-wrapper ${arrow === 'right' ? 'wrap-left' : 'wrap-right'}`}
      style={{ position: "absolute", zIndex: 15, ...style }}
    >
      <div className="pointer-pill-inner">
        <div
          className="font-body pointer-content"
          style={{
            position: "relative",
            background: "rgba(255,255,255,0.85)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(28,53,94,0.1)",
            borderRadius: 9999,
            padding: "8px 18px",
            fontSize: "0.6875rem",
            fontWeight: 700,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: "#1C355E",
            whiteSpace: "nowrap",
            boxShadow: "0 4px 12px rgba(28,53,94,0.08)",
            display: "flex",
            alignItems: "center",
          }}
        >
          {label}

          {/* The line pointing to the product */}
          {arrow === "right" && (
            <div className="pointer-line pointer-line-right" style={{
              position: "absolute", top: "50%", right: "-40px", width: "40px", height: "1px", backgroundColor: "rgba(28,53,94,0.3)", transform: "translateY(-50%)"
            }}>
              <div style={{ position: "absolute", right: 0, top: "50%", transform: "translate(50%, -50%)", width: 5, height: 5, borderRadius: "50%", backgroundColor: "rgba(28,53,94,0.6)" }} />
            </div>
          )}
          {arrow === "left" && (
            <div className="pointer-line pointer-line-left" style={{
              position: "absolute", top: "50%", left: "-40px", width: "40px", height: "1px", backgroundColor: "rgba(28,53,94,0.3)", transform: "translateY(-50%)"
            }}>
              <div style={{ position: "absolute", left: 0, top: "50%", transform: "translate(-50%, -50%)", width: 5, height: 5, borderRadius: "50%", backgroundColor: "rgba(28,53,94,0.6)" }} />
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function DualAssetHero() {
  const [selected, setSelected] = useState("pen");
  const product = PRODUCTS[selected];

  return (
    <section
      id="hero"
      style={{
        paddingTop: 128,
        paddingBottom: 0,
        paddingLeft: 16,
        paddingRight: 16,
        maxWidth: 1280,
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 8, position: "relative", zIndex: 10 }}>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.05 }}
          className="font-heading"
          style={{
            fontSize: "clamp(2.5rem, 7vw, 5rem)",
            fontStyle: "italic",
            color: "#1C355E",
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
            marginBottom: 20,
            maxWidth: 720,
            margin: "0 auto 20px",
          }}
        >
          Effortless weight loss.{" "}
          <span style={{ fontStyle: "normal" }}>Doctor-prescribed.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="font-body"
          style={{
            fontSize: "1.0625rem",
            color: "rgba(28,53,94,0.55)",
            maxWidth: 480,
            margin: "0 auto 28px",
            lineHeight: 1.65,
          }}
        >
          Clinically proven GLP-1 therapy to strip up to{" "}
          <strong style={{ color: "#1C355E" }}>22% of your body weight.</strong> No clinic
          visits required.
        </motion.p>

        {/* Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
          style={{
            display: "inline-flex",
            background: "rgba(28,53,94,0.06)",
            borderRadius: 9999,
            padding: 5,
            marginBottom: 12,
          }}
        >
          {[
            { value: "pen", label: "The AEON Pen" },
            { value: "pill", label: "The AEON Pill" },
          ].map((opt) => (
            <button
              key={opt.value}
              onClick={() => setSelected(opt.value)}
              className="font-body"
              style={{
                position: "relative",
                padding: "10px 28px",
                borderRadius: 9999,
                border: "none",
                background: "transparent",
                cursor: "pointer",
                fontSize: "0.875rem",
                fontWeight: 600,
                letterSpacing: "-0.01em",
                color: selected === opt.value ? "#1C355E" : "rgba(28,53,94,0.45)",
                transition: "color 0.2s",
                zIndex: 1,
                fontFamily: "inherit",
              }}
            >
              {selected === opt.value && (
                <motion.div
                  layoutId="heroToggle"
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: 9999,
                    background: "#fff",
                    zIndex: -1,
                    boxShadow: "0 2px 8px rgba(28,53,94,0.08)",
                  }}
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              {opt.label}
            </button>
          ))}
        </motion.div>
      </div>

      {/* Product showcase — pointers are RELATIVE to image wrapper */}
      <div
        style={{
          position: "relative",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "visible",
        }}
      >
        <motion.div
          animate={{ y: [0, -16, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "relative",
            zIndex: 10,
            width: "100%",
            maxWidth: 900,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Pointers are children of this wrapper — so % positions are relative to image area */}
          {product.pointers.map((p) => (
            <Pointer key={p.label} label={p.label} style={p.pos} arrow={p.arrow} />
          ))}

          {/* Ground shadow */}
          <div
            style={{
              position: "absolute",
              bottom: -12,
              left: "50%",
              transform: "translateX(-50%)",
              width: "40%",
              height: 32,
              background: "radial-gradient(ellipse, rgba(28,53,94,0.12) 0%, transparent 70%)",
              filter: "blur(10px)",
              zIndex: 0,
            }}
          />

          <AnimatePresence mode="wait">
            <motion.img
              key={selected}
              src={product.img}
              alt={product.alt}
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.88 }}
              transition={{ duration: 0.4 }}
              className="hero-product-image"
              style={{
                width: "100%",
                maxWidth: 900,
                height: "auto",
                objectFit: "contain",
                filter: "drop-shadow(0 32px 64px rgba(28,53,94,0.2))",
                position: "relative",
                zIndex: 1,
              }}
            />
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Product info + CTA */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.25 }}
        style={{
          textAlign: "center",
          paddingTop: 16,
          paddingBottom: 48,
          position: "relative",
          zIndex: 10,
        }}
      >
        <div
          className="font-body"
          style={{
            display: "inline-block",
            background: "rgba(28,53,94,0.06)",
            padding: "4px 14px",
            borderRadius: 9999,
            fontSize: "0.625rem",
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "rgba(28,53,94,0.5)",
            marginBottom: 10,
          }}
        >
          {product.tag}
        </div>

        <h2
          className="font-heading"
          style={{
            fontSize: "1.75rem",
            fontStyle: "italic",
            color: "#1C355E",
            letterSpacing: "-0.03em",
            lineHeight: 1.15,
            marginBottom: 8,
          }}
        >
          {product.title}
        </h2>
        <p
          className="font-body"
          style={{
            fontSize: "0.9375rem",
            color: "rgba(28,53,94,0.55)",
            maxWidth: 380,
            margin: "0 auto 24px",
            lineHeight: 1.6,
          }}
        >
          {product.subtitle}
        </p>

        <Link href="/cart">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="font-body cta-glow"
            style={{
              background: "#E2FF66",
              color: "#1C355E",
              border: "none",
              borderRadius: 9999,
              padding: "16px 48px",
              fontWeight: 700,
              fontSize: "0.9375rem",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              cursor: "pointer",
              fontFamily: "inherit",
              transition: "box-shadow 0.25s",
            }}
          >
            BUY NOW — $1.99 →
          </motion.button>
        </Link>

        {/* Social proof strip */}
        <div
          style={{
            marginTop: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            fontSize: "0.8125rem",
            color: "rgba(28,53,94,0.4)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            {[1, 2, 3, 4, 5].map((i) => (
              <img
                key={i}
                src={`/avatar_${i}.png`}
                alt="Patient"
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  border: "2px solid #F8F7F4",
                  marginLeft: i > 1 ? -12 : 0,
                  objectFit: "cover",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                  zIndex: 10 - i,
                  position: "relative",
                }}
              />
            ))}
          </div>
          <span className="font-body">
            Joined by <strong style={{ color: "#1C355E" }}>Sarah + 54,287</strong> patients
          </span>
        </div>
      </motion.div>
    </section>
  );
}
