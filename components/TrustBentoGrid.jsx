"use client";

import { motion } from "framer-motion";
import Link from "next/link";

/* ─── Checkmark icon ─── */
function Check() {
  return (
    <div className="check-icon" aria-hidden="true">
      <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
        <path d="M1 4L4 7.5L10 1" stroke="#E2FF66" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

const CHECK_ITEMS = [
  "Doctor-led GLP-1 treatment",
  "Free and discreet shipping",
  "100% online, no clinic visits",
];

export default function TrustBentoGrid() {
  return (
    <section
      style={{
        paddingTop: 96,
        paddingBottom: 96,
        paddingLeft: 16,
        paddingRight: 16,
        maxWidth: 1280,
        margin: "0 auto",
      }}
    >
      {/* ── Section header: split row ── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 24,
          marginBottom: 64,
        }}
        className="md:flex-row"
      >
        <h2
          className="font-heading"
          style={{
            fontSize: "clamp(2rem, 4.5vw, 3.25rem)",
            fontStyle: "italic",
            color: "#1C355E",
            letterSpacing: "-0.04em",
            lineHeight: 1.1,
            flex: 1,
          }}
        >
          Doctor-prescribed treatment,{" "}
          <span style={{ fontStyle: "normal" }}>made for you.</span>
        </h2>
        <p
          className="font-body"
          style={{
            fontSize: "1.0625rem",
            color: "rgba(28,53,94,0.7)",
            lineHeight: 1.65,
            flex: 1,
            maxWidth: 480,
            alignSelf: "flex-end",
            paddingLeft: 0,
          }}
        >
          Stop fighting your own willpower. AEON replicates your body's natural satiety hormones for{" "}
          <strong style={{ color: "#1C355E" }}>$1.99</strong>.
        </p>
      </motion.div>

      {/* ── Bento grid ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 24,
        }}
      >
        {/* Card 1: Checklist */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0 }}
          viewport={{ once: true }}
          style={{
            background: "#fff",
            borderRadius: "2.5rem",
            padding: 40,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 24,
          }}
        >
          {CHECK_ITEMS.map((item) => (
            <div key={item} style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <Check />
              <span
                className="font-body"
                style={{ fontSize: "1rem", fontWeight: 600, color: "#1C355E", letterSpacing: "-0.01em" }}
              >
                {item}
              </span>
            </div>
          ))}

          <Link href="/cart">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="font-body cta-glow"
              style={{
                marginTop: 8,
                background: "#1C355E",
                color: "#fff",
                border: "none",
                borderRadius: 9999,
                padding: "14px 24px",
                fontWeight: 700,
                fontSize: "0.8125rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                cursor: "pointer",
                fontFamily: "inherit",
                transition: "box-shadow 0.25s, transform 0.2s",
                width: "100%",
              }}
            >
              GET STARTED →
            </motion.button>
          </Link>
        </motion.div>

        {/* Card 2: FSA/HSA + floating pill image */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          viewport={{ once: true }}
          style={{
            background: "#8BA4D5",
            borderRadius: "2.5rem",
            padding: 40,
            position: "relative",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            minHeight: 280,
          }}
        >
          <div>
            <span
              className="font-body"
              style={{
                fontSize: "0.6875rem", fontWeight: 700,
                letterSpacing: "0.14em", textTransform: "uppercase",
                color: "rgba(28,53,94,0.6)",
              }}
            >
              Eligible with
            </span>
            <h3
              className="font-heading"
              style={{
                fontSize: "2rem",
                fontStyle: "italic",
                color: "#1C355E",
                letterSpacing: "-0.04em",
                lineHeight: 1.1,
                marginTop: 8,
              }}
            >
              FSA &amp; HSA
            </h3>
            <p
              className="font-body"
              style={{
                marginTop: 12,
                fontSize: "0.9375rem",
                color: "rgba(28,53,94,0.65)",
                lineHeight: 1.6,
                maxWidth: 220,
              }}
            >
              Use pre-tax dollars to fund your AEON protocol.
            </p>
          </div>

          {/* Floating pill image */}
          <motion.img
            src="/aeon_pill.svg"
            alt="AEON Pill bottle"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            style={{
              position: "absolute",
              bottom: -20,
              right: -10,
              height: 200,
              width: "auto",
              objectFit: "contain",
              filter: "drop-shadow(0 8px 20px rgba(28,53,94,0.2))",
            }}
          />
        </motion.div>

        {/* Card 3: Results stat */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          viewport={{ once: true }}
          style={{
            background: "#EBEAE4",
            borderRadius: "2.5rem",
            padding: 40,
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: 16,
            minHeight: 280,
          }}
        >
          <span
            className="font-body"
            style={{
              fontSize: "0.6875rem", fontWeight: 700,
              letterSpacing: "0.14em", textTransform: "uppercase",
              color: "rgba(28,53,94,0.4)",
            }}
          >
            Clinical outcome
          </span>
          <h3
            className="font-heading"
            style={{
              fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
              fontStyle: "italic",
              color: "#1C355E",
              letterSpacing: "-0.04em",
              lineHeight: 1.1,
            }}
          >
            Lose up to
            <br />
            <span style={{ fontStyle: "normal", fontWeight: 400 }}>22% body weight.</span>
          </h3>
          <p
            className="font-body"
            style={{
              fontSize: "0.875rem",
              color: "rgba(28,53,94,0.5)",
              maxWidth: 220,
              lineHeight: 1.6,
            }}
          >
            Based on clinical trials of GLP-1 receptor agonists in adults with overweight.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
