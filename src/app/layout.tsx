import type { Metadata } from "next";
import "../styles/globals.css";
import RootLayoutWrapper from "@/components/layout/RootLayoutWrapper";
import HeaderWrapper from "@/components/layout/main/HeaderWrapper";
import Footer from "@/components/layout/main/Footer";

export const metadata: Metadata = {
  title: "ST. JOHN VIANNEY Roman Catholic Church | Flushing NYC",
  description:
    "St. John Vianney is a vibrant Roman Catholic Church reaching out to our diverse community so that all will come to know the message of Jesus Christ. Our commitment to our Sacramental and spiritual traditions enables us to grow stronger in our relationship with God. We welcome all to our family of Faith to share their individual talents.",
  keywords:
    "ST. JOHN VIANNEY Roman Catholic Church, Flushing NYC, 聖耀漢維雅內堂, 法拉盛纽约",
  icons: {
    icon: "/images/favicon.ico",
  },
};

import { fetchPdfLinks } from "@/lib/fetchPdfLinks";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pdfLinks = await fetchPdfLinks();
  const latestPdfUrl = pdfLinks.get("1");
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=LXGW+WenKai+Mono+TC&display=swap"
          rel="stylesheet"
        />
        {/* Google tag (gtag.js) */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-5L390279YV"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-5L390279YV');
            `,
          }}
        />
      </head>
      <body className="font-arial">
        <RootLayoutWrapper>{children}</RootLayoutWrapper>
      </body>
    </html>
  );
}
