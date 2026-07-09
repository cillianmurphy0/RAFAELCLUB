"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const FOOTER_COLS = [
  {
    label: "About",
    links: [
      { text: "Who We Are", href: "#hero" },
      { text: "About the Program", href: "#hero" },
      { text: "Reviews", href: "#reviews" },
    ],
  },
  {
    label: "Treatments",
    links: [
      { text: "Semaglutide", href: "#hero" },
      { text: "Tirzepatide", href: "#hero" },
      { text: "GLP-1 Tablets", href: "#hero" },
    ],
  },
  {
    label: "Learn",
    links: [
      { text: "FAQs", href: "#faq" },
      { text: "Help Center", href: "#faq" },
      { text: "How It Works", href: "#concierge" },
    ],
  },
  {
    label: "Social",
    links: [
      { text: "Twitter / X", href: "#" },
      { text: "Instagram", href: "#" },
      { text: "TikTok", href: "#" },
    ],
  },
];

const LEGAL_LINKS = [
  "Terms & Conditions",
  "Privacy",
  "Contact Us",
];

function CardIcon({ children }) {
  return (
    <div style={{
      width: 48, height: 32, borderRadius: 6,
      background: "rgba(255,255,255,0.08)",
      border: "1px solid rgba(255,255,255,0.1)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 4,
    }}>{children}</div>
  );
}

function PaymentIcons() {
  return (
    <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
      {/* Visa */}
      <CardIcon>
        <svg viewBox="0 0 48 32" width="40" height="26" fill="none">
          <text x="6" y="22" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="14" fontStyle="italic" fill="#1A1F71">VISA</text>
        </svg>
      </CardIcon>
      {/* Mastercard */}
      <CardIcon>
        <svg viewBox="0 0 48 32" width="40" height="26" fill="none">
          <circle cx="18" cy="16" r="10" fill="#EB001B" opacity="0.9" />
          <circle cx="30" cy="16" r="10" fill="#F79E1B" opacity="0.9" />
          <path d="M24 8.6a10 10 0 010 14.8 10 10 0 000-14.8z" fill="#FF5F00" />
        </svg>
      </CardIcon>
      {/* Amex */}
      <CardIcon>
        <svg viewBox="0 0 48 32" width="40" height="26" fill="none">
          <rect x="2" y="4" width="44" height="24" rx="3" fill="#2E77BC" />
          <text x="8" y="20" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="9" fill="white">AMEX</text>
        </svg>
      </CardIcon>
      {/* Discover */}
      <CardIcon>
        <svg viewBox="0 0 48 32" width="40" height="26" fill="none">
          <rect x="2" y="4" width="44" height="24" rx="3" fill="#F47216" />
          <text x="6" y="20" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="7" fill="white">DISCOVER</text>
        </svg>
      </CardIcon>
    </div>
  );
}

