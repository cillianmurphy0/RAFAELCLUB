"use client";

import { motion } from "framer-motion";

const CARDS = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    stat: "1,000,000+",
    title: "Trusted patients",
    body: "Join a network of patients who have successfully reclaimed their health through our licensed healthcare providers.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
    stat: "100%",
    title: "Fully regulated & safe",
    body: "Advanced, modern treatments dispensing exclusively UK/US-licensed medications from registered pharmacies.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
      </svg>
    ),
    stat: "24/7",
    title: "Clinical support",
    body: "Your journey doesn't end at checkout. Get ongoing, personalized advice from our expert dietitians and pharmacists whenever you need it.",
  },
];

export default function BentoGrid() {
  return (
    <section
      id="science"
      style={{
        background: "#fff",
        padding: "100px 24px",
      }}
    >
      <div style={{ maxWidth: 1040, margin: "0 auto" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true }}
          style={{ marginBottom: 56 }}
        >
          <p
            className="font-body"
            style={{
              fontSize: "0.75rem", fontWeight: 600,
              letterSpacing: "0.14em", textTransform: "uppercase",
              color: "rgba(5,5,5,0.3)", marginBottom: 12,
            }}
          >
            Why AEON
          </p>
          <h2
            className="font-heading"
            style={{
              fontSize: "clamp(2rem, 4.5vw, 3rem)",
              fontWeight: 900, letterSpacing: "-0.04em",
              color: "#050505", lineHeight: 1.05,
            }}
          >
            Clinical authority.
            <br />
            <span style={{ color: "rgba(5,5,5,0.25)" }}>Delivered differently.</span>
          </h2>
        </motion.div>

        {/* Bento grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 20,
          }}
        >
          {CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              viewport={{ once: true }}
              style={{
                background: "#F4F4F5",
                borderRadius: 28,
                padding: 32,
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Icon */}
              <div
                style={{
                  width: 52, height: 52,
                  borderRadius: 14,
                  background: "#050505",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#F9F9F9",
                  marginBottom: 28,
                  flexShrink: 0,
                }}
              >
                {card.icon}
              </div>

              {/* Stat */}
              <div
                className="font-heading"
                style={{
                  fontSize: "2.25rem",
                  fontWeight: 900,
                  letterSpacing: "-0.04em",
                  color: "#050505",
                  lineHeight: 1,
                  marginBottom: 6,
                }}
              >
                {card.stat}
              </div>

              <h3
                className="font-heading"
                style={{
                  fontSize: "1.125rem",
                  fontWeight: 700,
                  letterSpacing: "-0.04em",
                  color: "#050505",
                  marginBottom: 12,
                  lineHeight: 1.2,
                }}
              >
                {card.title}
              </h3>

              <p
                className="font-body"
                style={{
                  fontSize: "0.875rem",
                  color: "rgba(5,5,5,0.5)",
                  lineHeight: 1.65,
                  letterSpacing: "-0.01em",
                }}
              >
                {card.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
