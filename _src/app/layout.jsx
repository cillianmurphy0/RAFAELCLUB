import { GeistSans } from "geist/font/sans";
import "./globals.css";

export const metadata = {
  title: "Transform Your Body — Weekly Pen & Daily Pill",
  description:
    "Clinically-backed weight loss. Silences food noise, crushes cravings, and targets stubborn fat. Get your supply shipped overnight.",
  keywords: ["weight loss", "GLP-1", "supplement", "craving control", "body transformation"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body className={GeistSans.className}>{children}</body>
    </html>
  );
}
