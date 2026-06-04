import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: {
    default: "准大一30天大学开局训练营",
    template: "%s | 准大一30天大学开局训练营",
  },
  description:
    "面向高考毕业生和准大一新生的30天大学开局训练营，提供大学规划、表达训练、AI工具使用和机会地图。",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  openGraph: {
    title: "准大一30天大学开局训练营",
    description: "高考后30天，建立大学开局的表达力、规划力和AI工具能力。",
    images: ["/images/hero-quantum-campus.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#05070d",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="dark">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
