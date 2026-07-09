"use client";

import { useState, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ─── Confetti burst ─── */
const CONFETTI_COLORS = ["#2563EB", "#10B981", "#F59E0B", "#EC4899", "#8B5CF6"];

function ConfettiBurst() {
  const pieces = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    left: `${10 + Math.random() * 80}%`,
    delay: `${Math.random() * 0.6}s`,
    rotate: `${Math.random() * 360}deg`,
    size: 6 + Math.random() * 6,
  }));

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
        zIndex: 0,
      }}
    >
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left: p.left,
            top: "30%",
            width: p.size,
            height: p.size,
            background: p.color,
            transform: `rotate(${p.rotate})`,
            animationDelay: p.delay,
          }}
        />
      ))}
    </div>
  );
}

/* ─── Success state ─── */
function SuccessState({ product }) {
  const orderId = `ORD-${Math.floor(1000000 + Math.random() * 9000000)}`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.55, ease: [0.34, 1.56, 0.64, 1] }}
      style={{
        gridColumn: "1 / -1",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "80px 24px",
        position: "relative",
      }}
    >
      <ConfettiBurst />

      {/* Checkmark */}
      <div
        style={{
          width: 80,
          height: 80,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #10B981, #059669)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 28,
          boxShadow: "0 8px 32px rgba(16,185,129,0.4)",
          position: "relative",
          zIndex: 1,
        }}
      >
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <path
            d="M8 18L15 25L28 11"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="check-path"
          />
        </svg>
      </div>

      <h2
        style={{
          fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
          fontWeight: 900,
          letterSpacing: "-0.03em",
          color: "#F1F5F9",
          marginBottom: 12,
          position: "relative",
          zIndex: 1,
        }}
      >
        Order Confirmed.
        <br />
        <span style={{ color: "#10B981" }}>Dispatching today.</span>
      </h2>

      <p
        style={{
          color: "rgba(241,245,249,0.5)",
          fontSize: "0.9375rem",
          marginBottom: 8,
          position: "relative",
          zIndex: 1,
        }}
      >
        {product === "pen" ? "GLP-1 Weekly Pen" : "Daily Pill — SLIM+"} •{" "}
        {product === "pen" ? "$299/mo" : "$79/mo"}
      </p>

      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          background: "rgba(16,185,129,0.1)",
          border: "1px solid rgba(16,185,129,0.25)",
          borderRadius: 9999,
          padding: "8px 20px",
          marginTop: 16,
          position: "relative",
          zIndex: 1,
        }}
      >
        <span style={{ color: "#10B981", fontSize: "0.8125rem", fontWeight: 600 }}>
          Order #{orderId}
        </span>
      </div>

      <p
        style={{
          color: "rgba(241,245,249,0.35)",
          fontSize: "0.8125rem",
          marginTop: 24,
          maxWidth: 340,
          lineHeight: 1.6,
          position: "relative",
          zIndex: 1,
        }}
      >
        A confirmation has been sent. Your package ships within 2 hours via
        overnight express.
      </p>
    </motion.div>
  );
}

/* ─── Form input component ─── */
function Field({ label, id, placeholder, type = "text", autoComplete, style }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, ...style }}>
      <label
        htmlFor={id}
        style={{
          fontSize: "0.8125rem",
          fontWeight: 600,
          color: "rgba(241,245,249,0.6)",
          letterSpacing: "0.03em",
        }}
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required
        className="form-input"
        style={{
          background: "rgba(255,255,255,0.06)",
          border: "1.5px solid rgba(255,255,255,0.1)",
          color: "#F1F5F9",
        }}
      />
    </div>
  );
}

