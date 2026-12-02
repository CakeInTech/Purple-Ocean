import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import { MotionProvider } from "@/components/motion-provider";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://purpleocean.us"),
  title: "Purple Ocean FZE · ERP, E-Government and custom software from the UAE",
  description:
    "Purple Ocean FZE builds ERP, E-Government and custom software, co-develops the Edqio school platform with Daad Consulting, and sources products worldwide from its UAE base.",
  openGraph: {
    title: "Purple Ocean FZE · Technology that crosses oceans",
    description: "ERP, E-Government, custom software and global sourcing from the UAE.",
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
