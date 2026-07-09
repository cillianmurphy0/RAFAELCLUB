"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const STEPS = [
  {
    num: "1",
    bg: "#EBEAE4",
    title: "Free online assessment.",
    body: "Answer a few quick questions about your health and goals. No appointments. Same-day eligibility.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(28,53,94,0.35)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
        <rect x="9" y="3" width="6" height="4" rx="1" />
        <path d="M9 12h6M9 16h4" />
      </svg>
    ),
  },
  {
    num: "2",
    bg: "#8BA4D5",
    title: "Choose your treatment.",
    body: "Pick The AEON Pen or The AEON Pill. A licensed doctor reviews and confirms your prescription the same day.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(28,53,94,0.35)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
  {
    num: "3",
    bg: "#EBEAE4",
    title: "Free overnight delivery.",
    body: "Your medication ships immediately in tracked, temperature-controlled, discreet packaging. Straight to your door.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(28,53,94,0.35)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    ),
  },
];

export default function ThreeStepConcierge() {
  return (
    <section
      style={{
        paddingTop: 96,
        paddingBottom: 96,
        paddingLeft: 16,
        paddingRight: 16,
        maxWidth: 1040,
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        viewport={{ once: true }}
        style={{ marginBottom: 48 }}
      >
        <h2
          className="font-heading"
          style={{
            fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
            fontStyle: "italic",
            color: "#1C355E",
            letterSpacing: "-0.04em",
            lineHeight: 1.1,
            maxWidth: 640,
            margin: "0 auto 16px",
          }}
        >
          Getting started with AEON.
        </h2>
        <p
          className="font-body"
          style={{
            fontSize: "1.0625rem",
            color: "rgba(28,53,94,0.55)",
            letterSpacing: "-0.01em",
          }}
        >
          Three simple steps. Fast, discreet, doctor-approved.
        </p>
      </motion.div>

      {/* Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 24,
        }}
      >
        {STEPS.map((step, i) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: i * 0.1 }}
            viewport={{ once: true }}
            style={{
              background: step.bg,
              borderRadius: "2.5rem",
              height: 400,
              padding: 32,
              textAlign: "left",
              position: "relative",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
            }}
          >
            {/* Big ghost number */}
            <span
              className="font-body"
              aria-hidden="true"
              style={{
                position: "absolute",
                bottom: -24, right: 16,
                fontSize: "9rem", fontWeight: 800,
                lineHeight: 1,
                color: "rgba(255,255,255,0.5)",
                userSelect: "none", pointerEvents: "none",
                letterSpacing: "-0.06em",
              }}
            >
              {step.num}
            </span>

            {/* Icon */}
            <div style={{
              width: 52, height: 52, borderRadius: 16,
              background: "rgba(255,255,255,0.45)",
              display: "flex", alignItems: "center", justifyContent: "center",
              marginBottom: 24,
            }}>
              {step.icon}
            </div>

            <span
              className="font-body"
              style={{
                fontSize: "0.6875rem", fontWeight: 700,
                letterSpacing: "0.14em", textTransform: "uppercase",
                color: "rgba(28,53,94,0.4)", marginBottom: 10,
              }}
            >
              Step {step.num}
            </span>

            <h3
              className="font-heading"
              style={{
                fontSize: "1.5rem", fontStyle: "italic",
                color: "#1C355E", letterSpacing: "-0.04em",
                lineHeight: 1.15, marginBottom: 14,
              }}
            >
              {step.title}
            </h3>

            <p
              className="font-body"
              style={{
                fontSize: "0.9375rem",
                color: "rgba(28,53,94,0.6)",
                lineHeight: 1.65,
                letterSpacing: "-0.01em",
                maxWidth: 280,
              }}
            >
              {step.body}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        viewport={{ once: true }}
        style={{ marginTop: 52 }}
      >
        <Link href="/cart">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="font-body cta-glow"
            style={{
              background: "#E2FF66", color: "#1C355E",
              border: "none", borderRadius: 9999,
              padding: "16px 52px",
              fontWeight: 700, fontSize: "0.9375rem",
              letterSpacing: "0.06em", textTransform: "uppercase",
              cursor: "pointer", fontFamily: "inherit",
              transition: "box-shadow 0.25s",
            }}
          >
            Get Started — $1.99 →
          </motion.button>
        </Link>
      </motion.div>
    </section>
  );
}
