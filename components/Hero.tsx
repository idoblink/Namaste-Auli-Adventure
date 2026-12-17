"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, MessageSquare, Compass, MapPin } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/data";

export default function Hero() {
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    BUSINESS_INFO.defaultWhatsAppMessage
  )}`;

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] lg:min-h-[96vh] flex items-end justify-start overflow-hidden bg-primary-dark"
      aria-label="Namaste Auli Adventure Hero"
    >
      {/* Background Image with Crisp 4K Himalayan Photography */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-auli-snow-peaks.jpg"
          alt="Majestic high-resolution snow peaks of Auli in Garhwal Himalayas"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-[center_40%] scale-[1.01] transition-transform duration-1000 ease-out"
        />

        {/* Sophisticated editorial atmospheric gradient - preserves natural photographic beauty while ensuring crisp legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A2721]/92 via-[#1A2721]/45 to-black/35" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-black/20 pointer-events-none" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-36 lg:pb-20 lg:pt-44">
        <div className="max-w-3xl">
          {/* Location & Region Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-[11px] sm:text-xs font-sans font-medium tracking-[0.22em] uppercase mb-6 sm:mb-8"
          >
            <MapPin className="w-3.5 h-3.5 text-highlight" />
            <span>JOSHIMATH · UTTARAKHAND · INDIA</span>
          </motion.div>

          {/* Subtitle / Philosophy */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-highlight font-sans text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase mb-3"
          >
            Above the ordinary. Beyond the familiar.
          </motion.p>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-white leading-[1.08] tracking-tight mb-6"
          >
            Find your way into <br />
            <span className="italic font-light text-white/95">the mountains.</span>
          </motion.h1>

          {/* Supporting Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-white/90 text-base sm:text-lg lg:text-xl font-sans font-normal leading-relaxed max-w-2xl mb-8 sm:mb-10 text-balance"
          >
            Explore the Himalayas with a local perspective. Discover Auli&apos;s
            snow-covered slopes, guided trails, and high-altitude alpine expeditions with
            native guide Shailesh Panwar.
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-5"
          >
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-primary hover:bg-[#F8F7F2] font-sans font-medium text-sm tracking-wider uppercase transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
            >
              <Compass className="w-4 h-4 text-accent" />
              <span>View Treks &amp; Services</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white/15 hover:bg-white/25 text-white backdrop-blur-md border border-white/30 font-sans font-medium text-sm tracking-wider uppercase transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              <MessageSquare className="w-4 h-4 text-highlight" />
              <span>Talk to Shailesh ({BUSINESS_INFO.phoneDisplay})</span>
            </a>
          </motion.div>
        </div>

        {/* Bottom Metadata & Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-14 sm:mt-16 pt-8 border-t border-white/20 flex flex-wrap items-center justify-between gap-4 text-xs font-sans tracking-widest uppercase text-white/80"
        >
          <div className="flex items-center gap-6">
            <span>{BUSINESS_INFO.coordinates}</span>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="hidden sm:inline-block">ELEVATION {BUSINESS_INFO.elevation}</span>
            <span className="hidden md:inline-block w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="hidden md:inline-block">GARHWAL HIMALAYAS</span>
          </div>

          <a
            href="#services"
            aria-label="Scroll down to explore services"
            className="inline-flex items-center gap-2 text-white/90 hover:text-white transition-colors group"
          >
            <span className="text-[11px] font-medium">Explore Services</span>
            <ArrowDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
