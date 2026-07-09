"use client";

const MARQUEE_TEXT =
  "NO CLINIC VISITS \u00A0\u2022\u00A0 CLINICALLY PROVEN GLP-1 \u00A0\u2022\u00A0 FREE OVERNIGHT SHIPPING \u00A0\u2022\u00A0 NO HIDDEN FEES \u00A0\u2022\u00A0 ";

export default function MarqueeDivider() {
  // Duplicate the text so the loop is seamless (track is 2× wide, we scroll 50%)
  const repeated = MARQUEE_TEXT.repeat(6);

  return (
    <div
      role="marquee"
      aria-label="Key benefits"
      style={{
        width: "100%",
        overflow: "hidden",
        background: "#0A0A0A",
        borderTop: "1px solid rgba(255,255,255,0.04)",
        borderBottom: "1px solid rgba(255,255,255,0.04)",
        padding: "18px 0",
        position: "relative",
        zIndex: 10,
      }}
    >
      {/* Left fade */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 80,
          background: "linear-gradient(90deg, #0A0A0A, transparent)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />
      {/* Right fade */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          bottom: 0,
          width: 80,
          background: "linear-gradient(270deg, #0A0A0A, transparent)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      <div className="marquee-track" aria-hidden="true">
        <span
          className="font-display"
          style={{
            fontSize: "0.9375rem",
            fontWeight: 900,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#fff",
            whiteSpace: "nowrap",
          }}
        >
          {repeated}
        </span>
      </div>
    </div>
  );
}
