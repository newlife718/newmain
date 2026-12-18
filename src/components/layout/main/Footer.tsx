"use client";

import { MdOutlineMenuBook } from "react-icons/md";
import { useEffect, useState } from "react";
import { fetchPdfLinks } from "@/lib/fetchPdfLinks";
import ClassicDivider from "@/components/layout/shared/ClassicDivider";

export default function Footer() {
  const [latestPdfUrl, setLatestPdfUrl] = useState<string | undefined>();

  useEffect(() => {
    fetchPdfLinks().then((pdfLinks) => {
      setLatestPdfUrl(pdfLinks.get("1"));
    });
  }, []);

  return (
    <footer className="bg-teal text-cream py-6">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-3">
          <a
            href={latestPdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-mint transition-colors"
          >
            <MdOutlineMenuBook className="text-3xl" />
            <span className="chinese-body">堂訊|Bulletin|Boletín</span>
          </a>

          <ClassicDivider />
          <p className="text-sm">
            © {new Date().getFullYear()} ST. John Vianney Roman Catholic Church.
            <br className="lg:hidden" />{" "}
            {/* Line break only on smaller screens */}
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
