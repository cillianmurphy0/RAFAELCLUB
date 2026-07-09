"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import LuxuryNav from "@/components/LuxuryNav";
import AnnouncementBanner from "@/components/AnnouncementBanner";

const PRODUCTS = [
  {
    id: "pen",
    name: "The AEON Pen",
    desc: "Weekly GLP-1 injection for accelerated results.",
    img: "/aeon_veil.svg",
    price: 1.99,
    tag: "Signature Treatment",
  },
  {
    id: "pill",
    name: "The AEON Pill",
    desc: "Daily GLP-1 tablet designed for total convenience.",
    img: "/aeon_pill.svg",
    price: 1.99,
    tag: "Oral Treatment",
  },
];

export default function CartPage() {
  const [selectedId, setSelectedId] = useState(null);

  const selectedProduct = PRODUCTS.find((p) => p.id === selectedId);
  const cart = selectedProduct ? [{ ...selectedProduct, qty: 1 }] : [];
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const selectProduct = (id) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  const proceedToCheckout = () => {
    if (typeof window !== "undefined" && cart.length > 0) {
      localStorage.setItem("aeon-cart", JSON.stringify(cart));
    }
  };

  return (
    <>
      <AnnouncementBanner />
      <LuxuryNav />
      <main
        style={{
          background: "#F8F7F4",
          minHeight: "100vh",
          paddingTop: 140,
          paddingBottom: 80,
          paddingLeft: 16,
          paddingRight: 16,
        }}
      >
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <Link
            href="/"
            className="font-body"
            style={{
              fontSize: "0.8125rem",
              color: "rgba(28,53,94,0.4)",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              marginBottom: 32,
            }}
          >
            ← Back to Home
          </Link>

          <h1
            className="font-heading"
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontStyle: "italic",
              color: "#1C355E",
              letterSpacing: "-0.04em",
              marginBottom: 12,
            }}
          >
            Choose your treatment.
          </h1>
          <p
            className="font-body"
            style={{
              fontSize: "1rem",
              color: "rgba(28,53,94,0.5)",
              marginBottom: 12,
              maxWidth: 440,
            }}
          >
            Select your preferred AEON protocol. Beta pricing:{" "}
            <strong style={{ color: "#1C355E" }}>$1.99</strong> for your first month.
          </p>
          <p
            className="font-body"
            style={{
              fontSize: "0.8125rem",
              color: "rgba(28,53,94,0.35)",
              marginBottom: 48,
              fontStyle: "italic",
            }}
          >
            You may select one treatment per order.
          </p>

          {/* Product cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 24,
              marginBottom: 48,
            }}
          >
            {PRODUCTS.map((product) => {
              const isSelected = selectedId === product.id;
              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  style={{
                    background: product.id === "pen" ? "#EBEAE4" : "#8BA4D5",
                    borderRadius: "2.5rem",
                    padding: 32,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    position: "relative",
                    border: isSelected ? "3px solid #E2FF66" : "3px solid transparent",
                    transition: "border-color 0.3s",
                    cursor: "pointer",
                  }}
                  onClick={() => selectProduct(product.id)}
                >
                  {/* Tag */}
                  <div
                    className="font-body"
                    style={{
                      background: "rgba(255,255,255,0.5)",
                      backdropFilter: "blur(8px)",
                      padding: "4px 12px",
                      borderRadius: 9999,
                      fontSize: "0.625rem",
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "#1C355E",
                      marginBottom: 16,
                    }}
                  >
                    {product.tag}
                  </div>

                  {/* Image */}
                  <motion.img
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                    src={product.img}
                    alt={product.name}
                    style={{
                      height: 200,
                      width: "auto",
                      objectFit: "contain",
                      marginBottom: 20,
                      filter: "drop-shadow(0 12px 24px rgba(28,53,94,0.15))",
                    }}
                  />

                  <h3
                    className="font-heading"
                    style={{ fontSize: "1.5rem", fontStyle: "italic", color: "#1C355E", marginBottom: 6 }}
                  >
                    {product.name}
                  </h3>
                  <p
                    className="font-body"
                    style={{ fontSize: "0.875rem", color: "rgba(28,53,94,0.55)", marginBottom: 12 }}
                  >
                    {product.desc}
                  </p>
                  <p className="font-heading" style={{ fontSize: "1.75rem", color: "#1C355E", marginBottom: 20 }}>
                    ${product.price.toFixed(2)}
                    <span className="font-body" style={{ fontSize: "0.75rem", color: "rgba(28,53,94,0.4)", marginLeft: 6 }}>
                      /first month
                    </span>
                  </p>

                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      selectProduct(product.id);
                    }}
                    className="font-body"
                    style={{
                      width: "100%",
                      background: isSelected ? "transparent" : "#1C355E",
                      color: isSelected ? "#1C355E" : "#fff",
                      border: isSelected ? "2px solid #1C355E" : "none",
                      borderRadius: 9999,
                      padding: "14px 0",
                      fontWeight: 700,
                      fontSize: "0.75rem",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      cursor: "pointer",
                      fontFamily: "inherit",
                    }}
                  >
                    {isSelected ? "✓ SELECTED" : "SELECT"}
                  </motion.button>
                </motion.div>
              );
            })}
          </div>

          {/* Cart summary */}
          {cart.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                background: "#fff",
                borderRadius: "2rem",
                padding: "28px 32px",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 20,
              }}
            >
              <div>
                <p className="font-body" style={{ fontSize: "0.875rem", color: "rgba(28,53,94,0.5)", marginBottom: 4 }}>
                  {selectedProduct?.name}
                </p>
                <p className="font-heading" style={{ fontSize: "1.5rem", color: "#1C355E", fontStyle: "italic" }}>
                  Total: ${total.toFixed(2)}
                </p>
              </div>
              <Link href="/checkout" onClick={proceedToCheckout}>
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
                  Proceed to Checkout →
                </motion.button>
              </Link>
            </motion.div>
          )}
        </div>
      </main>
    </>
  );
}
