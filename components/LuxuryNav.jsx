"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { label: "ABOUT", href: "#hero" },
  { label: "TREATMENTS", href: "#hero" },
  { label: "REVIEWS", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

function MobileMenu({ open, onClose, ctaLabel, ctaHref }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          style={{
            position: "fixed",
            top: 112,
            left: 0,
            right: 0,
            zIndex: 49,
            background: "rgba(248,247,244,0.98)",
            backdropFilter: "blur(20px)",
            padding: "20px 32px 28px",
            borderBottom: "1px solid rgba(28,53,94,0.07)",
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              style={{
                display: "block",
                padding: "14px 0",
                borderBottom: "1px solid rgba(28,53,94,0.06)",
                cursor: "pointer",
                textDecoration: "none",
              }}
            >
              <span
                className="font-body"
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  color: "#1C355E",
                }}
              >
                {link.label}
              </span>
            </a>
          ))}
          <Link href={ctaHref}>
            <button
              style={{
                marginTop: 20,
                width: "100%",
                background: "#E2FF66",
                color: "#1C355E",
                border: "none",
                borderRadius: 9999,
                padding: "14px 24px",
                fontWeight: 700,
                fontSize: "0.875rem",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              {ctaLabel}
            </button>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function LuxuryNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // Dynamic CTA based on page
  const isCheckoutFlow = pathname === "/cart" || pathname === "/checkout";
  const ctaLabel = isCheckoutFlow ? "SIGN UP" : "BUY NOW";
  const ctaHref = isCheckoutFlow ? "/signup" : "/cart";

  useEffect(() => {
    if (!menuOpen) return;
    const close = () => setMenuOpen(false);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [menuOpen]);

  return (
    <>
      <nav
        className="nav-glass"
        role="navigation"
        aria-label="Main navigation"
        style={{
          position: "fixed",
          top: 40,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: "0 32px",
          height: 72,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Left: Desktop nav links */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
          }}
          className="hidden-mobile"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-body"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "0.6875rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#1C355E",
                transition: "opacity 0.15s",
                fontFamily: "inherit",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.55")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile: Hamburger */}
        <button
          className={`show-mobile ${menuOpen ? "ham-open" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            setMenuOpen((v) => !v);
          }}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 6,
            display: "none",
            flexDirection: "column",
            gap: "5px",
          }}
          aria-label="Toggle menu"
        >
          <span className="ham-line" />
          <span className="ham-line" />
          <span className="ham-line" />
        </button>

        {/* Center: Logo SVG */}
        <Link
          href="/"
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <img
            src="/logo.png"
            alt="AEON"
            style={{
              height: 56,
              width: "auto",
              objectFit: "contain",
              mixBlendMode: "multiply",
            }}
          />
        </Link>

        {/* Right: CTA */}
        <Link href={ctaHref}>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="font-body cta-glow"
            style={{
              background: "#E2FF66",
              color: "#1C355E",
              border: "none",
              borderRadius: 9999,
              padding: "10px 24px",
              fontWeight: 700,
              fontSize: "0.8125rem",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              cursor: "pointer",
              fontFamily: "inherit",
              transition: "box-shadow 0.25s",
            }}
          >
            {ctaLabel}
          </motion.button>
        </Link>
      </nav>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} ctaLabel={ctaLabel} ctaHref={ctaHref} />
    </>
  );
}
