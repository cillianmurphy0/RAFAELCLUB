"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ─── Silhouette figure mock ─── */
function Silhouette({ silRef }) {
  return (
    <div
      ref={silRef}
      style={{
        width: 160,
        height: 300,
        borderRadius: "50% 50% 42% 42% / 30% 30% 20% 20%",
        background:
          "linear-gradient(180deg, #D97706 0%, #B45309 40%, #92400E 100%)",
        position: "relative",
        transformOrigin: "bottom center",
        boxShadow: "0 20px 60px rgba(180,83,9,0.3)",
      }}
    >
      {/* Head */}
      <div
        style={{
          position: "absolute",
          top: -48,
          left: "50%",
          transform: "translateX(-50%)",
          width: 56,
          height: 56,
          borderRadius: "50%",
          background: "linear-gradient(160deg, #FBBF24, #D97706)",
          boxShadow: "0 4px 16px rgba(180,83,9,0.25)",
        }}
      />
    </div>
  );
}

/* ─── Text block with Framer fade-up ─── */
function TextBlock({ children, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px -20% 0px" });

  return (
    <div
      ref={ref}
      style={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        padding: "0 40px",
      }}
    >
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div
          style={{
            width: 40,
            height: 3,
            background: "#2563EB",
            borderRadius: 99,
            marginBottom: 20,
          }}
        />
        <p
          style={{
            fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1.2,
            color: "#F1F5F9",
            maxWidth: 380,
          }}
        >
          {children}
        </p>
        <div
          style={{
            marginTop: 16,
            fontSize: "0.875rem",
            color: "rgba(241,245,249,0.45)",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
          }}
        >
          Step {index + 1} of 3
        </div>
      </motion.div>
    </div>
  );
}

/* ─── Main MorphingScroll Component ─── */
export default function MorphingScroll({ scrollToCheckout }) {
  const sectionRef = useRef(null);
  const leftColRef = useRef(null);
  const silhouetteRef = useRef(null);
  const [showFloatingCTA, setShowFloatingCTA] = useState(false);

  const textBlocks = [
    "No more hiding under baggy clothes.",
    "Effortless weight loss, unlocked.",
    "Real results. Zero judgment.",
  ];

  useEffect(() => {
    if (!silhouetteRef.current || !sectionRef.current) return;

    const isMobile = window.innerWidth < 768;
    const ctx = gsap.context(() => {
      // ── Floating CTA visibility
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 80%",
        end: "bottom 20%",
        onEnter: () => setShowFloatingCTA(true),
        onLeave: () => setShowFloatingCTA(false),
        onEnterBack: () => setShowFloatingCTA(true),
        onLeaveBack: () => setShowFloatingCTA(false),
      });

      if (!isMobile) {
        // ── Desktop: Pin left column
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          pin: leftColRef.current,
          anticipatePin: 1,
          pinSpacing: false,
        });

        // ── Morph timeline (scrub across 3 blocks)
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.5,
          },
        });

        tl.to(silhouetteRef.current, {
          scaleX: 0.7,
          duration: 1,
          ease: "power2.inOut",
        })
          .to(
            silhouetteRef.current,
            {
              background:
                "linear-gradient(180deg, #BAE6FD 0%, #38BDF8 40%, #0EA5E9 100%)",
              boxShadow: "0 20px 60px rgba(14,165,233,0.35)",
              duration: 1,
              ease: "none",
            },
            "<"
          )
          .to(silhouetteRef.current, {
            scaleX: 0.55,
            scaleY: 1.06,
            duration: 1,
            ease: "power2.inOut",
          })
          .to(
            silhouetteRef.current,
            {
              background:
                "linear-gradient(180deg, #A7F3D0 0%, #34D399 40%, #10B981 100%)",
              boxShadow: "0 20px 60px rgba(16,185,129,0.35)",
              duration: 1,
              ease: "none",
            },
            "<"
          );
      } else {
        // ── Mobile: simple scrub opacity on silhouette
        gsap.to(silhouetteRef.current, {
          scaleX: 0.62,
          scaleY: 1.05,
          background: "linear-gradient(180deg, #A7F3D0 0%, #34D399 40%, #10B981 100%)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 20%",
            scrub: 2,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="morphing-scroll"
      ref={sectionRef}
      style={{
        position: "relative",
        background: "#0F172A",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          position: "relative",
        }}
        // Mobile: stack
        className="grid grid-cols-1 lg:grid-cols-2"
      >
        {/* ─── Left: Pinned Silhouette ─── */}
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
          {/* Label */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            style={{
              position: "absolute",
              top: 40,
              fontSize: "0.6875rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "rgba(241,245,249,0.3)",
            }}
          >
            Your transformation
          </motion.p>

          {/* Glow ring */}
          <div
            style={{
              position: "absolute",
              width: 280,
              height: 280,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(37,99,235,0.1) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />

          <Silhouette silRef={silhouetteRef} />

          {/* Progress dots */}
          <div
            style={{
              position: "absolute",
              bottom: 48,
              display: "flex",
              gap: 8,
            }}
          >
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "rgba(241,245,249,0.2)",
                }}
              />
            ))}
          </div>
        </div>

        {/* ─── Right: Scrolling text blocks ─── */}
        <div>
          {textBlocks.map((text, i) => (
            <TextBlock key={text} index={i}>
              {text}
            </TextBlock>
          ))}
        </div>
      </div>

      {/* ─── Floating Sticky CTA ─── */}
      {showFloatingCTA && (
        <div
          className="floating-cta-enter"
          style={{
            position: "fixed",
            bottom: 24,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 999,
          }}
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={scrollToCheckout}
            style={{
              padding: "14px 32px",
              borderRadius: 12,
              border: "none",
              background: "#2563EB",
              color: "#fff",
              fontSize: "0.9375rem",
              fontWeight: 700,
              cursor: "pointer",
              letterSpacing: "-0.01em",
              boxShadow:
                "0 8px 32px rgba(37,99,235,0.5), 0 2px 0 rgba(255,255,255,0.1) inset",
              backdropFilter: "blur(10px)",
              fontFamily: "inherit",
              whiteSpace: "nowrap",
            }}
          >
            ⚡ Get Your Supply Now
          </motion.button>
        </div>
      )}
    </section>
  );
}
