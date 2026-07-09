"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const FAQS = [
  {
    q: "What exactly is the $1.99 offer?",
    a: "For the next 48 hours, we are offering the first month of the AEON protocol for just $1.99 to our beta launch group. After the first month, standard clinical pricing applies. Cancel anytime.",
  },
  {
    q: "Do I need to see a doctor in person?",
    a: "No. Our 3-minute online consultation gathers everything our licensed clinicians need to prescribe your treatment safely. The entire process, from assessment to approval, is conducted remotely.",
  },
  {
    q: "How long does it take to see results?",
    a: "Most AEON patients report a significant reduction in appetite and 'food noise' within the first 48 hours, with visible weight loss beginning in the first 14 days.",
  },
  {
    q: "Are these medications safe?",
    a: "Yes. We exclusively prescribe clinically proven, licensed GLP-1 therapies — the exact same active ingredients found in leading mainstream brands — strictly monitored by our medical team.",
  },
];

function FAQItem({ item, isOpen, onToggle }) {
  return (
    <div style={{ borderBottom: "1px solid rgba(5,5,5,0.06)" }}>
      <button
        onClick={onToggle}
        className="font-heading"
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "24px 0",
          background: "none",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
          gap: 24,
          fontFamily: "inherit",
        }}
      >
        <span
          style={{
            fontSize: "clamp(1rem, 2vw, 1.125rem)",
            fontWeight: 700,
            letterSpacing: "-0.04em",
            color: "#050505",
            lineHeight: 1.3,
          }}
        >
          {item.q}
        </span>

        {/* Plus / minus indicator */}
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.22 }}
          style={{
            width: 32, height: 32, flexShrink: 0,
            borderRadius: "50%",
            border: "1.5px solid rgba(5,5,5,0.12)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "1.25rem", lineHeight: 1,
            color: "rgba(5,5,5,0.5)",
          }}
        >
          +
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ overflow: "hidden" }}
          >
            <p
              className="font-body"
              style={{
                fontSize: "0.9375rem",
                color: "rgba(5,5,5,0.55)",
                lineHeight: 1.7,
                letterSpacing: "-0.01em",
                paddingBottom: 24,
                maxWidth: 600,
              }}
            >
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ({ onCTAClick }) {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <section
      id="faq"
      style={{
        background: "#F9F9F9",
        padding: "100px 24px",
      }}
    >
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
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
            Common questions
          </p>
          <h2
            className="font-heading"
            style={{
              fontSize: "clamp(2rem, 4.5vw, 3rem)",
              fontWeight: 900, letterSpacing: "-0.04em",
              color: "#050505", lineHeight: 1.05,
            }}
          >
            Before you commit.
          </h2>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          viewport={{ once: true }}
        >
          {FAQS.map((item, i) => (
            <FAQItem
              key={item.q}
              item={item}
              isOpen={openIdx === i}
              onToggle={() => setOpenIdx(openIdx === i ? null : i)}
            />
          ))}
        </motion.div>

        {/* Inline CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          style={{ marginTop: 56, textAlign: "center" }}
        >
          <p
            className="font-body"
            style={{
              fontSize: "0.9375rem",
              color: "rgba(5,5,5,0.4)",
              marginBottom: 20,
            }}
          >
            Still unsure? Your clinician answers any questions during your review.
          </p>
          <button
            onClick={onCTAClick}
            className="font-body"
            style={{
              background: "#050505", color: "#F9F9F9",
              border: "none", borderRadius: 9999,
              padding: "14px 36px",
              fontSize: "0.9375rem", fontWeight: 500,
              cursor: "pointer", letterSpacing: "-0.01em",
              fontFamily: "inherit",
            }}
          >
            Start Your 3-Minute Audit →
          </button>
        </motion.div>
      </div>
    </section>
  );
}
