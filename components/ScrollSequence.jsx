"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ─── Three text articles ─── */
const ARTICLES = [
  {
    headline: "No more hiding.",
    body: "Stop fighting your own willpower. The baggy clothes, the constant hunger pangs, and the failed diets end right here.",
  },
  {
    headline: "Effortless logic.",
    body: "AEON perfectly replicates your body's natural satiety hormones. You eat less, feel full faster, and watch the weight drop without the mental fatigue of starvation.",
  },
  {
    headline: "Zero judgment.",
    body: "No awkward waiting rooms. No pharmacy queues. Just pure, clinical-grade results delivered discreetly to your door.",
  },
];

/* ─── Morph states for each article trigger ─── */
const MORPH_STATES = [
  {
    // State 0: Before entering — wide, warm
    scaleX: 1.25,
    scaleY: 1.0,
    borderRadius: "62% 38% 58% 42% / 38% 38% 62% 62%",
  },
  {
    // State 1: Article 1 — amber → medium width
    scaleX: 0.88,
    scaleY: 1.04,
    borderRadius: "50% 50% 50% 50% / 34% 34% 66% 66%",
  },
  {
    // State 2: Article 2 — lean, transitioning
    scaleX: 0.72,
    scaleY: 1.06,
    borderRadius: "44% 56% 44% 56% / 30% 30% 70% 70%",
  },
  {
    // State 3: Article 3 — minimal, athletic
    scaleX: 0.6,
    scaleY: 1.09,
    borderRadius: "42% 58% 42% 58% / 28% 28% 72% 72%",
  },
];

/* ─── Individual text article ─── */
function Article({ data, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-15% 0px -15% 0px", once: false });

  return (
    <article
      ref={ref}
      className="morph-article"
      data-index={index}
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 48px",
        maxWidth: 520,
      }}
    >
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div
          style={{
            width: 32, height: 2,
            background: "#fff",
            borderRadius: 99, marginBottom: 24,
          }}
        />
        <h2
          className="font-heading"
          style={{
            fontSize: "clamp(2.5rem, 5.5vw, 4rem)",
            fontWeight: 900,
            letterSpacing: "-0.04em",
            color: "#fff",
            lineHeight: 1.0,
            marginBottom: 20,
            textTransform: "none",
          }}
        >
          {data.headline}
        </h2>
        <p
          className="font-body"
          style={{
            fontSize: "1.0625rem",
            fontWeight: 400,
            color: "rgba(241,245,249,0.55)",
            lineHeight: 1.68,
            maxWidth: 360,
            letterSpacing: "-0.01em",
          }}
        >
          {data.body}
        </p>
        <div
          style={{
            marginTop: 32,
            fontSize: "0.75rem",
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "rgba(241,245,249,0.25)",
            fontFamily: "var(--font-body)",
          }}
        >
          Step {index + 1} of 3
        </div>
      </motion.div>
    </article>
  );
}

