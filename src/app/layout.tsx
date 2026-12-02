import type { Metadata, Viewport } from "next";
import { Gloock, Hanken_Grotesk } from "next/font/google";
import { MotionProvider } from "@/components/site/motion-provider";
import "./globals.css";

const gloock = Gloock({
  variable: "--font-gloock",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://purpleocean.us"),
  title: "Purple Ocean FZE · ERP, E-Gov and custom software from the UAE",
  description:
    "Purple Ocean FZE builds ERP, E-Gov and custom software, co-develops the Edqio school platform, and sources products worldwide from its UAE base.",
  openGraph: {
    title: "Purple Ocean FZE",
    description:
      "Technology that crosses oceans: ERP, E-Gov, custom software and global sourcing from the UAE.",
    url: "https://purpleocean.us",
    siteName: "Purple Ocean FZE",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f1e9f7",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${gloock.variable} ${hanken.variable} antialiased`}>
      <body className="min-h-dvh">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
