"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useCallback } from "react";
import type { NavItem } from "@/lib/resume-data";

interface HeaderProps {
  name: string;
  image: {
    src: string;
    srcStatic: string;
    alt: string;
    width: number;
    height: number;
  };
  navItems: NavItem[];
}

export default function Header({ name, image, navItems }: HeaderProps) {
  const [isScrollingUp, setIsScrollingUp] = useState(false);
  const [prevScrollY, setPrevScrollY] = useState(0);
  const [mouseOver, setMouseOver] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    setIsScrollingUp(currentScrollY < prevScrollY);
    setPrevScrollY(currentScrollY);
  }, [prevScrollY]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <header
      className={`${
        isScrollingUp ? "fixed" : "absolute"
      } top-0 z-50 flex w-full flex-row items-center justify-between bg-header p-4 md:px-10`}
    >
      <Link
        href="/"
        className="flex flex-row items-center gap-4"
        onMouseEnter={() => setMouseOver(true)}
        onMouseLeave={() => setMouseOver(false)}
      >
        <h1 className="font-preahvihear text-xl text-white">{name}</h1>
        <Image
          src={mouseOver ? image.src : image.srcStatic}
          alt={image.alt}
          width={image.width}
          height={image.height}
          unoptimized
          priority
        />
      </Link>

      {/* Mobile menu button */}
      <button
        className="flex flex-col gap-1 md:hidden"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Toggle navigation menu"
      >
        <span className="block h-0.5 w-6 bg-white" />
        <span className="block h-0.5 w-6 bg-white" />
        <span className="block h-0.5 w-6 bg-white" />
      </button>

      {/* Desktop nav */}
      <nav
        className="hidden flex-row gap-8 md:flex"
        aria-label="Main navigation"
      >
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="text-white transition-opacity hover:text-purple hover:opacity-80"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Mobile nav */}
      {mobileMenuOpen && (
        <nav
          className="absolute left-0 top-full flex w-full flex-col gap-4 bg-header p-6 md:hidden"
          aria-label="Mobile navigation"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-white transition-opacity hover:text-purple"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
