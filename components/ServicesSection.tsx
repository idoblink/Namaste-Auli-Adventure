"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  Compass, 
  MapPin, 
  ArrowUpRight, 
  Check, 
  Tag, 
  Mountain, 
  Snowflake, 
  Truck, 
  ShieldCheck, 
  Sparkles,
  PhoneCall,
  Calendar
} from "lucide-react";
import { 
  TREK_SERVICES, 
  EXPEDITION_SERVICES, 
  SIGHTSEEING_SERVICES, 
  TRAVEL_AGENT_SERVICES, 
  BUSINESS_INFO,
  TrekService
} from "@/lib/data";

type ServiceTab = "treks" | "expeditions" | "sightseeing" | "logistics";

export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState<ServiceTab>("treks");
  const [trekFilter, setTrekFilter] = useState<"all" | "day-trek" | "multi-day-trek" | "high-altitude-expedition">("all");

  const filteredTreks = trekFilter === "all" 
    ? TREK_SERVICES 
    : TREK_SERVICES.filter(t => t.category === trekFilter);

  const getWhatsAppBookingUrl = (serviceName: string, price?: string) => {
    const priceText = price ? ` listed at ${price}` : "";
    const msg = `Hello Shailesh! I found your service "${serviceName}"${priceText} on your website. I would like to check availability and plan this trip with Namaste Auli Adventure.`;
    return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section
      id="services"
      className="py-24 sm:py-32 bg-bg-secondary/40 relative border-b border-border"
      aria-label="Verified Himalayan Services and Guided Treks"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-sans font-semibold tracking-[0.25em] uppercase text-accent-dark mb-3">
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              <span>OFFICIAL SERVICES &amp; TARIFFS</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-primary font-normal tracking-tight">
              Guided Treks &amp; Mountain Services
            </h2>
          </div>
          <p className="mt-4 md:mt-0 font-sans text-muted text-sm sm:text-base max-w-md leading-relaxed">
            All expeditions and local services are operated directly by native guide
            Shailesh Panwar with transparent local pricing and verified route guidance.
          </p>
        </div>

        {/* Master Category Tabs */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 p-1.5 rounded-2xl bg-bg-main border border-border/80 w-fit mb-10 shadow-sm">
          <button
            type="button"
            onClick={() => setActiveTab("treks")}
            className={`px-5 py-2.5 rounded-xl text-xs font-sans font-semibold tracking-wider uppercase transition-all duration-200 flex items-center gap-2 ${
              activeTab === "treks"
                ? "bg-primary text-white shadow-sm"
                : "text-muted hover:text-primary hover:bg-[#EFEEE7]"
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Treks &amp; Packages</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("expeditions")}
            className={`px-5 py-2.5 rounded-xl text-xs font-sans font-semibold tracking-wider uppercase transition-all duration-200 flex items-center gap-2 ${
              activeTab === "expeditions"
                ? "bg-primary text-white shadow-sm"
                : "text-muted hover:text-primary hover:bg-[#EFEEE7]"
            }`}
          >
            <Mountain className="w-3.5 h-3.5" />
            <span>High-Altitude Expeditions</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("sightseeing")}
            className={`px-5 py-2.5 rounded-xl text-xs font-sans font-semibold tracking-wider uppercase transition-all duration-200 flex items-center gap-2 ${
              activeTab === "sightseeing"
                ? "bg-primary text-white shadow-sm"
                : "text-muted hover:text-primary hover:bg-[#EFEEE7]"
            }`}
          >
            <Snowflake className="w-3.5 h-3.5" />
            <span>Skiing &amp; Sightseeing</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("logistics")}
            className={`px-5 py-2.5 rounded-xl text-xs font-sans font-semibold tracking-wider uppercase transition-all duration-200 flex items-center gap-2 ${
              activeTab === "logistics"
                ? "bg-primary text-white shadow-sm"
                : "text-muted hover:text-primary hover:bg-[#EFEEE7]"
            }`}
          >
            <Truck className="w-3.5 h-3.5" />
            <span>Gear &amp; 4x4 Transit</span>
          </button>
        </div>

        {/* TAB 1: TREKS WITH VERIFIED PRICING */}
        {activeTab === "treks" && (
          <div className="animate-in fade-in duration-300">
            {/* Sub-filters for Treks */}
            <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 text-xs font-sans">
              <span className="text-muted text-[11px] uppercase tracking-wider mr-2 font-medium">Filter:</span>
              <button
                type="button"
                onClick={() => setTrekFilter("all")}
                className={`px-3.5 py-1.5 rounded-full border text-xs transition-colors ${
                  trekFilter === "all"
                    ? "bg-accent/20 border-accent-dark text-accent-dark font-medium"
                    : "border-border text-muted hover:text-primary bg-bg-main"
                }`}
              >
                All Treks ({TREK_SERVICES.length})
              </button>
              <button
                type="button"
                onClick={() => setTrekFilter("day-trek")}
                className={`px-3.5 py-1.5 rounded-full border text-xs transition-colors ${
                  trekFilter === "day-trek"
                    ? "bg-accent/20 border-accent-dark text-accent-dark font-medium"
                    : "border-border text-muted hover:text-primary bg-bg-main"
                }`}
              >
                Day Hikes (Auli &amp; Gorson)
              </button>
              <button
                type="button"
                onClick={() => setTrekFilter("multi-day-trek")}
                className={`px-3.5 py-1.5 rounded-full border text-xs transition-colors ${
                  trekFilter === "multi-day-trek"
                    ? "bg-accent/20 border-accent-dark text-accent-dark font-medium"
                    : "border-border text-muted hover:text-primary bg-bg-main"
                }`}
              >
                Multi-Day Classic Treks
              </button>
              <button
                type="button"
                onClick={() => setTrekFilter("high-altitude-expedition")}
                className={`px-3.5 py-1.5 rounded-full border text-xs transition-colors ${
                  trekFilter === "high-altitude-expedition"
                    ? "bg-accent/20 border-accent-dark text-accent-dark font-medium"
                    : "border-border text-muted hover:text-primary bg-bg-main"
                }`}
              >
                Glacial &amp; High Passes (4,000m+)
              </button>
            </div>

            {/* Trek Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredTreks.map((trek) => (
                <div
                  key={trek.id}
                  className="bg-bg-main rounded-2xl border border-border overflow-hidden shadow-[0_4px_20px_rgba(36,53,45,0.03)] hover:shadow-[0_12px_35px_rgba(36,53,45,0.08)] transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Image Thumbnail with High-Res Crisp display */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-bg-secondary image-zoom-container">
                      <Image
                        src={trek.image}
                        alt={trek.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover"
                        priority={trek.featured}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      
                      {/* Altitude & Category Badge */}
                      <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                        {trek.altitude && (
                          <span className="px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md text-white text-[10px] font-sans font-medium tracking-wider uppercase">
                            {trek.altitude}
                          </span>
                        )}
                        {trek.featured && (
                          <span className="px-2.5 py-1 rounded-full bg-accent text-white text-[10px] font-sans font-semibold tracking-wider uppercase">
                            Popular
                          </span>
                        )}
                      </div>

                      {/* Official Verified Price Tag */}
                      <div className="absolute bottom-3.5 right-3.5 px-3 py-1.5 rounded-xl bg-white/95 backdrop-blur-md text-primary font-sans font-bold text-xs tracking-wide shadow-md">
                        {trek.price}
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-5 sm:p-6">
                      <h3 className="font-serif text-xl sm:text-2xl text-primary font-normal leading-tight mb-2 group-hover:text-accent-dark transition-colors">
                        {trek.name}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-muted leading-relaxed mb-4">
                        {trek.description}
                      </p>

                      <ul className="space-y-1.5 pt-2 border-t border-border/80">
                        {trek.highlights.map((h) => (
                          <li key={h} className="flex items-center gap-2 text-xs font-sans text-primary/80">
                            <Check className="w-3.5 h-3.5 text-accent shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Card Action */}
                  <div className="p-5 sm:p-6 pt-0">
                    <a
                      href={getWhatsAppBookingUrl(trek.name, trek.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-between px-4 py-3 rounded-xl bg-bg-secondary hover:bg-primary hover:text-white border border-border text-primary font-sans text-xs font-semibold tracking-wider uppercase transition-all duration-300 group/btn"
                    >
                      <span>Inquire / Book This Trek</span>
                      <ArrowUpRight className="w-4 h-4 text-muted group-hover/btn:text-white group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: HIGH-ALTITUDE EXPEDITIONS */}
        {activeTab === "expeditions" && (
          <div className="animate-in fade-in duration-300">
            <div className="bg-bg-main rounded-2xl border border-border p-6 sm:p-8 mb-8 shadow-sm">
              <div className="max-w-2xl mb-6">
                <h3 className="font-serif text-2xl sm:text-3xl text-primary font-normal mb-2">
                  Remote Himalayan Lake &amp; Ridge Expeditions
                </h3>
                <p className="font-sans text-sm text-muted leading-relaxed">
                  These specialized expeditions are led with comprehensive camp equipment,
                  mule support, local porter logistics, and high-altitude safety management.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                {EXPEDITION_SERVICES.map((exp) => (
                  <div
                    key={exp.id}
                    className="p-5 rounded-xl bg-bg-secondary/60 border border-border hover:border-accent/60 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] uppercase tracking-widest font-sans font-semibold text-accent-dark">
                          ALTITUDE {exp.altitude}
                        </span>
                        <span className="text-[10px] text-muted font-sans font-medium">Garhwal Expedition</span>
                      </div>
                      <h4 className="font-serif text-lg sm:text-xl text-primary font-normal mb-2">
                        {exp.name}
                      </h4>
                      <p className="font-sans text-xs text-muted leading-relaxed mb-3">
                        {exp.description}
                      </p>
                      <div className="flex items-center gap-1.5 text-[11px] font-sans text-primary/80 mb-4">
                        <MapPin className="w-3 h-3 text-accent shrink-0" />
                        <span>Route: {exp.route}</span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-border/80">
                      <a
                        href={getWhatsAppBookingUrl(exp.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold tracking-wider uppercase text-primary hover:text-accent-dark transition-colors"
                      >
                        <span>Discuss Expedition Plan</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SKIING & SIGHTSEEING */}
        {activeTab === "sightseeing" && (
          <div className="animate-in fade-in duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {SIGHTSEEING_SERVICES.map((srv) => (
                <div
                  key={srv.id}
                  className="bg-bg-main rounded-2xl border border-border overflow-hidden shadow-sm flex flex-col justify-between group hover:shadow-md transition-shadow"
                >
                  <div>
                    <div className="relative aspect-[16/9] overflow-hidden bg-bg-secondary image-zoom-container">
                      <Image
                        src={srv.image}
                        alt={srv.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3 text-white text-xs font-sans tracking-widest uppercase">
                        {srv.category === "skiing" ? "Winter Slopes" : "Local Sightseeing"}
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="font-serif text-2xl text-primary font-normal mb-2">
                        {srv.name}
                      </h3>
                      <p className="font-sans text-sm text-muted leading-relaxed mb-4">
                        {srv.description}
                      </p>

                      <ul className="space-y-1.5">
                        {srv.highlights.map((h) => (
                          <li key={h} className="flex items-center gap-2 text-xs font-sans text-primary/80">
                            <Check className="w-3.5 h-3.5 text-accent shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <a
                      href={getWhatsAppBookingUrl(srv.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-between px-5 py-3 rounded-xl bg-bg-secondary hover:bg-primary hover:text-white border border-border text-primary font-sans text-xs font-semibold tracking-wider uppercase transition-colors"
                    >
                      <span>Inquire / Book Service</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: GEAR & 4X4 TRANSIT LOGISTICS */}
        {activeTab === "logistics" && (
          <div className="animate-in fade-in duration-300">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {TRAVEL_AGENT_SERVICES.map((srv) => (
                <div
                  key={srv.id}
                  className="bg-bg-main rounded-2xl border border-border p-6 sm:p-7 shadow-sm flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center text-accent-dark mb-4">
                      {srv.id === "permits" ? (
                        <ShieldCheck className="w-5 h-5" />
                      ) : srv.id === "transit-4x4" ? (
                        <Truck className="w-5 h-5" />
                      ) : (
                        <Compass className="w-5 h-5" />
                      )}
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl text-primary font-normal mb-3">
                      {srv.name}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-muted leading-relaxed mb-6">
                      {srv.description}
                    </p>

                    <ul className="space-y-2 mb-6">
                      {srv.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-xs font-sans text-primary/80">
                          <Check className="w-3.5 h-3.5 text-accent shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={getWhatsAppBookingUrl(srv.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between pt-4 border-t border-border text-xs font-sans font-semibold tracking-wider uppercase text-primary hover:text-accent-dark transition-colors"
                  >
                    <span>Request Assistance</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
