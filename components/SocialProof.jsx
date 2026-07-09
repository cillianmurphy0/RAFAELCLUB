"use client";

import { motion } from "framer-motion";

const TESTIMONIALS = [
  {
    quote: "I feel like a completely different person. I don't need somebody to tell me I'm pretty anymore. I just know I am.",
    name: "Lynda",
    stat: "—28 lbs",
    initial: "L",
  },
  {
    quote: "It changed my life. My confidence is back. I'm finally wearing clothes that I actually feel good in, rather than clothes built to cover me up.",
    name: "Graham",
    stat: "—34 lbs",
    initial: "G",
  },
  {
    quote: "I was too embarrassed to even walk out the door. Now, I'm over 30 lbs down, feeling healthier, and exercising without losing my breath.",
    name: "Jessica",
    stat: "—31 lbs",
    initial: "J",
  },
];

function StarRow() {
  return (
    <div style={{ display: "flex", gap: 3, marginBottom: 16 }}>
      {[...Array(5)].map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#050505" aria-hidden="true">
          <path d="M7 1l1.545 3.09L12 4.709l-2.5 2.408.59 3.383L7 8.9l-3.09 1.6.59-3.383L2 4.709l3.455-.619L7 1z" />
        </svg>
      ))}
    </div>
  );
}

export default function SocialProof() {
  return (
    <section
      id="outcomes"
      style={{
        background: "#F9F9F9",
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
          style={{ marginBottom: 60 }}
        >
          <p
            className="font-body"
            style={{
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "rgba(5,5,5,0.35)",
              marginBottom: 12,
            }}
          >
            Patient outcomes
          </p>
          <h2
            className="font-heading"
            style={{
              fontSize: "clamp(2rem, 4.5vw, 3.25rem)",
              fontWeight: 900,
              letterSpacing: "-0.04em",
              color: "#050505",
              lineHeight: 1.05,
            }}
          >
            They did it.
            <br />
            <span style={{ color: "rgba(5,5,5,0.3)" }}>You can too.</span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 20,
          }}
        >
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              viewport={{ once: true }}
              style={{
                background: "#fff",
                borderRadius: 24,
                padding: 32,
                border: "1px solid rgba(5,5,5,0.06)",
                display: "flex",
                flexDirection: "column",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Stat badge */}
              <div style={{
                position: "absolute", top: 28, right: 28,
                background: "#050505", color: "#F9F9F9",
                borderRadius: 9999,
                padding: "5px 12px",
                fontSize: "0.8125rem",
                fontWeight: 700,
                fontFamily: "var(--font-heading)",
                letterSpacing: "-0.02em",
              }}>
                {t.stat}
              </div>

              <StarRow />

              <blockquote
                className="font-body"
                style={{
                  fontSize: "1rem",
                  fontWeight: 400,
                  color: "#050505",
                  lineHeight: 1.65,
                  letterSpacing: "-0.01em",
                  flex: 1,
                  marginBottom: 28,
                }}
              >
                "{t.quote}"
              </blockquote>

              {/* Attribution */}
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: "50%",
                  background: "#050505",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "0.875rem", fontWeight: 700, color: "#F9F9F9",
                  fontFamily: "var(--font-heading)", flexShrink: 0,
                }}>
                  {t.initial}
                </div>
                <div>
                  <div
                    className="font-heading"
                    style={{ fontSize: "0.875rem", fontWeight: 700, color: "#050505", letterSpacing: "-0.03em" }}
                  >
                    {t.name}
                  </div>
                  <div
                    className="font-body"
                    style={{ fontSize: "0.75rem", color: "rgba(5,5,5,0.35)" }}
                  >
                    Verified AEON Patient
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust line */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="font-body"
          style={{
            textAlign: "center",
            marginTop: 40,
            fontSize: "0.8125rem",
            color: "rgba(5,5,5,0.3)",
            letterSpacing: "-0.01em",
          }}
        >
          All results are individual and may vary. Testimonials collected from verified patients.
        </motion.p>
      </div>
    </section>
  );
}
