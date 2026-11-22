"use client";

import React from "react";
import Image from "next/image";
import { Instagram, ArrowUpRight } from "lucide-react";
import { INSTAGRAM_POSTS, BUSINESS_INFO } from "@/lib/data";

export default function InstagramSection() {
  return (
    <section
      className="py-24 sm:py-32 bg-bg-main relative"
      aria-label="Instagram Stories & Social Feed"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16">
          <div>
            <span className="text-[11px] font-sans font-semibold tracking-[0.25em] uppercase text-accent-dark block mb-3">
              COMMUNITY &amp; STORIES
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-primary font-normal tracking-tight">
              Follow the mountain stories.
            </h2>
          </div>

          <div className="mt-4 md:mt-0">
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-bg-secondary hover:bg-[#E5E4DC] border border-border text-primary font-sans text-xs font-semibold tracking-wider uppercase transition-all duration-300 shadow-sm"
            >
              <Instagram className="w-4 h-4 text-accent" />
              <span>Follow {BUSINESS_INFO.instagramHandle}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-muted" />
            </a>
          </div>
        </div>

        {/* Visual Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-2xl overflow-hidden bg-bg-secondary border border-border shadow-[0_2px_15px_rgba(36,53,45,0.03)] hover:shadow-[0_8px_30px_rgba(36,53,45,0.08)] transition-all duration-500"
            >
              <Image
                src={post.image}
                alt={post.caption}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Hover Darkening Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 sm:p-5 text-white">
                <div className="flex justify-end">
                  <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                    <Instagram className="w-4 h-4" />
                  </span>
                </div>

                <div>
                  <p className="font-sans text-xs text-white/90 line-clamp-3 leading-relaxed mb-2">
                    {post.caption}
                  </p>
                  <span className="text-[10px] tracking-wider uppercase font-sans font-semibold text-highlight">
                    View on Instagram →
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
