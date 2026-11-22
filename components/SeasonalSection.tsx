"use client";

import React from "react";
import Image from "next/image";
import { Snowflake, SunMedium, CloudSun, AlertCircle, ArrowUpRight } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/data";

export default function SeasonalSection() {
  const getWhatsAppSeasonInquiry = (season: string) => {
    const text = `Hello Shailesh! I'm planning a trip during the ${season} in Auli. Could you tell me about the trail and weather conditions?`;
    return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section
      className="py-24 sm:py-32 bg-bg-secondary/60 relative border-t border-border"
      aria-label="Seasonal Experiences"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <span className="text-[11px] font-sans font-semibold tracking-[0.25em] uppercase text-accent-dark block mb-3">
            HIMALAYAN CALENDAR
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-primary font-normal tracking-tight mb-4">
            Different seasons. Different adventures.
          </h2>
          <p className="font-sans text-muted text-base sm:text-lg leading-relaxed">
            The mood of the Garhwal Himalayas transforms with the turning of the sun.
            From snow-bound winter slopes to lush green alpine meadows, plan your visit
            around what moves you most.
          </p>
        </div>

        {/* Two Main Visual Blocks */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Block 1: Winter — The Snow Season */}
          <div className="flex flex-col justify-between bg-bg-main rounded-2xl border border-border p-6 sm:p-8 shadow-[0_4px_25px_rgba(36,53,45,0.03)] group">
            <div>
              {/* Badge & Season Title */}
              <div className="flex items-center justify-between pb-5 border-b border-border mb-6">
                <div className="flex items-center gap-2 text-accent-dark text-xs font-sans font-semibold tracking-widest uppercase">
                  <Snowflake className="w-4 h-4 text-accent" />
                  <span>WINTER</span>
                </div>
                <span className="text-xs font-sans text-muted tracking-wider uppercase">
                  The Snow Season (Dec – Feb)
                </span>
              </div>

              {/* Crisp High-Res Visual Card */}
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-bg-secondary mb-6 image-zoom-container">
                <Image
                  src="/images/auli-slopes-skiing-hires.jpg"
                  alt="Winter snow skiing slopes in Auli, Garhwal Himalayas"
                  fill
                  quality={88}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-white text-[10px] font-sans tracking-widest uppercase">
                  Natural Snow Slopes &amp; Chairlift No. 8
                </div>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl text-primary font-normal mb-3">
                Crisp Powders &amp; Winter Trails
              </h3>
              <p className="font-sans text-muted text-sm sm:text-base leading-relaxed mb-6">
                Auli transforms into a winter sanctuary as deep snowfall blankets
                the slopes and pine forests. Experience downhill skiing, snow walks,
                and crisp mountain air under piercing blue winter skies.
              </p>

              {/* Highlights */}
              <ul className="space-y-2 mb-6 text-xs sm:text-sm font-sans text-primary/85">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>Auli Skiing &amp; Snowboarding Guiding via Chairlift No. 8</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>Gorson Bugyal Snow Hike (₹2,000 INR)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>Winter gear rentals &amp; 4x4 mountain snow transit from Joshimath</span>
                </li>
              </ul>

              {/* Important Weather Consideration Note */}
              <div className="p-3.5 rounded-xl bg-bg-secondary border border-border text-xs font-sans text-muted flex items-start gap-2.5 mb-6">
                <AlertCircle className="w-4 h-4 text-accent-dark shrink-0 mt-0.5" />
                <p>
                  <strong className="text-primary font-medium">Please note:</strong> Skiing
                  opportunities depend directly on actual snowfall volume and mountain weather conditions.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-border flex items-center justify-between">
              <span className="text-xs text-muted font-sans">Winter Planning</span>
              <a
                href={getWhatsAppSeasonInquiry("Winter Snow & Skiing Season")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-sans font-semibold tracking-wider uppercase text-primary hover:text-accent-dark transition-colors"
              >
                <span>Inquire Winter Dates</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Block 2: Other Seasons — The Trail Season */}
          <div className="flex flex-col justify-between bg-bg-main rounded-2xl border border-border p-6 sm:p-8 shadow-[0_4px_25px_rgba(36,53,45,0.03)] group">
            <div>
              {/* Badge & Season Title */}
              <div className="flex items-center justify-between pb-5 border-b border-border mb-6">
                <div className="flex items-center gap-2 text-accent-dark text-xs font-sans font-semibold tracking-widest uppercase">
                  <SunMedium className="w-4 h-4 text-highlight" />
                  <span>SPRING · SUMMER · AUTUMN</span>
                </div>
                <span className="text-xs font-sans text-muted tracking-wider uppercase">
                  The Trail Season (Mar – Nov)
                </span>
              </div>

              {/* Crisp High-Res Visual Card */}
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-bg-secondary mb-6 image-zoom-container">
                <Image
                  src="/images/gorson-bugyal-meadow-hires.jpg"
                  alt="Expansive alpine meadows of Gorson Bugyal during trail season"
                  fill
                  quality={88}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-white text-[10px] font-sans tracking-widest uppercase">
                  Lush Alpine Meadows &amp; Passes
                </div>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl text-primary font-normal mb-3">
                Lush Meadows &amp; Clear Ridges
              </h3>
              <p className="font-sans text-muted text-sm sm:text-base leading-relaxed mb-6">
                As the snow recedes, the alpine meadows (bugyals) awaken in vivid green.
                These seasons offer comfortable temperatures for trekking, camping,
                and discovering panoramic horizons of Nanda Devi, Kamet, and Dunagiri.
              </p>

              {/* Highlights */}
              <ul className="space-y-2 mb-6 text-xs sm:text-sm font-sans text-primary/85">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>Kuari Pass Trek (₹13,569 INR) &amp; Valley of Flowers (₹15,999 INR)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>Satopanth Tal Glacial Trek (₹20,000 INR) &amp; Bagini Glacier</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>Tapovan Natural Hot Springs &amp; Nanda Devi Biosphere Sightseeing</span>
                </li>
              </ul>

              {/* Season Guide Note */}
              <div className="p-3.5 rounded-xl bg-bg-secondary border border-border text-xs font-sans text-muted flex items-start gap-2.5 mb-6">
                <CloudSun className="w-4 h-4 text-accent-dark shrink-0 mt-0.5" />
                <p>
                  <strong className="text-primary font-medium">Mountain Advice:</strong> Trail
                  conditions vary month to month. Shailesh will suggest the best trails for your visit.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-border flex items-center justify-between">
              <span className="text-xs text-muted font-sans">Trail Planning</span>
              <a
                href={getWhatsAppSeasonInquiry("Trekking & Trail Season")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-sans font-semibold tracking-wider uppercase text-primary hover:text-accent-dark transition-colors"
              >
                <span>Inquire Trail Dates</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
