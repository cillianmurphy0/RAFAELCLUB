"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "Products", hasChevron: true },
  { label: "Science", hasChevron: false },
  { label: "About", hasChevron: false },
  { label: "Reviews", hasChevron: false },
];

/* ─── Chevron icon ─── */
function Chevron() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ─── Hamburger button ─── */
function Hamburger({ open, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label={open ? "Close menu" : "Open menu"}
      className={open ? "ham-open" : ""}
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        padding: "6px",
        display: "flex",
        flexDirection: "column",
        gap: "6px",
        zIndex: 60,
      }}
    >
      <span className="ham-line" />
      <span className="ham-line" />
      <span className="ham-line" />
    </button>
  );
}

/* ─── Mobile Dropdown Menu ─── */
function MobileMenu({ open }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-menu"
          initial={{ opacity: 0, y: -16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -16, scale: 0.97 }}
          transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{
            position: "fixed",
            top: 76,
            left: "50%",
            transform: "translateX(-50%)",
            width: "calc(95% - 0px)",
            maxWidth: "1280px",
            background: "#111",
            borderRadius: 20,
            padding: "24px",
            zIndex: 49,
            display: "flex",
            flexDirection: "column",
            gap: 4,
            boxShadow: "0 24px 64px rgba(0,0,0,0.5)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#fff",
                fontSize: "1.125rem",
                fontWeight: 600,
                padding: "14px 16px",
                borderRadius: 12,
                textAlign: "left",
                fontFamily: "inherit",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "none")}
            >
              {link.label}
              {link.hasChevron && <Chevron />}
            </button>
          ))}
          <div style={{ height: 1, background: "rgba(255,255,255,0.06)", margin: "8px 0" }} />
          <button
            style={{
              background: "#fff",
              color: "#000",
              border: "none",
              borderRadius: 9999,
              padding: "14px 24px",
              fontWeight: 700,
              fontSize: "0.9375rem",
              cursor: "pointer",
              fontFamily: "inherit",
              marginTop: 4,
            }}
          >
            Get Approved →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Main FloatingNav ─── */
export default function FloatingNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on outside click
  useEffect(() => {
    if (!menuOpen) return;
    const close = () => setMenuOpen(false);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [menuOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
        role="navigation"
        aria-label="Main navigation"
        className="nav-glow"
        style={{
          position: "fixed",
          top: 16,
          left: "50%",
          transform: "translateX(-50%)",
          width: "95%",
          maxWidth: 1280,
          background: scrolled
            ? "rgba(10, 10, 10, 0.97)"
            : "#0A0A0A",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          borderRadius: 9999,
          padding: "12px 24px",
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transition: "background 0.3s",
          border: "1px solid rgba(255,255,255,0.07)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── Desktop Left: Nav Links ── */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
          }}
          // Hide on mobile, show hamburger instead
          className="hidden md:flex"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "rgba(255,255,255,0.75)",
                fontSize: "0.875rem",
                fontWeight: 500,
                padding: "7px 12px",
                borderRadius: 9999,
                display: "flex",
                alignItems: "center",
                gap: 4,
                transition: "color 0.15s, background 0.15s",
                fontFamily: "inherit",
                letterSpacing: "-0.01em",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#fff";
                e.currentTarget.style.background = "rgba(255,255,255,0.07)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "rgba(255,255,255,0.75)";
                e.currentTarget.style.background = "none";
              }}
            >
              {link.label}
              {link.hasChevron && (
                <span style={{ color: "rgba(255,255,255,0.4)", lineHeight: 0 }}>
                  <Chevron />
                </span>
              )}
            </button>
          ))}
        </div>

        {/* ── Mobile Left: Hamburger ── */}
        <div
          className="flex md:hidden"
          onClick={(e) => {
            e.stopPropagation();
            setMenuOpen((v) => !v);
          }}
        >
          <Hamburger open={menuOpen} onClick={() => {}} />
        </div>

        {/* ── Center: NOVO Logo (absolutely centered) ── */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
            pointerEvents: "none",
          }}
        >
          <span
            className="font-display"
            style={{
              fontSize: "1.375rem",
              fontWeight: 900,
              letterSpacing: "0.12em",
              color: "#fff",
              textTransform: "uppercase",
            }}
          >
            NOVO
          </span>
        </div>

        {/* ── Right: CTA Button ── */}
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          style={{
            background: "#fff",
            color: "#000",
            border: "none",
            borderRadius: 9999,
            padding: "8px 18px",
            fontSize: "0.8125rem",
            fontWeight: 700,
            cursor: "pointer",
            letterSpacing: "-0.01em",
            whiteSpace: "nowrap",
            fontFamily: "inherit",
            boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
          }}
        >
          Get Approved
        </motion.button>
      </motion.nav>

      {/* Mobile Menu Dropdown */}
      <MobileMenu open={menuOpen} />
    </>
  );
}
