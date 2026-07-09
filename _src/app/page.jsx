"use client";

import { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HeroToggle from "@/components/HeroToggle";
import MorphingScroll from "@/components/MorphingScroll";
import Checkout from "@/components/Checkout";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState("pen"); // "pen" | "pill"
  const checkoutRef = useRef(null);
  const bodyBgRef = useRef(null);

  const scrollToCheckout = () => {
    checkoutRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Background color transition: off-white → deep slate
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to("body", {
        backgroundColor: "#0F172A",
        color: "#F1F5F9",
        scrollTrigger: {
          trigger: "#morphing-scroll",
          start: "top 60%",
          end: "bottom 40%",
          scrub: 1,
        },
      });

      // Reverse: checkout section has its own dark bg, body snaps back lighter
      gsap.to("body", {
        backgroundColor: "#0F172A",
        scrollTrigger: {
          trigger: "#checkout",
          start: "top bottom",
          end: "top 60%",
          scrub: 1,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <main style={{ overflowX: "hidden" }}>
      <HeroToggle
        selectedProduct={selectedProduct}
        setSelectedProduct={setSelectedProduct}
        scrollToCheckout={scrollToCheckout}
      />
      <MorphingScroll scrollToCheckout={scrollToCheckout} />
      <div ref={checkoutRef} id="checkout">
        <Checkout selectedProduct={selectedProduct} />
      </div>
    </main>
  );
}
