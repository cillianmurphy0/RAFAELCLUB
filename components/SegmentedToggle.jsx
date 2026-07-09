"use client";

import { motion } from "framer-motion";

const OPTIONS = [
  { value: "pen", label: "The AEON Pen" },
  { value: "pill", label: "The AEON Pill" },
];

/**
 * SegmentedToggle — clinical-glass pill toggle.
 * Uses Framer Motion layoutId="activePill" for the sliding active indicator.
 */
export default function SegmentedToggle({ selected, onChange }) {
  return (
    <div
      className="clinical-glass"
      role="tablist"
      aria-label="Select product"
      style={{
        display: "flex",
        position: "relative",
        borderRadius: 9999,
        padding: 6,
        width: 280,
      }}
    >
      {OPTIONS.map((opt) => (
        <button
          key={opt.value}
          role="tab"
          aria-selected={selected === opt.value}
          onClick={() => onChange(opt.value)}
          className="font-body"
          style={{
            flex: 1,
            padding: "9px 0",
            borderRadius: 9999,
            border: "none",
            background: "transparent",
            cursor: "pointer",
            fontSize: "0.8125rem",
            fontWeight: 500,
            letterSpacing: "-0.01em",
            color: selected === opt.value ? "#050505" : "rgba(5,5,5,0.45)",
            position: "relative",
            zIndex: 1,
            transition: "color 0.2s",
            fontFamily: "inherit",
          }}
        >
          {/* Active background pill — shared across both buttons via layoutId */}
          {selected === opt.value && (
            <motion.div
              layoutId="activePill"
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 9999,
                background: "#fff",
                zIndex: -1,
                boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
              }}
              transition={{ type: "spring", stiffness: 420, damping: 34 }}
            />
          )}
          {opt.label}
        </button>
      ))}
    </div>
  );
}
