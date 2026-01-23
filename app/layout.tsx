import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from '@vercel/analytics/next';
import "./globals.css";
import Navigation from "@/components/Navigation";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "GAME ZONE - 무료 미니게임 포털",
  description: "반응속도 테스트, 클릭커 게임, 기억력 테스트까지 한 곳에서 즐기는 무료 미니게임 플랫폼.",
  keywords: "미니게임, 온라인 게임, 무료 게임, 반응속도 테스트, 클릭커 게임, 기억력 테스트, 방치형 게임",
  verification: {
    google: "NCM_9UMRALhBadppRd0m5vDjhuht3kcLHMSbgr_1Ds0",
  },
  other: {
    "google-adsense-account": "ca-pub-9234827645030095",
  },
  openGraph: {
    title: "GAME ZONE - 무료 미니게임 포털",
    description: "반응속도 테스트, 클릭커, 기억력 게임을 한 곳에서 플레이하세요.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={inter.className}>
        <Navigation />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
