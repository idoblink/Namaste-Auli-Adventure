import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import IntroSection from "@/components/IntroSection";
import ServicesSection from "@/components/ServicesSection";
import Experiences from "@/components/Experiences";
import Destinations from "@/components/Destinations";
import GuideSection from "@/components/GuideSection";
import Gallery from "@/components/Gallery";
import SeasonalSection from "@/components/SeasonalSection";
import InstagramSection from "@/components/InstagramSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-bg-main text-primary">
      {/* 01 Navigation */}
      <Navbar />

      {/* 02 Hero Experience with 4K Sharp Himalayan Photography */}
      <Hero />

      {/* 03 Introduction / Brand Story */}
      <IntroSection />

      {/* 04 Official Services & Guided Treks (Verified Listing & Pricing) */}
      <ServicesSection />

      {/* 05 Adventure Experiences (Trekking, Skiing, Sightseeing) */}
      <Experiences />

      {/* 06 Featured Destinations (Auli, Gorson Bugyal, Kuari Pass, Joshimath) */}
      <Destinations />

      {/* 07 Why Travel with a Local Guide? (Shailesh Panwar) */}
      <GuideSection />

      {/* 08 Photo Gallery & Lightbox */}
      <Gallery />

      {/* 09 Seasonal Experiences (Winter vs Trail Seasons) */}
      <SeasonalSection />

      {/* 10 Instagram Integration */}
      <InstagramSection />

      {/* 11 Contact and Booking with WhatsApp Generator */}
      <ContactSection />

      {/* 12 Footer */}
      <Footer />
    </main>
  );
}
