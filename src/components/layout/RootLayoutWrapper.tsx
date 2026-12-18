"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import MainLayout from "./main/MainLayout";
import { fetchPdfLinks } from "@/lib/fetchPdfLinks";

export default function RootLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [pdfUrl, setPdfUrl] = useState<string | undefined>();

  useEffect(() => {
    const getPdfUrl = async () => {
      const pdfLinks = await fetchPdfLinks();
      setPdfUrl(pdfLinks.get("1"));
    };
    getPdfUrl();
  }, []);
  const pathname = usePathname();

  // For newlife paths, return children directly without any wrapper
  if (pathname?.startsWith("/newlife")) {
    return children;
  }

  // For all other paths, use MainLayout
  return <MainLayout bulletinUrl={pdfUrl}>{children}</MainLayout>;
}
