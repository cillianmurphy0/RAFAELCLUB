import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
});

export const metadata = {
  title: "AEON — Effortless Weight Loss. Doctor-Prescribed.",
  description:
    "The metabolic protocol of the elite. Clinically proven GLP-1 therapy. No clinic visits. $1.99 beta allocation open for 48 hours.",
  keywords: ["GLP-1", "weight loss", "semaglutide", "doctor prescribed", "AEON"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${plusJakarta.variable}`}>
      <body>{children}</body>
    </html>
  );
}
