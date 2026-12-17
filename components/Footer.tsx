"use client";

import React from "react";
import Link from "next/link";
import { Phone, MessageSquare, Instagram, MapPin, ArrowUp, Compass, Mail, Clock } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { BUSINESS_INFO, NAV_LINKS, EXPERIENCES, DESTINATIONS } from "@/lib/data";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    BUSINESS_INFO.defaultWhatsAppMessage
  )}`;

  return (
    <footer className="bg-bg-secondary border-t border-border pt-16 sm:pt-20 pb-12 text-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-border">
          {/* Brand & Vision (4 cols) */}
          <div className="lg:col-span-4">
            <Link href="/#hero" className="inline-block mb-5">
              <BrandLogo />
            </Link>

            <p className="font-serif italic text-lg text-primary/85 leading-relaxed mb-4">
              &ldquo;Local guidance. Himalayan adventures. Memories beyond the ordinary.&rdquo;
            </p>

            <p className="font-sans text-xs text-muted leading-relaxed max-w-sm mb-6">
              Namaste Auli Adventure is a locally operated outdoor guiding service
              led by native guide Shailesh Panwar in Auli and Joshimath, Uttarakhand.
            </p>

            <div className="flex items-center gap-3">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-bg-main border border-border flex items-center justify-center text-primary hover:text-accent-dark hover:border-accent transition-colors"
                aria-label="Instagram profile"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-bg-main border border-border flex items-center justify-center text-primary hover:text-accent-dark hover:border-accent transition-colors"
                aria-label="WhatsApp chat"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a
                href={BUSINESS_INFO.phoneTel}
                className="w-9 h-9 rounded-full bg-bg-main border border-border flex items-center justify-center text-primary hover:text-accent-dark hover:border-accent transition-colors"
                aria-label="Direct phone call"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={BUSINESS_INFO.emailMailto}
                className="w-9 h-9 rounded-full bg-bg-main border border-border flex items-center justify-center text-primary hover:text-accent-dark hover:border-accent transition-colors"
                aria-label="Business email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Links (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-muted mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs font-sans">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-primary/80 hover:text-accent-dark transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Experiences (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-muted mb-4">
              Experiences
            </h4>
            <ul className="space-y-2.5 text-xs font-sans">
              {EXPERIENCES.map((exp) => (
                <li key={exp.id}>
                  <Link
                    href="/#experiences"
                    className="text-primary/80 hover:text-accent-dark transition-colors block"
                  >
                    <span>{exp.title}</span>
                    <span className="text-[10px] text-muted block">{exp.category}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-muted mt-6 mb-2">
              Destinations
            </h4>
            <div className="flex flex-wrap gap-2 text-[11px] text-muted font-sans">
              {DESTINATIONS.map((d) => (
                <Link key={d.id} href="/#destinations" className="hover:text-primary transition-colors underline-offset-2 hover:underline">
                  {d.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact & Base (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-muted mb-4">
              Contact &amp; Hours
            </h4>
            <div className="space-y-3 text-xs font-sans text-muted">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span className="text-primary/90">{BUSINESS_INFO.location}</span>
              </p>
              <p className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-accent shrink-0" />
                <span>Local Guide: <strong className="text-primary">{BUSINESS_INFO.guide}</strong></span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-accent shrink-0" />
                <span className="text-primary/90">{BUSINESS_INFO.operatingHours}</span>
              </p>
              <div className="pt-1 space-y-1">
                <a
                  href={BUSINESS_INFO.phoneTel}
                  className="font-sans font-medium text-primary hover:text-accent-dark text-sm block"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
                <a
                  href={BUSINESS_INFO.emailMailto}
                  className="font-sans text-primary/85 hover:text-accent-dark text-xs block break-all"
                >
                  {BUSINESS_INFO.email}
                </a>
                <span className="text-[10px] text-muted block pt-0.5">Call, WhatsApp &amp; direct email</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright, Policies & Back to top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-muted">
          <div>
            <p>© 2026 Namaste Auli Adventure. All rights reserved.</p>
            <p className="text-[10px] text-muted/80 mt-0.5">
              Authentic Himalayan tourism and outdoor guidance in Auli &amp; Joshimath.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-[11px]">
              <Link href="/privacy-policy" className="text-primary/80 hover:text-accent-dark underline-offset-4 hover:underline transition-colors">
                Privacy Policy
              </Link>
              <span className="text-border-dark">·</span>
              <Link href="/terms" className="text-primary/80 hover:text-accent-dark underline-offset-4 hover:underline transition-colors">
                Terms &amp; Cancellation Policy
              </Link>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-bg-main border border-border text-primary hover:bg-[#E5E4DC] text-xs font-sans transition-colors shrink-0"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-accent" />
          </button>
        </div>
      </div>
    </footer>
  );
}
