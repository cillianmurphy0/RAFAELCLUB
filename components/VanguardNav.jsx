"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = ["Science", "Outcomes", "FAQ"];

function Chevron() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
      <path d="M2.5 3.75L5 6.25L7.5 3.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MobileMenu({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile"
          initial={{ opacity: 0, y: -12, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.97 }}
          transition={{ duration: 0.22, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{
            position: "fixed",
            top: 110,
            left: "50%",
            transform: "translateX(-50%)",
            width: "95%",
            maxWidth: 900,
            background: "rgba(15,23,42,0.97)",
            backdropFilter: "blur(20px)",
            borderRadius: 20,
            padding: 20,
            zIndex: 49,
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 24px 80px rgba(0,0,0,0.5)",
          }}
          onClick={onClose}
        >
          {NAV_LINKS.map((link) => (
            <div
              key={link}
              style={{
                padding: "14px 16px",
                color: "rgba(255,255,255,0.7)",
                fontSize: "1rem",
                fontWeight: 500,
                cursor: "pointer",
                borderRadius: 10,
                fontFamily: "var(--font-body)",
                letterSpacing: "-0.01em",
                transition: "color 0.15s, background 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#fff";
                e.currentTarget.style.background = "rgba(255,255,255,0.05)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "rgba(255,255,255,0.7)";
                e.currentTarget.style.background = "none";
              }}
            >
              {link}
            </div>
          ))}
          <div style={{ height: 1, background: "rgba(255,255,255,0.06)", margin: "8px 0" }} />
          <button
            style={{
              width: "100%", marginTop: 8,
              background: "#fff", color: "#000",
              border: "none", borderRadius: 9999,
              padding: "13px 20px",
              fontWeight: 700, fontSize: "0.9375rem",
              cursor: "pointer", fontFamily: "inherit",
            }}
          >
            Check Eligibility
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function VanguardNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const close = () => setMenuOpen(false);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [menuOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.15 }}
        role="navigation"
        aria-label="Main navigation"
        className="dark-glass"
        style={{
          position: "fixed",
          top: 60,
          left: "50%",
          transform: "translateX(-50%)",
          width: "95%",
          maxWidth: 900,
          borderRadius: 9999,
          padding: "12px 24px",
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mixBlendMode: "normal",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── Desktop: Left nav links ── */}
        <div
          className="hidden md:flex"
          style={{ display: "flex", alignItems: "center", gap: 4 }}
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              className="font-body"
              style={{
                background: "none", border: "none", cursor: "pointer",
                color: "rgba(255,255,255,0.65)", fontSize: "0.875rem",
                fontWeight: 500, padding: "7px 12px", borderRadius: 9999,
                display: "flex", alignItems: "center", gap: 4,
                transition: "color 0.15s, background 0.15s",
                letterSpacing: "-0.01em", fontFamily: "inherit",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#fff";
                e.currentTarget.style.background = "rgba(255,255,255,0.07)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "rgba(255,255,255,0.65)";
                e.currentTarget.style.background = "none";
              }}
            >
              {link}
            </button>
          ))}
        </div>

        {/* ── Mobile: Hamburger ── */}
        <button
          className={`flex md:hidden ${menuOpen ? "ham-open" : ""}`}
          style={{ background: "none", border: "none", cursor: "pointer", padding: 6, display: "flex", flexDirection: "column", gap: "5px" }}
          aria-label="Toggle menu"
          onClick={(e) => { e.stopPropagation(); setMenuOpen((v) => !v); }}
        >
          <span className="ham-line" />
          <span className="ham-line" />
          <span className="ham-line" />
        </button>

        {/* ── Center: Brand wordmark (absolutely positioned) ── */}
        <div style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", pointerEvents: "none" }}>
          <span
            className="font-heading"
            style={{
              fontSize: "1.25rem",
              fontWeight: 900,
              letterSpacing: "-0.04em",
              color: "#fff",
              textTransform: "uppercase",
            }}
          >
            AEON
          </span>
        </div>

        {/* ── Right: CTA ── */}
        <motion.button
          whileHover={{ scale: 1.04, background: "#E5E5E5" }}
          whileTap={{ scale: 0.97 }}
          className="font-body"
          style={{
            background: "#fff", color: "#000",
            border: "none", borderRadius: 9999,
            padding: "8px 20px",
            fontSize: "0.8125rem", fontWeight: 700,
            cursor: "pointer", letterSpacing: "-0.01em",
            whiteSpace: "nowrap", fontFamily: "inherit",
            boxShadow: "0 2px 8px rgba(0,0,0,0.25)",
          }}
        >
          Check Eligibility
        </motion.button>
      </motion.nav>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
