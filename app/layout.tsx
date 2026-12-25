import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://gsef-org.github.io/jsef/"),
  title: "JSEF | 日本学生エンジニア連盟",
  description:
    "日本学生エンジニア連盟（JSEF）は、世界学生エンジニア連盟（GSEF）の日本地域連盟です。年齢や肩書きを越え、日本の学生エンジニアが世界とつながる場所。OSS 開発・ハッカソン・技術交流を推進します。",
  openGraph: {
    title: "JSEF | 日本学生エンジニア連盟",
    description:
      "GSEF 日本地域連盟。学生主体の技術連盟。OSS 開発・ハッカソン・技術交流を推進。",
    type: "website",
    locale: "ja_JP",
    siteName: "JSEF",
    images: [
      {
        url: "/logo.jpg",
        width: 1024,
        height: 1024,
        alt: "JSEF ロゴ",
      },
    ],
  },
  icons: {
    icon: [{ url: "/logo.jpg", sizes: "1024x1024", type: "image/jpeg" }],
    apple: [{ url: "/logo.jpg", sizes: "1024x1024", type: "image/jpeg" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
