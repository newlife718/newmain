"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  // Function to handle link clicks
  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="w-full bg-darkBlue shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link
            href="/newlife"
            onClick={handleLinkClick}
            className="flex items-center gap-4"
          >
            <div className="relative w-12 h-12 [&>img]:fill-cream">
              <Image
                src="/images/newlifelogo.svg"
                alt="New Life Logo"
                fill
                className="object-contain"
              />
            </div>
            <h1 className="chinese-body text-2xl text-cream">新生命季刊</h1>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            <a
              href="/"
              onClick={handleLinkClick}
              className="chinese-body text-cream hover:text-mint transition-colors"
            >
              教堂網站
            </a>
            <Link
              href="/newlife/contact"
              onClick={handleLinkClick}
              className={`chinese-body transition-colors ${
                pathname === "/newlife/contact"
                  ? "text-gray-400 cursor-default"
                  : "text-cream hover:text-mint"
              }`}
            >
              聯絡我們
            </Link>
            <Link
              href="/newlife/archive"
              onClick={handleLinkClick}
              className={`chinese-body transition-colors ${
                pathname === "/newlife/archive"
                  ? "text-gray-400 cursor-default"
                  : "text-cream hover:text-mint"
              }`}
            >
              目錄
            </Link>
            <Link
              href="/newlife"
              onClick={handleLinkClick}
              className={`chinese-body transition-colors ${
                pathname === "/newlife"
                  ? "text-gray-400 cursor-default"
                  : "text-cream hover:text-mint"
              }`}
            >
              首頁
            </Link>
          </nav>

          <button
            className="md:hidden text-cream hover:text-mint"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        <nav
          className={`${
            isMenuOpen ? "block" : "hidden"
          } lg:hidden mt-4 space-y-2`}
        >
          <a
            href="/"
            onClick={handleLinkClick}
            className="chinese-body block py-2 text-cream hover:text-mint transition-colors"
          >
            教堂網站
          </a>
          <Link
            href="/newlife/contact"
            onClick={handleLinkClick}
            className={`chinese-body block py-2 transition-colors ${
              pathname === "/newlife/contact"
                ? "text-gray-400 cursor-default"
                : "text-cream hover:text-mint"
            }`}
          >
            聯絡我們
          </Link>
          <Link
            href="/newlife/archive"
            onClick={handleLinkClick}
            className={`chinese-body block py-2 transition-colors ${
              pathname === "/newlife/archive"
                ? "text-gray-400 cursor-default"
                : "text-cream hover:text-mint"
            }`}
          >
            目錄
          </Link>
          <Link
            href="/newlife"
            onClick={handleLinkClick}
            className={`chinese-body block py-2 transition-colors ${
              pathname === "/newlife"
                ? "text-gray-400 cursor-default"
                : "text-cream hover:text-mint"
            }`}
          >
            首頁
          </Link>
        </nav>
      </div>
    </header>
  );
}
