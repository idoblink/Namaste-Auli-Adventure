"use client";

import React from "react";
import Image from "next/image";
import { MessageSquare, Phone, Compass, ShieldCheck, HeartHandshake } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/data";

export default function GuideSection() {
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    BUSINESS_INFO.defaultWhatsAppMessage
  )}`;

  return (
    <section
      id="about"
      className="py-24 sm:py-32 bg-bg-secondary/70 relative border-t border-border overflow-hidden"
      aria-label="Why Travel with a Local Guide"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Visual Portrait & Editorial Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-[0_12px_40px_rgba(36,53,45,0.08)] bg-bg-main border border-border group">
              <Image
                src="/images/i-love-auli-group.webp"
                alt="Shailesh Panwar with travelers in Auli, Uttarakhand"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A2721]/90 via-[#1A2721]/30 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-[10px] font-sans font-semibold tracking-[0.22em] uppercase text-highlight block mb-1">
                  Local Guide &amp; Host
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal leading-tight mb-2">
                  {BUSINESS_INFO.guide}
                </h3>
                <p className="font-sans text-xs text-white/80 leading-relaxed">
                  Based in Auli &amp; Joshimath, sharing the serenity and trails of the Garhwal Himalayas with travelers from across India.
                </p>
              </div>
            </div>

            {/* Direct Contact Stamp */}
            <div className="absolute -bottom-6 -right-4 sm:-bottom-8 sm:-right-6 bg-bg-main p-4 sm:p-5 rounded-2xl border border-border shadow-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent-dark">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-sans uppercase tracking-widest text-muted block">Direct Contact</span>
                <a
                  href={BUSINESS_INFO.phoneTel}
                  className="font-sans text-xs sm:text-sm font-semibold text-primary hover:text-accent-dark transition-colors"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Copy & 3 Core Values */}
          <div className="lg:col-span-7 lg:pl-4 mt-8 lg:mt-0">
            <span className="text-[11px] font-sans font-semibold tracking-[0.25em] uppercase text-accent-dark block mb-3">
              LOCAL ADVANTAGE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-primary font-normal tracking-tight mb-4 leading-tight">
              The mountains are different <br className="hidden sm:inline" />
              <span className="italic text-primary/80">when explored locally.</span>
            </h2>

            <div className="mb-8">
              <h3 className="font-serif text-xl sm:text-2xl text-primary/90 font-light mb-3">
                Shailesh Panwar — Your Local Guide
              </h3>
              <p className="font-sans text-muted text-base leading-relaxed">
                Explore Auli and its surroundings with local guidance. From
                discovering mountain trails to experiencing winter activities,
                Namaste Auli Adventure brings a local perspective to your Himalayan
                experience. No middlemen, no commercial scripts — just an honest,
                welcoming connection to these peaks.
              </p>
            </div>

            {/* 3 Pillars */}
            <div className="space-y-6 pt-6 border-t border-border">
              {/* Pillar 1 */}
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-full bg-accent/15 flex items-center justify-center shrink-0 mt-0.5">
                  <Compass className="w-4 h-4 text-accent-dark" />
                </div>
                <div>
                  <h4 className="font-sans text-base font-semibold text-primary mb-1">
                    Local Knowledge
                  </h4>
                  <p className="font-sans text-sm text-muted leading-relaxed">
                    Explore the region with guidance from someone familiar with Auli
                    and its surroundings — from weather shifts to hidden mountain vantage points.
                  </p>
                </div>
              </div>

              {/* Pillar 2 */}
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-full bg-accent/15 flex items-center justify-center shrink-0 mt-0.5">
                  <HeartHandshake className="w-4 h-4 text-accent-dark" />
                </div>
                <div>
                  <h4 className="font-sans text-base font-semibold text-primary mb-1">
                    Personal Guidance
                  </h4>
                  <p className="font-sans text-sm text-muted leading-relaxed">
                    Get assistance in choosing experiences suited to your interests,
                    fitness, and travel plans without rigid corporate packages.
                  </p>
                </div>
              </div>

              {/* Pillar 3 */}
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-full bg-accent/15 flex items-center justify-center shrink-0 mt-0.5">
                  <MessageSquare className="w-4 h-4 text-accent-dark" />
                </div>
                <div>
                  <h4 className="font-sans text-base font-semibold text-primary mb-1">
                    Direct Communication
                  </h4>
                  <p className="font-sans text-sm text-muted leading-relaxed">
                    Speak directly with your local guide to discuss activities and
                    plan your visit before you leave home.
                  </p>
                </div>
              </div>
            </div>

            {/* Direct CTA */}
            <div className="mt-10 pt-6 border-t border-border flex flex-wrap items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-primary text-white hover:bg-primary-light font-sans text-xs font-semibold tracking-wider uppercase transition-colors shadow-sm"
              >
                <MessageSquare className="w-4 h-4 text-highlight" />
                <span>Chat with Shailesh</span>
              </a>

              <a
                href={BUSINESS_INFO.phoneTel}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-bg-main border border-border text-primary hover:bg-[#EFEEE7] font-sans text-xs font-semibold tracking-wider uppercase transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-accent" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
