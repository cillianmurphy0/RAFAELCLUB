"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

function pad(n) { return String(n).padStart(2, "0"); }

export default function AnnouncementBanner() {
  const [timeLeft, setTimeLeft] = useState({ h: 47, m: 59, s: 59 });

  useEffect(() => {
    const KEY = "aeon-beta-end";
    let endTime = Number(sessionStorage.getItem(KEY));
    if (!endTime || endTime < Date.now()) {
      endTime = Date.now() + 48 * 60 * 60 * 1000;
      sessionStorage.setItem(KEY, String(endTime));
    }
    const tick = () => {
      const remaining = Math.max(0, endTime - Date.now());
      setTimeLeft({
        h: Math.floor(remaining / 3600000),
        m: Math.floor((remaining % 3600000) / 60000),
        s: Math.floor((remaining % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="banner-shimmer"
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 60,
        padding: "10px 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        overflow: "hidden",
      }}
    >
      {/* Pulse */}
      <motion.div
        animate={{ scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        style={{ width: 5, height: 5, borderRadius: "50%", background: "#E2FF66", flexShrink: 0 }}
      />

      <p
        className="font-body mobile-marquee"
        style={{
          fontSize: "0.75rem", fontWeight: 500,
          color: "rgba(255,255,255,0.75)", letterSpacing: "0.02em",
          textAlign: "center", lineHeight: 1.4,
        }}
      >
        <strong style={{ color: "#E2FF66" }}>BETA ALLOCATION OPEN.</strong>{" "}
        First 500 patients — AEON Protocol for <strong style={{ color: "#fff" }}>$1.99</strong>.
      </p>

      {/* Countdown */}
      <div
        className="font-body"
        style={{
          display: "flex", alignItems: "center", gap: 5, flexShrink: 0,
          background: "rgba(226,255,102,0.1)", borderRadius: 6,
          padding: "2px 10px", border: "1px solid rgba(226,255,102,0.2)",
          fontSize: "0.75rem", fontWeight: 700, color: "#E2FF66",
          letterSpacing: "0.02em", fontVariantNumeric: "tabular-nums",
        }}
      >
        {pad(timeLeft.h)}:{pad(timeLeft.m)}:{pad(timeLeft.s)}
      </div>
    </div>
  );
}
