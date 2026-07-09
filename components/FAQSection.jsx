"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const FAQS = [
  {
    q: "What is AEON, and how does it work?",
    a: "AEON is a 100% online, doctor-supervised weight loss program that prescribes GLP-1 medication personalized to your body and goals. After a quick online assessment, a licensed doctor reviews your health history, creates a treatment plan, and prescribes medication — with ongoing care and support throughout.",
  },
  {
    q: "What exactly is the $1.99 offer?",
    a: "For the next 48 hours, we are offering the first month of the AEON protocol for just $1.99 to our beta launch group. After the first month, standard clinical pricing applies. Cancel anytime — no hidden fees.",
  },
  {
    q: "Do I need to see a doctor in person?",
    a: "No. Everything is 100% online. Our assessment gathers everything our licensed clinicians need to prescribe your treatment safely. No clinic visits, no waiting rooms.",
  },
  {
    q: "How fast will I see results?",
    a: "Most AEON patients report a significant reduction in appetite and 'food noise' within the first 48 hours, with visible weight loss beginning in the first 14 days. Many patients lose up to 20% of their body weight.",
  },
  {
    q: "Are these medications safe?",
    a: "Yes. We exclusively prescribe clinically proven, licensed GLP-1 therapies — the exact same active ingredients found in leading mainstream brands — strictly monitored by our medical team.",
  },
  {
    q: "Do I need insurance?",
    a: "No. AEON does not require insurance. Pricing is transparent, with no hidden fees, and includes doctor oversight, GLP-1 treatment, and ongoing support. FSA & HSA eligible.",
  },
];

function FAQItem({ item, isOpen, onToggle }) {
  return (
    <div style={{ borderBottom: "1px solid rgba(28,53,94,0.07)" }}>
      <button
        onClick={onToggle}
        style={{
          width: "100%",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          padding: "22px 0",
          background: "none", border: "none", cursor: "pointer",
          textAlign: "left", gap: 20, fontFamily: "inherit",
        }}
      >
        <span
          className="font-body"
          style={{
            fontSize: "1rem", fontWeight: 600,
            color: "#1C355E", lineHeight: 1.35,
            letterSpacing: "-0.01em",
          }}
        >
          {item.q}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.22 }}
          style={{
            width: 32, height: 32, flexShrink: 0,
            borderRadius: "50%",
            background: isOpen ? "#1C355E" : "rgba(28,53,94,0.06)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "1.125rem", lineHeight: 1,
            color: isOpen ? "#E2FF66" : "rgba(28,53,94,0.4)",
            transition: "background 0.2s, color 0.2s",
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
                color: "rgba(28,53,94,0.55)",
                lineHeight: 1.7,
                letterSpacing: "-0.01em",
                paddingBottom: 22,
                maxWidth: 580,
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

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <section
      id="faq"
      style={{
        paddingTop: 96,
        paddingBottom: 96,
        paddingLeft: 16,
        paddingRight: 16,
        maxWidth: 760,
        margin: "0 auto",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        viewport={{ once: true }}
        style={{ marginBottom: 48 }}
      >
        <p
          className="font-body"
          style={{
            fontSize: "0.75rem", fontWeight: 700,
            letterSpacing: "0.14em", textTransform: "uppercase",
            color: "rgba(28,53,94,0.35)", marginBottom: 12,
          }}
        >
          Frequently asked questions
        </p>
        <h2
          className="font-heading"
          style={{
            fontSize: "clamp(2rem, 4.5vw, 3rem)",
            fontStyle: "italic",
            color: "#1C355E",
            letterSpacing: "-0.04em",
            lineHeight: 1.08,
          }}
        >
          Before you commit.
        </h2>
      </motion.div>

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
    </section>
  );
}
