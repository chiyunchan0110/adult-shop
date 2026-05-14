import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "./ClientLayout";

export const metadata: Metadata = {
  title: "慾所 YuSuo | 成人用品精選商城",
  description: "慾所 YuSuo - 高品質成人用品精選商城，私密包裝、匿名配送、正品保障。探索男用、女用、情侶專區。",
  keywords: "成人用品,情趣用品,成人玩具,性用品,私密購物",
  authors: [{ name: "YuSuo" }],
  openGraph: {
    title: "慾所 YuSuo | 成人用品精選商城",
    description: "高品質成人用品精選商城，私密包裝、匿名配送、正品保障",
    type: "website",
    locale: "zh_TW",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap" 
          rel="stylesheet" 
        />
        <meta name="theme-color" content="#12101A" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className="font-sans antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
