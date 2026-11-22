"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Compass } from "lucide-react";
import { DESTINATIONS, BUSINESS_INFO } from "@/lib/data";

export default function Destinations() {
  const [activeTab, setActiveTab] = useState(0);

  const getWhatsAppInquiry = (destName: string) => {
    const text = `Hello Shailesh! I want to explore ${destName} with Namaste Auli Adventure. Could you guide me on the best way to plan this?`;
    return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section
      id="destinations"
      className="py-24 sm:py-32 bg-bg-main relative"
      aria-label="Featured Himalayan Destinations"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <span className="text-[11px] font-sans font-semibold tracking-[0.25em] uppercase text-accent-dark block mb-3">
            HIMALAYAN DESTINATIONS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-primary font-normal tracking-tight mb-4">
            Explore the landscapes of Auli.
          </h2>
          <p className="font-sans text-muted text-base sm:text-lg leading-relaxed">
            Every trail reveals a different side of the Himalayas. Discover the
            places that define the beauty, character, and tranquility of our home.
          </p>
        </div>

        {/* Editorial Destination Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {DESTINATIONS.map((dest, index) => (
            <div
              key={dest.id}
              className="flex flex-col bg-bg-secondary rounded-2xl overflow-hidden border border-border group transition-all duration-300 hover:shadow-[0_12px_30px_rgba(36,53,45,0.06)] hover:-translate-y-1"
            >
              {/* Destination Image */}
              <div className="relative aspect-[4/5] overflow-hidden bg-bg-main image-zoom-container">
                <Image
                  src={dest.image}
                  alt={`${dest.name} - ${dest.descriptor}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                
                {/* Index tag */}
                <div className="absolute top-4 left-4 text-white/90 text-[10px] font-sans font-semibold tracking-widest uppercase bg-black/30 backdrop-blur-md px-2.5 py-1 rounded-full">
                  0{index + 1}
                </div>

                {/* Overlaid Title on Mobile/Hover */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-sans font-medium tracking-[0.2em] uppercase text-highlight block mb-1">
                    {dest.descriptor}
                  </span>
                  <h3 className="font-serif text-2xl font-normal leading-tight">
                    {dest.name}
                  </h3>
                </div>
              </div>

              {/* Destination Details */}
              <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 bg-bg-secondary">
                <div>
                  <p className="font-sans text-xs sm:text-sm text-muted leading-relaxed mb-4">
                    {dest.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {dest.highlights.map((h) => (
                      <span
                        key={h}
                        className="text-[10px] font-sans px-2.5 py-0.5 rounded-full bg-bg-main border border-border/80 text-primary/80"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={getWhatsAppInquiry(dest.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full pt-4 border-t border-border/80 text-xs font-sans font-semibold tracking-wider uppercase text-primary group-hover:text-accent-dark transition-colors"
                >
                  <span>Plan Visit</span>
                  <span className="w-6 h-6 rounded-full bg-bg-main border border-border flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
