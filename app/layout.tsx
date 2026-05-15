import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const nanumSquareNeo = localFont({
  src: [
    {
      path: "./fonts/NanumSquareNeo-bRg.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/NanumSquareNeo-cBd.ttf",
      weight: "500 700",
      style: "normal",
    },
    {
      path: "./fonts/NanumSquareNeo-dEb.ttf",
      weight: "800 900",
      style: "normal",
    },
  ],
  variable: "--font-nanum",
});

export const metadata: Metadata = {
  title: "Hyo — Senior Product Designer",
  description:
    "시니어 프로덕트 디자이너 Hyo의 포트폴리오. LY Corporation (LINE)에서 프로덕트, 디자인 시스템, AI 도구를 다룹니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${inter.variable} ${nanumSquareNeo.variable}`}>
      <body>{children}</body>
    </html>
  );
}
