"use client";

import { motion } from "framer-motion";

const STEPS = [
  {
    num: "01",
    title: "The 3-Minute Audit",
    body: "Tell us about your metabolic history through a rapid online assessment. No appointments needed.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
        <rect x="9" y="3" width="6" height="4" rx="1" />
        <path d="M9 12h6M9 16h4" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Clinical Review",
    body: "One of our board-certified clinicians will review your profile and approve your personalized AEON protocol.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Overnight Dispatch",
    body: "Once approved, your medication ships immediately in tracked, temperature-controlled, unbranded packaging.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14" />
        <path d="M12 5l7 7-7 7" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section
      style={{
        background: "#050505",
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
          style={{ marginBottom: 72 }}
        >
          <p
            className="font-body"
            style={{
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.25)",
              marginBottom: 12,
            }}
          >
            The AEON Pipeline
          </p>
          <h2
            className="font-heading"
            style={{
              fontSize: "clamp(2rem, 4.5vw, 3.25rem)",
              fontWeight: 900,
              letterSpacing: "-0.04em",
              color: "#fff",
              lineHeight: 1.05,
              maxWidth: 600,
            }}
          >
            Fast, discreet,
            <br />
            <span style={{ color: "rgba(255,255,255,0.3)" }}>and doctor-approved.</span>
          </h2>
        </motion.div>

        {/* Steps */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 2,
          }}
        >
          {STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              viewport={{ once: true }}
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.05)",
                borderRadius: 20,
                padding: "36px 32px",
                display: "flex",
                flexDirection: "column",
                gap: 0,
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Step number (background) */}
              <span
                className="font-heading"
                style={{
                  position: "absolute",
                  top: -10,
                  right: 20,
                  fontSize: "5rem",
                  fontWeight: 900,
                  letterSpacing: "-0.05em",
                  color: "rgba(255,255,255,0.04)",
                  lineHeight: 1,
                  userSelect: "none",
                  pointerEvents: "none",
                }}
              >
                {step.num}
              </span>

              {/* Icon */}
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "rgba(255,255,255,0.7)",
                  marginBottom: 24,
                }}
              >
                {step.icon}
              </div>

              <h3
                className="font-heading"
                style={{
                  fontSize: "1.25rem",
                  fontWeight: 700,
                  letterSpacing: "-0.04em",
                  color: "#fff",
                  marginBottom: 12,
                }}
              >
                {step.title}
              </h3>
              <p
                className="font-body"
                style={{
                  fontSize: "0.9375rem",
                  color: "rgba(255,255,255,0.4)",
                  lineHeight: 1.65,
                  letterSpacing: "-0.01em",
                }}
              >
                {step.body}
              </p>

              {/* Arrow connector (not on last) */}
              {i < STEPS.length - 1 && (
                <div style={{
                  position: "absolute",
                  right: -1,
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "rgba(255,255,255,0.1)",
                  fontSize: "1rem",
                  zIndex: 2,
                }}>
                  ›
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
