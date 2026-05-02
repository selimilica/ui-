import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });

export const metadata: Metadata = {
  title: "SpecMood",
  description: "Predictive emotional state monitoring",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <body
        className="min-h-screen flex items-start justify-center"
        style={{ background: "#060A14" }}
      >
        <div
          className="w-full max-w-[430px] min-h-screen relative overflow-hidden"
          style={{ background: "#0B0F1A" }}
        >
          {children}
        </div>
      </body>
    </html>
  );
}
