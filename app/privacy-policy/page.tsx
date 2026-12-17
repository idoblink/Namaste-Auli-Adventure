import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BUSINESS_INFO } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy | Namaste Auli Adventure",
  description:
    "Privacy Policy for Namaste Auli Adventure — how inquiry information is handled when you contact Shailesh Panwar in Auli, Uttarakhand.",
  alternates: {
    canonical: "https://namaste-auli-adventure.vercel.app/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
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
            TRUST &amp; TRANSPARENCY
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-primary font-normal tracking-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-xs font-sans text-muted mb-10 pb-6 border-b border-border">
            Namaste Auli Adventure · {BUSINESS_INFO.location}
          </p>

          <div className="space-y-8 font-sans text-sm sm:text-base text-primary/90 leading-relaxed">
            <section>
              <h2 className="font-serif text-2xl text-primary font-normal mb-2">
                1. Information You Provide
              </h2>
              <p className="text-muted">
                When you submit an inquiry through our website form, contact us via WhatsApp,
                call us, or email us at{" "}
                <a href={BUSINESS_INFO.emailMailto} className="text-primary underline underline-offset-2">
                  {BUSINESS_INFO.email}
                </a>
                , you may share your name, phone number, preferred travel dates, group size,
                and trip preferences.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-primary font-normal mb-2">
                2. How We Use Your Details
              </h2>
              <p className="text-muted">
                Our website inquiry form formats your message directly into a WhatsApp inquiry
                to local guide {BUSINESS_INFO.guide}. We do not sell, rent, or trade visitor
                contact details to third-party marketing agencies or external tour brokers.
                Your contact information is used solely to coordinate trekking, skiing, local
                sightseeing, permits, and transit arrangements for your visit.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-primary font-normal mb-2">
                3. Third-Party Services
              </h2>
              <p className="text-muted">
                Clicking WhatsApp, phone, email, or Instagram links connects you directly with
                those respective platforms under their own privacy practices. We do not embed
                intrusive third-party advertising trackers on this website.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-primary font-normal mb-2">
                4. Contact &amp; Data Requests
              </h2>
              <p className="text-muted">
                If you would like to update or remove any inquiry details shared with us, please
                reach out during operating hours ({BUSINESS_INFO.operatingHours}) via phone at{" "}
                <a href={BUSINESS_INFO.phoneTel} className="text-primary underline underline-offset-2">
                  {BUSINESS_INFO.phoneDisplay}
                </a>{" "}
                or email{" "}
                <a href={BUSINESS_INFO.emailMailto} className="text-primary underline underline-offset-2">
                  {BUSINESS_INFO.email}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
