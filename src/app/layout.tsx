import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import { MotionProvider } from "@/components/motion-provider";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://purpleocean.us"),
  title: "Purple Ocean FZE · Making it work, East and West",
  description:
    "A UAE company that builds ERP and government software, works on the Edqio school platform with Daad Consulting, and sources and ships goods between Asia, the Gulf and East Africa.",
  openGraph: {
    title: "Purple Ocean FZE · Making it work, East and West",
    description: "Software and trade, run from the UAE.",
    url: "https://purpleocean.us",
    siteName: "Purple Ocean FZE",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-dvh">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
