"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function ThankYouPage() {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("aeon-order");
      if (saved) setOrder(JSON.parse(saved));
    } catch {}
  }, []);

  return (
    <main
      style={{
        background: "#1C355E",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 16px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: "25%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "60vw",
          height: "60vw",
          maxWidth: 600,
          maxHeight: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(226,255,102,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", zIndex: 1, textAlign: "center", maxWidth: 640 }}>
        {/* Large Logo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{ marginBottom: 32 }}
        >
          <img
            src="/logo.png"
            alt="AEON"
            style={{
              height: "clamp(80px, 14vw, 140px)",
              width: "auto",
              objectFit: "contain",
              filter: "brightness(0) invert(1)",
              mixBlendMode: "screen",
              opacity: 0.95,
              margin: "0 auto",
              display: "block",
            }}
          />
        </motion.div>

        {/* Checkmark */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.3 }}
          style={{
            width: 96,
            height: 96,
            borderRadius: "50%",
            background: "#E2FF66",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 32px",
          }}
        >
          <motion.svg width="44" height="44" viewBox="0 0 44 44" fill="none">
            <motion.path
              d="M10 22L18 30L34 14"
              stroke="#1C355E"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            />
          </motion.svg>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="font-heading"
          style={{
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontStyle: "italic",
            color: "#fff",
            letterSpacing: "-0.04em",
            lineHeight: 1.1,
            marginBottom: 16,
          }}
        >
          The first step is always the{" "}
          <span style={{ color: "#E2FF66" }}>hardest.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.5 }}
          className="font-heading"
          style={{
            fontSize: "1.375rem",
            fontStyle: "italic",
            color: "rgba(255,255,255,0.7)",
            letterSpacing: "-0.03em",
            lineHeight: 1.3,
            marginBottom: 32,
          }}
        >
          You just took it.
        </motion.p>

        {/* Important notice — verification required + no charge yet */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          style={{
            background: "rgba(226,255,102,0.08)",
            border: "1px solid rgba(226,255,102,0.2)",
            borderRadius: "1.5rem",
            padding: "24px 28px",
            textAlign: "left",
            marginBottom: 28,
          }}
        >
          <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 16 }}>
            <div style={{
              width: 28, height: 28, borderRadius: "50%", background: "#E2FF66",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2,
            }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#1C355E" strokeWidth="2" strokeLinecap="round">
                <path d="M7 4v3M7 10h.01" />
              </svg>
            </div>
            <div>
              <p className="font-body" style={{ fontSize: "0.9375rem", fontWeight: 700, color: "#E2FF66", marginBottom: 4 }}>
                Your card has NOT been charged.
              </p>
              <p className="font-body" style={{ fontSize: "0.8125rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.65 }}>
                Your application is now under review. You will need to complete a short medical verification
                with our licensed clinician team before your prescription can be approved and shipped.
              </p>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
            <div style={{
              width: 28, height: 28, borderRadius: "50%", background: "rgba(255,255,255,0.1)",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2,
            }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round">
                <path d="M5 7l2 2 4-4" />
                <circle cx="7" cy="7" r="6" />
              </svg>
            </div>
            <div>
              <p className="font-body" style={{ fontSize: "0.9375rem", fontWeight: 700, color: "#fff", marginBottom: 4 }}>
                Your card will only be charged once you are selected.
              </p>
              <p className="font-body" style={{ fontSize: "0.8125rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.65 }}>
                If approved, your medication will ship in discreet, temperature-controlled packaging
                straight to your door — free overnight delivery included.
              </p>
            </div>
          </div>
        </motion.div>

        {/* What happens next */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.65 }}
          style={{
            background: "rgba(255,255,255,0.04)",
            borderRadius: "1.25rem",
            padding: "20px 24px",
            textAlign: "left",
            marginBottom: 28,
          }}
        >
          <p className="font-body" style={{
            fontSize: "0.6875rem", fontWeight: 700, letterSpacing: "0.14em",
            textTransform: "uppercase", color: "rgba(255,255,255,0.25)", marginBottom: 14,
          }}>What happens next</p>
          {[
            "Our medical team will review your application within 24 hours.",
            "You'll receive a short verification questionnaire via email.",
            "Once approved, your treatment ships immediately — free overnight.",
          ].map((step, i) => (
            <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10 }}>
              <span className="font-body" style={{
                width: 22, height: 22, borderRadius: "50%", background: "rgba(226,255,102,0.15)",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                fontSize: "0.6875rem", fontWeight: 700, color: "#E2FF66",
              }}>{i + 1}</span>
              <p className="font-body" style={{ fontSize: "0.8125rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.5 }}>
                {step}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Order info card */}
        {order && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.75 }}
            style={{
              background: "rgba(255,255,255,0.06)",
              borderRadius: "1.5rem",
              border: "1px solid rgba(255,255,255,0.08)",
              padding: "24px 28px",
              textAlign: "left",
              marginBottom: 40,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <span className="font-body" style={{
                fontSize: "0.6875rem", fontWeight: 700, letterSpacing: "0.14em",
                textTransform: "uppercase", color: "rgba(255,255,255,0.3)",
              }}>Application Submitted</span>
              <span className="font-body" style={{
                fontSize: "0.875rem", fontWeight: 700, color: "#E2FF66", fontVariantNumeric: "tabular-nums",
              }}>{order.orderId}</span>
            </div>

            {order.items?.map((item) => (
              <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                <img src={item.img} alt={item.name} style={{
                  width: 40, height: 40, objectFit: "contain",
                  filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))",
                }} />
                <span className="font-body" style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.875rem", flex: 1 }}>
                  {item.name}
                </span>
                <span className="font-body" style={{ color: "#fff", fontSize: "0.875rem", fontWeight: 600 }}>
                  ${item.price.toFixed(2)}
                </span>
              </div>
            ))}

            <div style={{
              borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 12,
              display: "flex", justifyContent: "space-between",
            }}>
              <span className="font-body" style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.8125rem" }}>
                {order.customer?.firstName} {order.customer?.lastName} · {order.customer?.email}
              </span>
              <span className="font-heading" style={{ color: "rgba(255,255,255,0.3)", fontSize: "1rem", fontStyle: "italic", textDecoration: "line-through" }}>
                ${order.total?.toFixed(2)}
              </span>
            </div>
            <p className="font-body" style={{ fontSize: "0.6875rem", color: "rgba(255,255,255,0.2)", marginTop: 8 }}>
              No charge until verification is complete
            </p>
          </motion.div>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9 }}
        >
          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="font-body cta-glow"
              style={{
                background: "#E2FF66",
                color: "#1C355E",
                border: "none",
                borderRadius: 9999,
                padding: "16px 44px",
                fontWeight: 700,
                fontSize: "0.9375rem",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              Back to Home
            </motion.button>
          </Link>
        </motion.div>

        {/* Confetti */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 100, x: (i - 3) * 60, rotate: Math.random() * 360 }}
            animate={{
              opacity: [0, 0.6, 0], y: [100, -200],
              x: [(i - 3) * 60, (i - 3) * 80 + (Math.random() - 0.5) * 100],
              rotate: Math.random() * 720,
            }}
            transition={{ duration: 2.5, delay: 0.8 + i * 0.15, ease: "easeOut" }}
            style={{
              position: "absolute", bottom: "30%", left: "50%",
              width: 8, height: 8, borderRadius: i % 2 === 0 ? "50%" : 2,
              background: i % 3 === 0 ? "#E2FF66" : i % 3 === 1 ? "#8BA4D5" : "#EBEAE4",
              pointerEvents: "none",
            }}
          />
        ))}
      </div>
    </main>
  );
}
