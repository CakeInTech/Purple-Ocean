import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import { MotionProvider } from "@/components/motion-provider";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://purpleocean.us"),
  title: "Purple Ocean FZE · General Trading & IT Solutions",
  description:
    "Purple Ocean FZE is a UAE general trading and IT solutions company. We source and ship goods between Asia, the Gulf and East Africa, and build ERP, E-Government and custom software, including the Edqio school platform with Daad Consulting.",
  openGraph: {
    title: "Purple Ocean FZE · General Trading & IT Solutions",
    description: "General trading and IT solutions, run from the UAE.",
    url: "https://purpleocean.us",
    siteName: "Purple Ocean FZE",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#faf8f5",
  colorScheme: "light",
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
