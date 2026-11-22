"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { Maximize2, MapPin } from "lucide-react";
import { GALLERY_ITEMS, GalleryItem } from "@/lib/data";
import Lightbox from "./Lightbox";

type FilterKey = "all" | "landscapes" | "skiing" | "trekking" | "culture";

interface FilterOption {
  key: FilterKey;
  label: string;
}

const FILTERS: FilterOption[] = [
  { key: "all", label: "All Photographs" },
  { key: "landscapes", label: "Peaks & Landscapes" },
  { key: "skiing", label: "Skiing & Snow" },
  { key: "trekking", label: "Treks & Trails" },
  { key: "culture", label: "Travelers & Moments" },
];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === "all") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const handleOpenLightbox = (item: GalleryItem) => {
    const index = filteredItems.findIndex((i) => i.id === item.id);
    if (index !== -1) {
      setLightboxIndex(index);
    }
  };

  return (
    <section
      id="gallery"
      className="py-24 sm:py-32 bg-bg-main relative"
      aria-label="Photo Gallery"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16">
          <div>
            <span className="text-[11px] font-sans font-semibold tracking-[0.25em] uppercase text-accent-dark block mb-3">
              VISUAL JOURNAL
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-primary font-normal tracking-tight">
              A glimpse into the mountains.
            </h2>
          </div>
          <p className="mt-4 md:mt-0 font-sans text-muted text-sm sm:text-base max-w-md leading-relaxed">
            Moments, landscapes, and experiences from Auli. Unfiltered Himalayan
            light, deep snow, and memories with travelers on the ridge.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-10 pb-4 border-b border-border/80">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setActiveFilter(f.key)}
              className={`px-4 py-2 rounded-full text-xs font-sans font-medium tracking-wider uppercase transition-all duration-200 ${
                activeFilter === f.key
                  ? "bg-primary text-white shadow-sm"
                  : "bg-bg-secondary text-muted hover:text-primary hover:bg-[#E5E4DC]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Asymmetric Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item, index) => {
            // Give varied aspect ratios for an editorial layout feel
            const isWide = index % 5 === 1;
            const isTall = index % 5 === 2 || index % 5 === 4;

            return (
              <div
                key={item.id}
                onClick={() => handleOpenLightbox(item)}
                className={`relative group cursor-pointer overflow-hidden rounded-2xl bg-bg-secondary border border-border shadow-[0_4px_20px_rgba(36,53,45,0.03)] transition-all duration-500 hover:shadow-[0_12px_35px_rgba(36,53,45,0.09)] ${
                  isWide
                    ? "sm:col-span-2 aspect-[16/9]"
                    : isTall
                    ? "aspect-[3/4]"
                    : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />

                {/* Hover Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5 sm:p-6" />

                {/* Corner Expand Indicator */}
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <Maximize2 className="w-4 h-4" />
                </div>

                {/* Overlaid Caption */}
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-white translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-sans font-medium tracking-[0.2em] uppercase text-highlight mb-1">
                    <MapPin className="w-3 h-3 text-accent" />
                    <span>{item.location}</span>
                  </div>
                  <h3 className="font-serif text-lg sm:text-xl font-normal leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-white/80 font-sans mt-1 line-clamp-1">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Gallery Footer Note */}
        <div className="mt-12 text-center text-xs font-sans text-muted tracking-wide">
          <span>All photographs are authentic captures from Namaste Auli Adventure activities and local Himalayan trails.</span>
        </div>
      </div>

      {/* Lightbox Modal */}
      <Lightbox
        items={filteredItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(newIdx) => setLightboxIndex(newIdx)}
      />
    </section>
  );
}
