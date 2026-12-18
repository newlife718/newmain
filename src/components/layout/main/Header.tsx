"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

interface HeaderProps {
  bulletinUrl?: string;
}

export default function Header({ bulletinUrl }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const getLinkClass = (path: string) => {
    const baseClass = "font-arial transition-colors text-xl";
    const activeClass = "text-cream/60 hover:text-cream/80";
    const inactiveClass = "text-cream hover:text-mint";

    return `${baseClass} ${pathname === path ? activeClass : inactiveClass}`;
  };

  const BulletinLink = ({ className }: { className: string }) => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    return (
      <div className="relative">
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className={`${className} text-xl flex items-center`}
        >
          <span className="chinese-body">堂訊</span>|Bulletin|Boletín
          <svg
            className="w-4 h-4 ml-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={isDropdownOpen ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"}
            />
          </svg>
        </button>

        {isDropdownOpen && (
          <div className="absolute z-10 mt-2 w-48 bg-teal rounded-md shadow-lg">
            <a
              href={bulletinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block px-4 py-2 text-cream hover:text-mint transition-colors"
            >
              Current Bulletin
            </a>
            <a
              href="https://drive.google.com/drive/folders/1o55ZqkffiVYXQHl6VkjvwMJFHheMoCSo?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-4 py-2 text-cream hover:text-mint transition-colors"
            >
              Archived Bulletins
            </a>
          </div>
        )}
      </div>
    );
  };

  return (
    <header className="w-full bg-teal shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center">
          <div className="flex justify-between items-center">
            <h1 className="font-times text-2xl lg:text-2xl font-bold text-cream">
              ST. JOHN VIANNEY
              <span className="block text-lg lg:text-base font-medium text-mint">
                Roman Catholic Church
              </span>
            </h1>

            <button
              className="lg:hidden p-2 text-cream hover:text-mint"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <svg
                className="w-8 h-8"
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

          <nav className="hidden lg:flex lg:space-x-6">
            <Link href="/" className={getLinkClass("/")}>
              Home
            </Link>
            <Link href="/chinese" className={getLinkClass("/chinese")}>
              <span className="chinese-body">中文版</span>
            </Link>
            <Link href="/english" className={getLinkClass("/english")}>
              English
            </Link>
            <Link href="/spanish" className={getLinkClass("/spanish")}>
              Español
            </Link>
            <BulletinLink className="font-arial text-cream hover:text-mint transition-colors" />
          </nav>

          <nav
            className={`${
              isMenuOpen ? "block" : "hidden"
            } lg:hidden mt-4 space-y-2`}
          >
            <Link
              href="/"
              className={`block py-2 px-4 ${getLinkClass("/")}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/chinese"
              className={`block py-2 px-4 ${getLinkClass("/chinese")}`}
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="chinese-body">中文版</span>
            </Link>
            <Link
              href="/english"
              className={`block py-2 px-4 ${getLinkClass("/english")}`}
              onClick={() => setIsMenuOpen(false)}
            >
              English
            </Link>
            <Link
              href="/spanish"
              className={`block py-2 px-4 ${getLinkClass("/spanish")}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Español
            </Link>
            <BulletinLink
              className={`block py-2 px-4 ${getLinkClass("/bulletin")}`}
            />
          </nav>
        </div>
      </div>
    </header>
  );
}