/* ─── Main Checkout Component ─── */
export default function Checkout({ selectedProduct }) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [cardNumber, setCardNumber] = useState("");

  const price = selectedProduct === "pen" ? "$299.00/mo" : "$79.00/mo";
  const productName =
    selectedProduct === "pen" ? "GLP-1 Weekly Pen" : "Daily Pill — SLIM+";

  const handleCardInput = (e) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 16);
    setCardNumber(val.replace(/(.{4})/g, "$1 ").trim());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setIsLoading(false);
    setIsSubmitted(true);
  };

  return (
    <section
      style={{
        minHeight: "100vh",
        background: "#070F1E",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "80px 24px",
      }}
    >
      <div style={{ maxWidth: 1040, margin: "0 auto" }}>
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          style={{
            textAlign: "center",
            marginBottom: 60,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(37,99,235,0.1)",
              border: "1px solid rgba(37,99,235,0.2)",
              borderRadius: 9999,
              padding: "6px 16px",
              marginBottom: 20,
            }}
          >
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#10B981",
                boxShadow: "0 0 8px #10B981",
              }}
            />
            <span
              style={{
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#93C5FD",
              }}
            >
              Secure checkout
            </span>
          </div>
          <h2
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
              fontWeight: 900,
              letterSpacing: "-0.035em",
              color: "#F1F5F9",
            }}
          >
            One last step.
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          {isSubmitted ? (
            <SuccessState key="success" product={selectedProduct} />
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: 32,
                alignItems: "start",
              }}
            >
              {/* ─── Left: Order Summary ─── */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55 }}
                viewport={{ once: true }}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 20,
                  padding: 32,
                }}
              >
                <h3
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "rgba(241,245,249,0.4)",
                    marginBottom: 24,
                  }}
                >
                  Order Summary
                </h3>

                {/* Product thumbnail */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    marginBottom: 28,
                  }}
                >
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 12,
                      background:
                        selectedProduct === "pen"
                          ? "linear-gradient(135deg, #93C5FD, #2563EB)"
                          : "linear-gradient(135deg, #DDD6FE, #8B5CF6)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 20,
                    }}
                  >
                    {selectedProduct === "pen" ? "💉" : "💊"}
                  </div>
                  <div>
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: "0.9375rem",
                        color: "#F1F5F9",
                        marginBottom: 3,
                      }}
                    >
                      {productName}
                    </div>
                    <div
                      style={{
                        fontSize: "0.8125rem",
                        color: "rgba(241,245,249,0.4)",
                      }}
                    >
                      Monthly subscription
                    </div>
                  </div>
                </div>

                {/* Pricing rows */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    paddingBottom: 20,
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  {[
                    { label: "Monthly plan", value: price },
                    { label: "Shipping", value: "Free", highlight: true },
                    { label: "Tax", value: "$0.00" },
                  ].map((row) => (
                    <div
                      key={row.label}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: "0.875rem",
                      }}
                    >
                      <span style={{ color: "rgba(241,245,249,0.5)" }}>
                        {row.label}
                      </span>
                      <span
                        style={{
                          color: row.highlight ? "#10B981" : "#F1F5F9",
                          fontWeight: row.highlight ? 700 : 500,
                        }}
                      >
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Total */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginTop: 20,
                  }}
                >
                  <span
                    style={{
                      fontWeight: 700,
                      fontSize: "1rem",
                      color: "#F1F5F9",
                    }}
                  >
                    Total today
                  </span>
                  <span
                    style={{
                      fontWeight: 900,
                      fontSize: "1.125rem",
                      color: "#F1F5F9",
                    }}
                  >
                    {price}
                  </span>
                </div>

                {/* Free Overnight Shipping badge */}
                <div
                  style={{
                    marginTop: 24,
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    background: "rgba(16,185,129,0.08)",
                    border: "1px solid rgba(16,185,129,0.2)",
                    borderRadius: 12,
                    padding: "12px 16px",
                  }}
                >
                  <span style={{ fontSize: 18 }}>🚀</span>
                  <div>
                    <div
                      style={{
                        fontSize: "0.8125rem",
                        fontWeight: 700,
                        color: "#10B981",
                      }}
                    >
                      Free Overnight Shipping
                    </div>
                    <div
                      style={{
                        fontSize: "0.75rem",
                        color: "rgba(241,245,249,0.35)",
                      }}
                    >
                      Arrives tomorrow by 10 AM
                    </div>
                  </div>
                </div>

                {/* Trust badges */}
                <div
                  style={{
                    display: "flex",
                    gap: 16,
                    marginTop: 24,
                    justifyContent: "center",
                  }}
                >
                  {["🔒 Encrypted", "✅ HIPAA Safe", "↩️ 30-day return"].map(
                    (badge) => (
                      <span
                        key={badge}
                        style={{
                          fontSize: "0.6875rem",
                          color: "rgba(241,245,249,0.3)",
                          fontWeight: 600,
                          letterSpacing: "0.02em",
                        }}
                      >
                        {badge}
                      </span>
                    )
                  )}
                </div>
              </motion.div>

              {/* ─── Right: Form ─── */}
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <form onSubmit={handleSubmit}>
                  {/* Shipping block */}
                  <div
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.07)",
                      borderRadius: 20,
                      padding: 28,
                      marginBottom: 20,
                    }}
                  >
                    <h3
                      style={{
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "rgba(241,245,249,0.4)",
                        marginBottom: 20,
                      }}
                    >
                      📦 Shipping Address
                    </h3>
                    <div
                      style={{ display: "flex", flexDirection: "column", gap: 14 }}
                    >
                      <Field
                        label="Full Name"
                        id="name"
                        placeholder="Jane Doe"
                        autoComplete="name"
                      />
                      <Field
                        label="Street Address"
                        id="street"
                        placeholder="123 Main St"
                        autoComplete="street-address"
                      />
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                        <Field
                          label="City"
                          id="city"
                          placeholder="San Francisco"
                          autoComplete="address-level2"
                        />
                        <Field
                          label="ZIP Code"
                          id="zip"
                          placeholder="94107"
                          autoComplete="postal-code"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Payment block */}
                  <div
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.07)",
                      borderRadius: 20,
                      padding: 28,
                      marginBottom: 28,
                    }}
                  >
                    <h3
                      style={{
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "rgba(241,245,249,0.4)",
                        marginBottom: 20,
                      }}
                    >
                      💳 Payment
                    </h3>
                    <div
                      style={{ display: "flex", flexDirection: "column", gap: 14 }}
                    >
                      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                        <label
                          htmlFor="card-number"
                          style={{
                            fontSize: "0.8125rem",
                            fontWeight: 600,
                            color: "rgba(241,245,249,0.6)",
                            letterSpacing: "0.03em",
                          }}
                        >
                          Card Number
                        </label>
                        <input
                          id="card-number"
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          value={cardNumber}
                          onChange={handleCardInput}
                          required
                          maxLength={19}
                          autoComplete="cc-number"
                          className="form-input"
                          style={{
                            background: "rgba(255,255,255,0.06)",
                            border: "1.5px solid rgba(255,255,255,0.1)",
                            color: "#F1F5F9",
                            fontFamily: "monospace",
                            letterSpacing: "0.12em",
                          }}
                        />
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                        <Field
                          label="Expiry"
                          id="expiry"
                          placeholder="MM / YY"
                          autoComplete="cc-exp"
                        />
                        <Field
                          label="CVV"
                          id="cvv"
                          placeholder="•••"
                          type="password"
                          autoComplete="cc-csc"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Submit CTA */}
                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    whileHover={!isLoading ? { scale: 1.02 } : {}}
                    whileTap={!isLoading ? { scale: 0.98 } : {}}
                    style={{
                      width: "100%",
                      padding: "18px 24px",
                      borderRadius: 14,
                      border: "none",
                      background: isLoading
                        ? "rgba(37,99,235,0.5)"
                        : "#2563EB",
                      color: "#fff",
                      fontSize: "1.0625rem",
                      fontWeight: 700,
                      letterSpacing: "-0.01em",
                      cursor: isLoading ? "not-allowed" : "pointer",
                      boxShadow: isLoading
                        ? "none"
                        : "0 4px 24px rgba(37,99,235,0.45), 0 1px 0 rgba(255,255,255,0.1) inset",
                      transition: "background 0.2s, box-shadow 0.2s",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 10,
                      fontFamily: "inherit",
                    }}
                  >
                    {isLoading ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                          style={{
                            width: 18,
                            height: 18,
                            borderRadius: "50%",
                            border: "2px solid rgba(255,255,255,0.3)",
                            borderTopColor: "#fff",
                          }}
                        />
                        Processing…
                      </>
                    ) : (
                      "Complete My Order & Ship Overnight 🚀"
                    )}
                  </motion.button>

                  <p
                    style={{
                      textAlign: "center",
                      marginTop: 14,
                      fontSize: "0.75rem",
                      color: "rgba(241,245,249,0.25)",
                    }}
                  >
                    🔒 256-bit SSL encryption. Cancel anytime.
                  </p>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
