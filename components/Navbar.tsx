"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Phone, MessageSquare } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { NAV_LINKS, BUSINESS_INFO } from "@/lib/data";

export default function Navbar() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isSolid = scrolled || !isHomePage;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isSolid
          ? "bg-[#F8F7F2]/95 backdrop-blur-md shadow-[0_2px_20px_rgba(36,53,45,0.04)] border-b border-[#DFDED5]/80 py-3.5"
          : "bg-gradient-to-b from-black/60 via-black/25 to-transparent py-4 lg:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Logo with explicit shrink-0 to prevent any overlap */}
          <Link
            href="/#hero"
            className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm mr-2 lg:mr-6"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Namaste Auli Adventure - Return to top"
          >
            <BrandLogo isLight={!isSolid} />
          </Link>

          {/* Desktop Navigation Links - Shown on XL screens with spacious editorial padding */}
          <nav className="hidden xl:flex items-center justify-center gap-6 2xl:gap-8 text-xs 2xl:text-[13px] tracking-[0.12em] uppercase font-sans font-medium shrink min-w-0">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`relative py-1 whitespace-nowrap transition-colors duration-200 group ${
                  isSolid
                    ? "text-primary hover:text-accent-dark"
                    : "text-white/90 hover:text-white"
                }`}
              >
                <span>{link.label}</span>
                <span
                  className={`absolute bottom-0 left-0 w-0 h-[1.5px] transition-all duration-300 group-hover:w-full ${
                    isSolid ? "bg-accent" : "bg-white"
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* Right Action Button */}
          <div className="hidden xl:flex items-center shrink-0 ml-4">
            <Link
              href="/#contact"
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-sans font-semibold tracking-wider uppercase transition-all duration-300 shadow-sm shrink-0 whitespace-nowrap ${
                isSolid
                  ? "bg-primary text-white hover:bg-primary-light"
                  : "bg-white text-primary hover:bg-[#F8F7F2]"
              }`}
            >
              <span>Plan Your Adventure</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile & Tablet Navigation Toggle (Visible on screens < XL to guarantee no spacing crunch) */}
          <div className="flex xl:hidden items-center gap-2">
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                BUSINESS_INFO.defaultWhatsAppMessage
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 rounded-full border transition-colors ${
                isSolid
                  ? "border-[#DFDED5] text-primary"
                  : "border-white/30 text-white"
              }`}
              aria-label="Contact via WhatsApp"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-accent ${
                isSolid ? "text-primary hover:bg-[#EFEEE7]" : "text-white hover:bg-white/10"
              }`}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Menu Overlay */}
      {mobileMenuOpen && (
        <div className="xl:hidden fixed inset-0 top-[60px] bg-[#F8F7F2] z-40 border-t border-[#DFDED5] flex flex-col justify-between p-6 sm:p-8 overflow-y-auto animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col gap-6 pt-2">
            <div className="text-[10px] tracking-[0.25em] uppercase text-muted font-sans font-semibold">
              Explore Auli &amp; Treks
            </div>
            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-2xl text-primary hover:text-accent flex items-center justify-between py-2.5 border-b border-[#DFDED5]/60 transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-muted" />
                </Link>
              ))}
            </nav>
          </div>

          <div className="pt-6 pb-8 flex flex-col gap-4">
            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-3.5 bg-primary text-white rounded-full font-sans font-medium text-sm tracking-wider uppercase shadow-sm"
            >
              Plan Your Adventure
            </Link>

            <div className="flex items-center justify-between pt-4 border-t border-[#DFDED5] text-xs text-muted">
              <span>Local Guide: {BUSINESS_INFO.guide}</span>
              <a
                href={BUSINESS_INFO.phoneTel}
                className="flex items-center gap-1.5 text-primary font-medium hover:underline"
              >
                <Phone className="w-3.5 h-3.5 text-accent" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
