"use client";

import { motion } from "framer-motion";

export default function FinalCTA({ onCTAClick }) {
  return (
    <section
      style={{
        background: "#050505",
        padding: "120px 24px 100px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Radial glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 600,
          height: 400,
          background: "radial-gradient(ellipse, rgba(37,99,235,0.12) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 640, margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Countdown badge */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "rgba(37,99,235,0.12)",
            border: "1px solid rgba(37,99,235,0.2)",
            borderRadius: 9999,
            padding: "6px 16px",
            marginBottom: 32,
          }}
        >
          <motion.div
            animate={{ scale: [1, 1.4, 1], opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            style={{ width: 5, height: 5, borderRadius: "50%", background: "#2563EB", flexShrink: 0 }}
          />
          <span
            className="font-body"
            style={{ fontSize: "0.75rem", fontWeight: 600, color: "rgba(255,255,255,0.6)", letterSpacing: "0.06em", textTransform: "uppercase" }}
          >
            Beta window closing
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          viewport={{ once: true }}
          className="font-heading"
          style={{
            fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
            fontWeight: 900,
            letterSpacing: "-0.04em",
            color: "#fff",
            lineHeight: 1.0,
            marginBottom: 20,
          }}
        >
          The $1.99 window
          <br />
          <span style={{ color: "rgba(255,255,255,0.3)" }}>is closing.</span>
        </motion.h2>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="font-body"
          style={{
            fontSize: "1.0625rem",
            fontWeight: 400,
            color: "rgba(255,255,255,0.4)",
            lineHeight: 1.65,
            letterSpacing: "-0.01em",
            maxWidth: 480,
            margin: "0 auto 44px",
          }}
        >
          Don't let another month pass feeling exactly the way you do right now.
          Secure your allocation before the beta fills up.
        </motion.p>

        {/* CTA button */}
        <motion.button
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.03, boxShadow: "0 0 70px -10px rgba(37,99,235,0.75)" }}
          whileTap={{ scale: 0.97 }}
          onClick={onCTAClick}
          className="font-body"
          style={{
            display: "inline-block",
            padding: "18px 52px",
            borderRadius: 9999,
            border: "none",
            background: "#2563EB",
            color: "#fff",
            fontSize: "1.0625rem",
            fontWeight: 500,
            letterSpacing: "-0.01em",
            cursor: "pointer",
            fontFamily: "inherit",
            boxShadow: "0 0 40px -10px rgba(37,99,235,0.5)",
            transition: "box-shadow 0.3s",
          }}
        >
          Start Your 3-Minute Audit →
        </motion.button>

        {/* Micro-trust signals */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true }}
          style={{
            marginTop: 28,
            display: "flex",
            justifyContent: "center",
            gap: 24,
            flexWrap: "wrap",
          }}
        >
          {["🔒 Cancel anytime", "✓ 48h review", "📦 Overnight delivery"].map((item) => (
            <span
              key={item}
              className="font-body"
              style={{ fontSize: "0.8125rem", color: "rgba(255,255,255,0.2)", letterSpacing: "-0.01em" }}
            >
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
