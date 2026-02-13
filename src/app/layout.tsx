import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CloverClub | K-Beauty Brand Launching Platform",
    template: "%s | CloverClub",
  },
  description:
    "K-뷰티 브랜드 런칭을 위한 올인원 엑셀러레이팅 플랫폼. 검증된 전문가 매칭, 프로젝트 관리, AI 글로벌 수출 에이전트.",
  keywords: [
    "K-beauty",
    "뷰티 브랜드",
    "화장품 런칭",
    "전문가 매칭",
    "OEM",
    "ODM",
    "글로벌 수출",
    "AI 에이전트",
  ],
  openGraph: {
    title: "CloverClub - K-Beauty Brand Launching Platform",
    description:
      "Launch your K-beauty brand with verified experts, smart project management, and AI-powered global expansion.",
    type: "website",
    locale: "ko_KR",
    alternateLocale: ["en_US", "ja_JP", "zh_CN"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body
        className={`${playfairDisplay.variable} ${cormorantGaramond.variable} ${outfit.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