export default function LuxuryFooter() {
  return (
    <footer
      id="footer"
      style={{
        background: "#1C355E",
        color: "#fff",
        paddingTop: 0,
        paddingBottom: 0,
        borderRadius: "3rem 3rem 0 0",
        width: "100%",
        marginTop: 48,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Wave decoration */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          opacity: 0.04,
          pointerEvents: "none",
        }}
      >
        <svg
          viewBox="0 0 1440 600"
          fill="none"
          style={{ width: "100%", height: "100%", position: "absolute", bottom: 0 }}
          preserveAspectRatio="none"
        >
          <path
            d="M0 200C200 100 400 350 720 250S1200 100 1440 300V600H0V200Z"
            fill="rgba(226,255,102,0.6)"
          />
          <path
            d="M0 350C300 200 500 450 800 300S1300 250 1440 400V600H0V350Z"
            fill="rgba(226,255,102,0.4)"
          />
        </svg>
      </div>

      {/* Large centered logo — use filter for dark bg */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          paddingTop: 80,
          paddingBottom: 48,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <img
            src="/logo.png"
            alt="AEON"
            style={{
              height: "clamp(100px, 16vw, 180px)",
              width: "auto",
              objectFit: "contain",
              filter: "brightness(0) invert(1)",
              mixBlendMode: "screen",
              opacity: 0.95,
            }}
          />
        </motion.div>
      </div>

      {/* Divider */}
      <div
        style={{
          height: 1,
          background: "rgba(255,255,255,0.08)",
          margin: "0 32px 48px",
          position: "relative",
          zIndex: 1,
        }}
      />

      {/* Main content */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          padding: "0 32px",
          maxWidth: 1280,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: 48,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: 32,
          }}
        >
          {FOOTER_COLS.map((col) => (
            <div key={col.label}>
              <p
                className="font-body"
                style={{
                  fontSize: "0.6875rem",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.3)",
                  marginBottom: 16,
                }}
              >
                {col.label}
              </p>
              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {col.links.map((link) => (
                  <li key={link.text}>
                    <a
                      href={link.href}
                      className="font-body"
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: "rgba(255,255,255,0.6)",
                        fontSize: "0.8125rem",
                        fontWeight: 500,
                        padding: 0,
                        fontFamily: "inherit",
                        transition: "color 0.15s",
                        letterSpacing: "-0.01em",
                        textAlign: "left",
                        textDecoration: "none",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.color = "rgba(255,255,255,0.6)")
                      }
                    >
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Subscribe */}
          <div>
            <p
              className="font-heading"
              style={{
                fontSize: "1.25rem",
                fontStyle: "italic",
                color: "#fff",
                letterSpacing: "-0.03em",
                lineHeight: 1.3,
                marginBottom: 16,
              }}
            >
              Subscribe now for exclusive health and wellness insights!
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 0,
                background: "rgba(255,255,255,0.06)",
                borderRadius: 9999,
                border: "1px solid rgba(255,255,255,0.1)",
                overflow: "hidden",
              }}
            >
              <input
                type="email"
                placeholder="Your email here"
                className="font-body"
                style={{
                  flex: 1,
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  padding: "14px 20px",
                  fontSize: "0.875rem",
                  color: "#fff",
                  fontFamily: "inherit",
                }}
              />
              <button
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  background: "#E2FF66",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 4,
                  flexShrink: 0,
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="#1C355E"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </button>
            </div>
            <p
              className="font-body"
              style={{
                marginTop: 10,
                fontSize: "0.6875rem",
                color: "rgba(255,255,255,0.2)",
                lineHeight: 1.5,
              }}
            >
              By signing up you agree to our{" "}
              <span style={{ textDecoration: "underline", cursor: "pointer" }}>
                Privacy Policy
              </span>
              . Unsubscribe anytime.
            </p>
            <PaymentIcons />
          </div>
        </div>
      </div>

      {/* Legal links */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          padding: "0 32px",
          maxWidth: 1280,
          margin: "32px auto 0",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px 24px",
            marginBottom: 24,
          }}
        >
          {LEGAL_LINKS.map((link) => (
            <button
              key={link}
              className="font-body"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "rgba(255,255,255,0.35)",
                fontSize: "0.75rem",
                fontWeight: 600,
                padding: 0,
                fontFamily: "inherit",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.7)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.35)")}
            >
              {link}
            </button>
          ))}
        </div>

        <Link href="/cart">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="font-body cta-glow"
            style={{
              background: "#E2FF66",
              color: "#1C355E",
              border: "2px solid #E2FF66",
              borderRadius: 9999,
              padding: "14px 32px",
              fontWeight: 700,
              fontSize: "0.8125rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              cursor: "pointer",
              fontFamily: "inherit",
              marginBottom: 32,
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            Start My Free Visit
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#1C355E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="7" cy="7" r="6" />
              <path d="M5.5 5l3 2-3 2" />
            </svg>
          </motion.button>
        </Link>
      </div>

      {/* Divider */}
      <div
        style={{
          height: 1,
          background: "rgba(255,255,255,0.06)",
          margin: "0 32px",
          position: "relative",
          zIndex: 1,
        }}
      />

      {/* Legal disclaimer */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          padding: "28px 32px 40px",
          maxWidth: 1280,
          margin: "0 auto",
        }}
      >
        <p
          className="font-body"
          style={{ fontSize: "0.625rem", color: "rgba(255,255,255,0.15)", lineHeight: 1.7, marginBottom: 12 }}
        >
          The recognized brand name medications Zepbound™ and Mounjaro® are manufactured by Eli
          Lilly and Company™. The brand name medications Wegovy® and Ozempic® are manufactured by
          Novo Nordisk A/S. AEON does NOT manufacture or distribute these medications and has no
          direct affiliation with Eli Lilly and Company™ or Novo Nordisk A/S.
        </p>
        <p
          className="font-body"
          style={{ fontSize: "0.625rem", color: "rgba(255,255,255,0.12)", lineHeight: 1.7 }}
        >
          The products offered by AEON are compounded medications prepared by licensed compounding
          pharmacies. These formulations are not approved by the U.S. Food and Drug Administration
          (FDA). Product images for illustration only.
        </p>
      </div>
    </footer>
  );
}
