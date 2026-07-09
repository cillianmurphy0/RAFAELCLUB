"use client";

import { motion } from "framer-motion";

const REVIEWS = [
  {
    name: "Lynda",
    initial: "L",
    stat: "−28 lbs",
    quote: "I feel like a completely different person. I don't need somebody to tell me I'm pretty anymore. I just know I am.",
    color: "#EBEAE4",
  },
  {
    name: "Graham",
    initial: "G",
    stat: "−34 lbs",
    quote: "It changed my life. My confidence is back. I'm finally wearing clothes that I actually feel good in, rather than clothes built to cover me up.",
    color: "#8BA4D5",
  },
  {
    name: "Jessica",
    initial: "J",
    stat: "−31 lbs",
    quote: "I was too embarrassed to even walk out the door. Now, I'm over 30 lbs down, feeling healthier, and exercising without losing my breath.",
    color: "#EBEAE4",
  },
  {
    name: "Chelsea",
    initial: "C",
    stat: "−28 lbs",
    quote: "After struggling with weight loss, I discovered AEON and it changed everything. I highly recommend it to anyone ready for real change.",
    color: "#8BA4D5",
  },
];

function Stars() {
  return (
    <div style={{ display: "flex", gap: 3, marginBottom: 20 }}>
      {[...Array(5)].map((_, i) => (
        <svg key={i} width="15" height="15" viewBox="0 0 15 15" fill="#1C355E" aria-hidden="true">
          <path d="M7.5 1l1.6 3.3 3.7.5-2.7 2.6.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.7-2.6 3.7-.5L7.5 1z" />
        </svg>
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  return (
    <section
      id="reviews"
      style={{
        paddingTop: 96,
        paddingBottom: 96,
        paddingLeft: 16,
        paddingRight: 16,
        maxWidth: 1280,
        margin: "0 auto",
      }}
    >
      {/* ── Header ── */}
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
            fontSize: "0.75rem", fontWeight: 700,
            letterSpacing: "0.14em", textTransform: "uppercase",
            color: "rgba(28,53,94,0.35)", marginBottom: 12,
          }}
        >
          Real people, real results
        </p>
        <h2
          className="font-heading"
          style={{
            fontSize: "clamp(2rem, 4.5vw, 3.25rem)",
            fontStyle: "italic",
            color: "#1C355E",
            letterSpacing: "-0.04em",
            lineHeight: 1.08,
          }}
        >
          They did it.{" "}
          <span style={{ fontStyle: "normal", color: "rgba(28,53,94,0.3)" }}>You can too.</span>
        </h2>
      </motion.div>

      {/* ── Cards ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 20,
        }}
      >
        {REVIEWS.map((r, i) => (
          <motion.div
            key={r.name}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: i * 0.08 }}
            viewport={{ once: true }}
            style={{
              background: r.color,
              borderRadius: "2.5rem",
              padding: "36px 32px",
              display: "flex",
              flexDirection: "column",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Stat badge */}
            <div
              className="font-body"
              style={{
                position: "absolute", top: 28, right: 28,
                background: "#1C355E", color: "#E2FF66",
                borderRadius: 9999,
                padding: "5px 14px",
                fontSize: "0.8125rem",
                fontWeight: 700,
                letterSpacing: "-0.01em",
              }}
            >
              {r.stat}
            </div>

            <Stars />

            <blockquote
              className="font-body"
              style={{
                fontSize: "1rem",
                fontWeight: 400,
                color: "#1C355E",
                lineHeight: 1.65,
                letterSpacing: "-0.01em",
                flex: 1,
                marginBottom: 28,
              }}
            >
              &ldquo;{r.quote}&rdquo;
            </blockquote>

            {/* Attribution */}
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                className="font-heading"
                style={{
                  width: 38, height: 38, borderRadius: "50%",
                  background: "#1C355E",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "0.9375rem", fontStyle: "italic", color: "#E2FF66",
                  flexShrink: 0,
                }}
              >
                {r.initial}
              </div>
              <div>
                <div
                  className="font-body"
                  style={{ fontSize: "0.875rem", fontWeight: 700, color: "#1C355E" }}
                >
                  {r.name}
                </div>
                <div
                  className="font-body"
                  style={{ fontSize: "0.75rem", color: "rgba(28,53,94,0.4)" }}
                >
                  Verified AEON Patient
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Disclaimer */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        viewport={{ once: true }}
        className="font-body"
        style={{
          textAlign: "center",
          marginTop: 36,
          fontSize: "0.75rem",
          color: "rgba(28,53,94,0.25)",
          maxWidth: 560,
          margin: "36px auto 0",
          lineHeight: 1.55,
        }}
      >
        Results may vary. Testimonials collected from verified patients. Compounded drug products are not approved by the FDA.
      </motion.p>
    </section>
  );
}
