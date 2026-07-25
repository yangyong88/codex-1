import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "林遥 Lin Yao — 独立创意总监",
  description: "林遥的个人作品集：让好想法变得有形。",
  openGraph: {
    title: "LIN YAO / 林遥",
    description: "Ideas made tangible.",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "LIN YAO / 林遥",
    description: "Ideas made tangible.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
