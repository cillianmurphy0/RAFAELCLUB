"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AnnouncementBanner from "@/components/AnnouncementBanner";
import LuxuryNav from "@/components/LuxuryNav";

const inputStyle = {
  width: "100%",
  background: "rgba(28,53,94,0.03)",
  border: "1.5px solid rgba(28,53,94,0.1)",
  borderRadius: 14,
  padding: "14px 18px",
  fontSize: "0.9375rem",
  color: "#1C355E",
  outline: "none",
  transition: "border-color 0.2s",
  fontFamily: "inherit",
};

const labelStyle = {
  display: "block",
  fontSize: "0.6875rem",
  fontWeight: 700,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "rgba(28,53,94,0.45)",
  marginBottom: 8,
};

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errs.email = "Valid email required";
    if (!form.password || form.password.length < 8) errs.password = "Min 8 characters";
    if (form.password !== form.confirmPassword) errs.confirmPassword = "Passwords do not match";

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    // Save account (demo — no real auth)
    const accounts = JSON.parse(localStorage.getItem("aeon-accounts") || "[]");
    const exists = accounts.some((a) => a.email === form.email);
    if (exists) {
      setErrors({ email: "An account with this email already exists" });
      return;
    }

    accounts.push({
      email: form.email,
      createdAt: new Date().toISOString(),
    });
    localStorage.setItem("aeon-accounts", JSON.stringify(accounts));
    setSuccess(true);

    setTimeout(() => {
      router.push("/cart");
    }, 2000);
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
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ maxWidth: 440, width: "100%", margin: "0 auto" }}>
          {/* Logo */}
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <img
              src="/logo.png"
              alt="AEON"
              style={{
                height: 48,
                width: "auto",
                objectFit: "contain",
                mixBlendMode: "multiply",
                margin: "0 auto 20px",
                display: "block",
              }}
            />
            <h1
              className="font-heading"
              style={{
                fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                fontStyle: "italic",
                color: "#1C355E",
                letterSpacing: "-0.04em",
                marginBottom: 8,
              }}
            >
              Create your account.
            </h1>
            <p
              className="font-body"
              style={{
                fontSize: "0.9375rem",
                color: "rgba(28,53,94,0.5)",
                lineHeight: 1.6,
              }}
            >
              Join 100,000+ patients on their weight loss journey.
            </p>
          </div>

          {success ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{
                background: "#fff",
                borderRadius: "2rem",
                padding: "40px 32px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  background: "#E2FF66",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 20px",
                }}
              >
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <path d="M6 14L12 20L22 8" stroke="#1C355E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h2
                className="font-heading"
                style={{ fontSize: "1.5rem", fontStyle: "italic", color: "#1C355E", marginBottom: 8 }}
              >
                Welcome to AEON.
              </h2>
              <p
                className="font-body"
                style={{ fontSize: "0.875rem", color: "rgba(28,53,94,0.5)" }}
              >
                Redirecting to treatments...
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div
                style={{
                  background: "#fff",
                  borderRadius: "2rem",
                  padding: "32px 28px",
                }}
              >
                <div style={{ marginBottom: 20 }}>
                  <label className="font-body" style={labelStyle}>Email *</label>
                  <input
                    className="font-body"
                    type="email"
                    style={{ ...inputStyle, borderColor: errors.email ? "#e74c3c" : undefined }}
                    value={form.email}
                    onChange={handleChange("email")}
                    placeholder="john@example.com"
                    autoFocus
                  />
                  {errors.email && (
                    <p className="font-body" style={{ color: "#e74c3c", fontSize: "0.75rem", marginTop: 4 }}>
                      {errors.email}
                    </p>
                  )}
                </div>

                <div style={{ marginBottom: 20 }}>
                  <label className="font-body" style={labelStyle}>Password *</label>
                  <input
                    className="font-body"
                    type="password"
                    style={{ ...inputStyle, borderColor: errors.password ? "#e74c3c" : undefined }}
                    value={form.password}
                    onChange={handleChange("password")}
                    placeholder="Min 8 characters"
                  />
                  {errors.password && (
                    <p className="font-body" style={{ color: "#e74c3c", fontSize: "0.75rem", marginTop: 4 }}>
                      {errors.password}
                    </p>
                  )}
                </div>

                <div style={{ marginBottom: 28 }}>
                  <label className="font-body" style={labelStyle}>Confirm Password *</label>
                  <input
                    className="font-body"
                    type="password"
                    style={{ ...inputStyle, borderColor: errors.confirmPassword ? "#e74c3c" : undefined }}
                    value={form.confirmPassword}
                    onChange={handleChange("confirmPassword")}
                    placeholder="Re-enter password"
                  />
                  {errors.confirmPassword && (
                    <p className="font-body" style={{ color: "#e74c3c", fontSize: "0.75rem", marginTop: 4 }}>
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="font-body cta-glow"
                  style={{
                    width: "100%",
                    background: "#E2FF66",
                    color: "#1C355E",
                    border: "none",
                    borderRadius: 9999,
                    padding: "16px 0",
                    fontWeight: 700,
                    fontSize: "0.9375rem",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    fontFamily: "inherit",
                  }}
                >
                  Create Account
                </motion.button>

                <p
                  className="font-body"
                  style={{
                    textAlign: "center",
                    marginTop: 20,
                    fontSize: "0.8125rem",
                    color: "rgba(28,53,94,0.4)",
                  }}
                >
                  Already have an account?{" "}
                  <Link
                    href="/cart"
                    style={{
                      color: "#1C355E",
                      fontWeight: 700,
                      textDecoration: "underline",
                    }}
                  >
                    Sign in
                  </Link>
                </p>
              </div>
            </form>
          )}

          <p
            className="font-body"
            style={{
              textAlign: "center",
              marginTop: 20,
              fontSize: "0.6875rem",
              color: "rgba(28,53,94,0.25)",
              lineHeight: 1.5,
            }}
          >
            By creating an account you agree to our Terms & Conditions and Privacy Policy.
          </p>
        </div>
      </main>
    </>
  );
}