/* ─── Main ScrollSequence ─── */
export default function ScrollSequence({ onCTAClick }) {
  const sectionRef = useRef(null);
  const leftColRef = useRef(null);
  const morphContainerRef = useRef(null);
  const overlay1Ref = useRef(null);
  const overlay2Ref = useRef(null);
  const overlay3Ref = useRef(null);
  const [showFloating, setShowFloating] = useState(false);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    const ctx = gsap.context(() => {
      // Set initial morph state
      gsap.set(morphContainerRef.current, MORPH_STATES[0]);

      // Floating CTA visibility
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 80%",
        end: "bottom 20%",
        onEnter: () => setShowFloating(true),
        onLeave: () => setShowFloating(false),
        onEnterBack: () => setShowFloating(true),
        onLeaveBack: () => setShowFloating(false),
      });

      if (!isMobile) {
        // Pin left column
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          pin: leftColRef.current,
          anticipatePin: 1,
          pinSpacing: false,
        });
      }

      // Per-article morph triggers
      const articles = gsap.utils.toArray(".morph-article");
      const overlays = [overlay1Ref.current, overlay2Ref.current, overlay3Ref.current];

      articles.forEach((article, i) => {
        ScrollTrigger.create({
          trigger: article,
          start: "top 55%",
          onEnter: () => {
            gsap.to(morphContainerRef.current, {
              ...MORPH_STATES[i + 1],
              duration: 1.1,
              ease: "power2.inOut",
            });
            // Fade overlays
            overlays.forEach((el, j) => {
              gsap.to(el, { opacity: j === i ? 1 : 0, duration: 0.9, ease: "power1.inOut" });
            });
          },
          onEnterBack: () => {
            const prevIdx = Math.max(0, i - 1);
            gsap.to(morphContainerRef.current, {
              ...MORPH_STATES[i],
              duration: 1.1,
              ease: "power2.inOut",
            });
            overlays.forEach((el, j) => {
              gsap.to(el, { opacity: j === prevIdx ? 1 : 0, duration: 0.9 });
            });
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="morphing-scroll"
      ref={sectionRef}
      style={{
        position: "relative",
        width: "100%",
        height: "300vh",
        background: "#0F172A",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          position: "relative",
          height: "100%",
        }}
        className="grid grid-cols-1 md:grid-cols-2"
      >
        {/* ── Left: Pinned morph column ── */}
        <div
          ref={leftColRef}
          style={{
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          {/* Progress label */}
          <p
            className="font-body"
            style={{
              position: "absolute", top: 40,
              fontSize: "0.6875rem", letterSpacing: "0.14em",
              textTransform: "uppercase", color: "rgba(241,245,249,0.2)",
            }}
          >
            Your transformation
          </p>

          {/* Glow halo */}
          <div style={{
            position: "absolute", width: 320, height: 320,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 65%)",
            pointerEvents: "none",
          }} />

          {/* Morph container */}
          <div
            ref={morphContainerRef}
            id="morph-container"
            style={{
              width: 180,
              height: 340,
              position: "relative",
              transformOrigin: "bottom center",
              overflow: "hidden",
            }}
          >
            {/* Overlay 1 — amber/warm (initial, pre-scroll) */}
            <div
              ref={overlay1Ref}
              className="morph-state-overlay"
              style={{
                background: "linear-gradient(180deg, #D97706 0%, #B45309 45%, #92400E 100%)",
                opacity: 1,
                boxShadow: "0 20px 60px rgba(180,83,9,0.35)",
              }}
            />
            {/* Overlay 2 — slate/neutral (article 2) */}
            <div
              ref={overlay2Ref}
              className="morph-state-overlay"
              style={{
                background: "linear-gradient(180deg, #475569 0%, #334155 45%, #1e293b 100%)",
                opacity: 0,
              }}
            />
            {/* Overlay 3 — crisp white/cool (article 3) */}
            <div
              ref={overlay3Ref}
              className="morph-state-overlay"
              style={{
                background: "linear-gradient(180deg, #f8fafc 0%, #e2e8f0 45%, #cbd5e1 100%)",
                opacity: 0,
              }}
            />

            {/* Head */}
            <div style={{
              position: "absolute", top: -44, left: "50%",
              transform: "translateX(-50%)",
              width: 52, height: 52, borderRadius: "50%",
              background: "rgba(255,255,255,0.15)",
              backdropFilter: "blur(4px)",
            }} />

            {/* Glare streak */}
            <div style={{
              position: "absolute", top: "8%", left: "16%",
              width: 3, height: "50%", borderRadius: 99,
              background: "linear-gradient(180deg, rgba(255,255,255,0.4) 0%, transparent 100%)",
            }} />
          </div>

          {/* Dots */}
          <div style={{ position: "absolute", bottom: 44, display: "flex", gap: 8 }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{
                width: 5, height: 5, borderRadius: "50%",
                background: "rgba(241,245,249,0.15)",
              }} />
            ))}
          </div>
        </div>

        {/* ── Right: Scrolling articles ── */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          {ARTICLES.map((article, i) => (
            <Article key={article.headline} data={article} index={i} />
          ))}
        </div>
      </div>

      {/* ── Floating sticky CTA ── */}
      {showFloating && (
        <div
          style={{
            position: "fixed",
            bottom: 24,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 999,
            animation: "slide-up-cta 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
          }}
        >
          <button
            onClick={onCTAClick}
            className="font-body"
            style={{
              padding: "13px 32px",
              borderRadius: 9999,
              border: "none",
              background: "#2563EB",
              color: "#fff",
              fontSize: "0.9375rem",
              fontWeight: 500,
              cursor: "pointer",
              letterSpacing: "-0.01em",
              boxShadow: "0 8px 32px rgba(37,99,235,0.5)",
              fontFamily: "inherit",
              whiteSpace: "nowrap",
            }}
          >
            Claim Your $1.99 Allocation →
          </button>
        </div>
      )}

      <style>{`
        @keyframes slide-up-cta {
          from { opacity: 0; transform: translateX(-50%) translateY(20px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>
    </section>
  );
}
