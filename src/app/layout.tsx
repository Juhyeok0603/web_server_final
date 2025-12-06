import type { Metadata } from "next";
import "./globals.css";
import { Noto_Sans_KR } from "next/font/google";
import { Jua } from "next/font/google";

export const metadata: Metadata = {
  title: "My Portfolio",
  description: "개인 포트폴리오 웹사이트",
};

const notoSansKr = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['100', '400', '700', '900'], // 사용할 굵기 지정
  variable: '--font-noto', // Tailwind에서 사용할 CSS 변수 이름
});

const juaFont = Jua({
  weight: ["400"], // 사용할 굵기 지정
  variable: "--font-jua", // Tailwind에서 사용할 CSS 변수 이름
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={`${juaFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}