import type { Metadata } from "next";
import { EB_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProgressBar from "@/components/ProgressBar";
import BackToTop from "@/components/BackToTop";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import { getSiteUrl } from "@/lib/site";

const ebGaramond = EB_Garamond({
  subsets: ["latin", "vietnamese"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-sans",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Thánh Ambrôsiô Thành Milan | Báo Cáo Nghiên Cứu",
  description:
    "Nghiên cứu toàn diện về Thánh Ambrôsiô Thành Milan và nghệ thuật chinh phục lòng người trong kỷ nguyên chuyển giao của Đế quốc La Mã thế kỷ thứ IV.",
  keywords: ["Thánh Ambrôsiô", "Milan", "Giáo hội", "La Mã", "thế kỷ IV", "thần học"],
  authors: [{ name: "Báo Cáo Nghiên Cứu" }],
  openGraph: {
    title: "Thánh Ambrôsiô Thành Milan | Báo Cáo Nghiên Cứu",
    description:
      "Nghiên cứu toàn diện về nghệ thuật chinh phục lòng người của Thánh Ambrôsiô trong kỷ nguyên chuyển giao.",
    url: "/",
    siteName: "Saint Ambrose Research",
    images: [
      {
        url: "/st-ambrose-portrait.png",
        width: 1024,
        height: 1024,
        alt: "Thánh Ambrôsiô Thành Milan",
      },
    ],
    locale: "vi_VN",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Thánh Ambrôsiô Thành Milan | Báo Cáo Nghiên Cứu",
    description: "Nghiên cứu toàn diện về nghệ thuật chinh phục lòng người của Thánh Ambrôsiô.",
    images: ["/st-ambrose-portrait.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${ebGaramond.variable} ${inter.variable}`}>
      <body suppressHydrationWarning>
        <ArticleJsonLd />
        <a href="#main-content" className="skip-link">
          Bỏ qua đến nội dung chính
        </a>
        <ThemeProvider>
          <ProgressBar />
          <Navbar />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
