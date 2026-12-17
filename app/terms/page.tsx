import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BUSINESS_INFO } from "@/lib/data";

export const metadata: Metadata = {
  title: "Terms & Cancellation Policy | Namaste Auli Adventure",
  description:
    "Booking terms, weather advisories, and cancellation guidelines for guided treks, skiing, and tours with Namaste Auli Adventure in Auli, Uttarakhand.",
  alternates: {
    canonical: "https://namaste-auli-adventure.vercel.app/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-bg-main text-primary flex flex-col">
      <Navbar />

      <main className="flex-1 pt-32 pb-20 sm:pt-36 sm:pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-sans font-semibold tracking-wider uppercase text-muted hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>

          <span className="text-[11px] font-sans font-semibold tracking-[0.25em] uppercase text-accent-dark block mb-3">
            GUIDING TERMS &amp; BOOKINGS
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-primary font-normal tracking-tight mb-4">
            Terms &amp; Cancellation Policy
          </h1>
          <p className="text-xs font-sans text-muted mb-10 pb-6 border-b border-border">
            Namaste Auli Adventure · Guide: {BUSINESS_INFO.guide}
          </p>

          <div className="space-y-8 font-sans text-sm sm:text-base text-primary/90 leading-relaxed">
            <section>
              <h2 className="font-serif text-2xl text-primary font-normal mb-2">
                1. Bookings &amp; Confirmation
              </h2>
              <p className="text-muted">
                All treks, winter skiing sessions, sightseeing tours, gear rentals, and 4x4
                transit bookings are confirmed directly with {BUSINESS_INFO.guide} via phone,
                WhatsApp, or email after discussing group size, route readiness, and dates.
                Exact inclusions, meeting points in Joshimath or Auli, and advance deposit
                terms are shared in writing prior to confirmation.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-primary font-normal mb-2">
                2. Weather, Snowfall &amp; Mountain Safety
              </h2>
              <p className="text-muted">
                Himalayan activities—especially snow skiing in Auli and high-altitude trails
                such as Kuari Pass, Gorson Bugyal, Satopanth Tal, and Valley of Flowers—depend
                on live weather, snowfall, road access, and forest department advisories. For
                your safety, routes or schedules may be adjusted if mountain conditions require it.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-primary font-normal mb-2">
                3. Cancellations &amp; Rescheduling
              </h2>
              <p className="text-muted">
                If your travel plans change, please notify us as early as possible by phone at{" "}
                <a href={BUSINESS_INFO.phoneTel} className="text-primary underline underline-offset-2">
                  {BUSINESS_INFO.phoneDisplay}
                </a>{" "}
                or email{" "}
                <a href={BUSINESS_INFO.emailMailto} className="text-primary underline underline-offset-2">
                  {BUSINESS_INFO.email}
                </a>
                . Where possible, bookings can be rescheduled to alternate dates subject to
                guide and permit availability. Any non-refundable third-party costs already
                incurred (such as forest entry permits or pre-arranged logistics) are settled
                transparently at actual cost.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-primary font-normal mb-2">
                4. Participant Responsibility
              </h2>
              <p className="text-muted">
                Participants are requested to share accurate fitness levels and any medical
                considerations before embarking on high-altitude treks, and to follow guide
                instructions and Leave No Trace mountain practices throughout the trip.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
