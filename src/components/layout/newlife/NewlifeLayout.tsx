import Header from "@/components/layout/newlife/Header";
import Footer from "@/components/layout/newlife/Footer";
import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "新生命季刊 | 聖耀漢維雅內堂",
  description:
    "新生命季刊是聖耀漢維雅內堂的教會刊物，每季出版一期，旨在分享信仰生活，傳播福音信息。",
  keywords: "新生命季刊, 聖耀漢維雅內堂, 教會刊物",
  icons: {
    icon: "/images/favicon.ico",
  },
};

export default function NewlifeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow bg-cream">{children}</main>
      <Footer />
    </div>
  );
}
