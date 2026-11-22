"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Compass, Snowflake, MapPin } from "lucide-react";
import { EXPERIENCES, BUSINESS_INFO } from "@/lib/data";

export default function Experiences() {
  const trekking = EXPERIENCES[0];
  const skiing = EXPERIENCES[1];
  const sightseeing = EXPERIENCES[2];

  const getWhatsAppInquiry = (experienceTitle: string) => {
    const text = `Hello Shailesh! I am interested in booking the "${experienceTitle}" experience with Namaste Auli Adventure. Could you share more details?`;
    return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section
      id="experiences"
      className="py-24 sm:py-32 bg-bg-secondary/60 relative border-y border-border"
      aria-label="Adventure Experiences"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20">
          <div>
            <span className="text-[11px] font-sans font-semibold tracking-[0.25em] uppercase text-accent-dark block mb-3">
              WHAT WE DO
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-primary font-normal tracking-tight">
              Curated Himalayan Experiences
            </h2>
          </div>
          <p className="mt-4 md:mt-0 font-sans text-muted text-sm sm:text-base max-w-md leading-relaxed">
            Crafted for travelers who seek authentic mountain encounters — whether
            traversing summer alpine meadows or skiing down winter slopes.
          </p>
        </div>

        {/* Editorial Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Card 01: Featured Large Card (Trekking) - 7 Columns */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-bg-main rounded-2xl border border-border p-6 sm:p-8 lg:p-10 shadow-[0_4px_25px_rgba(36,53,45,0.03)] group transition-all duration-300 hover:shadow-[0_10px_35px_rgba(36,53,45,0.07)]">
            <div>
              {/* Category & Tag */}
              <div className="flex items-center justify-between pb-6 border-b border-border mb-6">
                <span className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-muted">
                  EXPERIENCE {trekking.number} · {trekking.category}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/15 text-accent-dark text-[11px] font-sans font-medium tracking-wide">
                  <Compass className="w-3 h-3" />
                  {trekking.highlightTag}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-primary font-normal mb-4 leading-tight">
                {trekking.title}
              </h3>
              <p className="font-sans text-muted text-base leading-relaxed mb-6">
                {trekking.description}
              </p>

              {/* Feature Highlights */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 pt-2">
                {trekking.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2.5 text-xs sm:text-sm font-sans text-primary/90">
                    <span className="w-4 h-4 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 text-accent-dark" />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Immersive Photo with subtle zoom (High-Res 2000px Kuari Pass image) */}
            <div className="mt-4">
              <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-bg-secondary mb-6 image-zoom-container">
                <Image
                  src={trekking.image}
                  alt="Trekking in the Himalayas with Namaste Auli Adventure"
                  fill
                  quality={88}
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-white text-[10px] font-sans tracking-widest uppercase">
                  Gorson Bugyal &amp; Kuari Pass
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <span className="text-xs font-sans text-muted">Guided by Shailesh Panwar</span>
                <a
                  href={getWhatsAppInquiry("Trekking in Auli & Gorson Bugyal")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-white hover:bg-primary-light font-sans text-xs font-medium tracking-wider uppercase transition-colors"
                >
                  <span>{trekking.ctaText}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: 2 Stacked Supporting Cards - 5 Columns */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            {/* Card 02: Skiing */}
            <div className="bg-bg-main rounded-2xl border border-border p-6 sm:p-7 shadow-[0_4px_20px_rgba(36,53,45,0.03)] group transition-all duration-300 hover:shadow-[0_10px_35px_rgba(36,53,45,0.07)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-border mb-4">
                  <span className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-muted">
                    EXPERIENCE {skiing.number} · {skiing.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-highlight/20 text-[#8B7853] text-[10px] font-sans font-medium tracking-wide">
                    <Snowflake className="w-2.5 h-2.5" />
                    {skiing.highlightTag}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center mb-4">
                  <div className="sm:col-span-7">
                    <h3 className="font-serif text-xl sm:text-2xl text-primary font-normal mb-2 leading-snug">
                      {skiing.title}
                    </h3>
                    <p className="font-sans text-muted text-xs sm:text-sm leading-relaxed mb-3">
                      {skiing.description}
                    </p>
                  </div>
                  <div className="sm:col-span-5">
                    <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-bg-secondary image-zoom-container">
                      <Image
                        src={skiing.image}
                        alt="Auli ski slopes in winter"
                        fill
                        quality={88}
                        sizes="(max-width: 1024px) 100vw, 25vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>

                <ul className="grid grid-cols-1 gap-2 mb-4">
                  {skiing.features.slice(0, 3).map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-xs font-sans text-primary/80">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-border flex items-center justify-between">
                <span className="text-[11px] text-muted italic">Chairlift No. 8 access</span>
                <a
                  href={getWhatsAppInquiry("Snow Skiing in Auli")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold tracking-wider uppercase text-primary hover:text-accent-dark transition-colors"
                >
                  <span>{skiing.ctaText}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Card 03: Sightseeing & Local Tours */}
            <div className="bg-bg-main rounded-2xl border border-border p-6 sm:p-7 shadow-[0_4px_20px_rgba(36,53,45,0.03)] group transition-all duration-300 hover:shadow-[0_10px_35px_rgba(36,53,45,0.07)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-border mb-4">
                  <span className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-muted">
                    EXPERIENCE {sightseeing.number} · {sightseeing.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-accent/15 text-accent-dark text-[10px] font-sans font-medium tracking-wide">
                    <MapPin className="w-2.5 h-2.5" />
                    {sightseeing.highlightTag}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center mb-4">
                  <div className="sm:col-span-7">
                    <h3 className="font-serif text-xl sm:text-2xl text-primary font-normal mb-2 leading-snug">
                      {sightseeing.title}
                    </h3>
                    <p className="font-sans text-muted text-xs sm:text-sm leading-relaxed mb-3">
                      {sightseeing.description}
                    </p>
                  </div>
                  <div className="sm:col-span-5">
                    <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-bg-secondary image-zoom-container">
                      <Image
                        src={sightseeing.image}
                        alt="Auli chairlift ropeway and mountain view"
                        fill
                        sizes="(max-width: 1024px) 100vw, 25vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>

                <ul className="grid grid-cols-1 gap-2 mb-4">
                  {sightseeing.features.slice(0, 3).map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-xs font-sans text-primary/80">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-border flex items-center justify-between">
                <span className="text-[11px] text-muted">Auli &amp; Joshimath Valley</span>
                <a
                  href={getWhatsAppInquiry("Sightseeing & Local Tours in Auli & Joshimath")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold tracking-wider uppercase text-primary hover:text-accent-dark transition-colors"
                >
                  <span>{sightseeing.ctaText}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
