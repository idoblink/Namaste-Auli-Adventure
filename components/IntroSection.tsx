"use client";

import React from "react";
import Image from "next/image";
import { Compass, Mountain, MapPin } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/data";

export default function IntroSection() {
  return (
    <section
      id="intro"
      className="py-24 sm:py-32 lg:py-36 bg-bg-main relative overflow-hidden"
      aria-label="The Spirit of Auli"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20 lg:mb-24">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="inline-block text-[11px] font-sans font-semibold tracking-[0.26em] uppercase text-accent-dark mb-4">
                THE SPIRIT OF AULI
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-primary font-normal leading-[1.14] tracking-tight mb-8">
                Not just a destination. <br />
                <span className="italic text-primary/80">A mountain experience.</span>
              </h2>
            </div>

            <div className="pt-4 border-t border-border">
              <div className="flex items-center gap-4 text-xs font-sans tracking-widest uppercase text-muted">
                <span>ESTABLISHED IN AULI</span>
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span>CHAMOLI DISTRICT</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-6">
            <p className="font-serif text-xl sm:text-2xl text-primary/90 font-light leading-relaxed mb-6">
              Some places are best experienced slowly. Auli is one of them. From
              peaceful Himalayan landscapes to the excitement of snow-covered slopes,
              every journey offers something different.
            </p>
            <p className="font-sans text-muted text-base sm:text-lg leading-relaxed mb-8">
              At Namaste Auli Adventure, we help you explore these mountains through
              local guidance, outdoor experiences, and a genuine connection with
              the region. Led by native guide Shailesh Panwar, we offer thoughtful,
              unhurried guidance so you can take in the true stillness and majesty
              of the Garhwal Himalayas.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-border">
              <div className="flex items-start gap-3">
                <Mountain className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-sans font-semibold text-sm text-primary">Native Knowledge</h3>
                  <p className="font-sans text-xs text-muted mt-1 leading-normal">
                    Familiar with every ridge, weather pattern, and meadow trail in Auli and Joshimath.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Compass className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-sans font-semibold text-sm text-primary">Authentic Experiences</h3>
                  <p className="font-sans text-xs text-muted mt-1 leading-normal">
                    Personalized mountain trips with real local guides and transparent tariffs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Asymmetric Image Composition with Crystal-Clear High-Res Photography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* Main Large Editorial Image (High-Res 2000px Kuari Pass & Auli Ridges) */}
          <div className="lg:col-span-8 relative">
            <div className="relative aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden shadow-[0_12px_40px_rgba(36,53,45,0.06)] bg-bg-secondary group">
              <Image
                src="/images/kuari-pass-hires.jpg"
                alt="High-resolution panorama of the Garhwal Himalayan peaks from Kuari Pass"
                fill
                quality={90}
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-85" />
              
              <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6 flex items-end justify-between text-white text-xs">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] font-sans font-medium text-highlight block mb-1">
                    Panoramic Mountain Trail
                  </span>
                  <p className="font-serif text-base sm:text-lg font-normal">
                    The Great Himalayan Horizon above Auli &amp; Kuari Pass
                  </p>
                </div>
                <span className="hidden sm:inline-block text-[11px] font-sans tracking-widest text-white/80">
                  AULI · ELEVATION 3,876M
                </span>
              </div>
            </div>
          </div>

          {/* Secondary Editorial Authentic Proof Image */}
          <div className="lg:col-span-4 relative mt-4 lg:mt-0">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(36,53,45,0.05)] bg-bg-secondary group border border-border">
              <Image
                src="/images/mountain-group-trek.webp"
                alt="Namaste Auli Adventure actual group trekking on the ridge"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="text-[10px] uppercase tracking-[0.2em] font-sans font-medium text-highlight block mb-1">
                  Authentic Group Tour
                </span>
                <p className="font-serif text-base font-normal">
                  Trekkers on the Gorson Bugyal trail with Shailesh Panwar
                </p>
              </div>
            </div>

            {/* Editorial Quote Plaque */}
            <div className="mt-4 p-5 rounded-xl bg-bg-secondary border border-border">
              <p className="font-serif italic text-sm text-primary leading-relaxed">
                &ldquo;The Himalayas don&apos;t need to be rushed. They need to be felt, step by step, with someone who calls them home.&rdquo;
              </p>
              <div className="mt-2 text-[10px] tracking-wider uppercase font-sans font-medium text-muted">
                — {BUSINESS_INFO.guide}, Local Guide
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
