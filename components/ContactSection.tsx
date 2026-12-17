"use client";

import React, { useState } from "react";
import { Phone, MessageSquare, MapPin, Send, CheckCircle2, User, Mail, Clock, Mountain, AlertCircle } from "lucide-react";
import { BUSINESS_INFO, TREK_SERVICES } from "@/lib/data";

interface FormData {
  name: string;
  phone: string;
  experience: string;
  travelDate: string;
  travelers: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  experience?: string;
}

export default function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    experience: "Kuari Pass Trek (₹13,569 INR)",
    travelDate: "",
    travelers: "2 travellers",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const errs: FormErrors = {};
    if (!formData.name.trim()) {
      errs.name = "Please enter your name";
    }
    if (!formData.phone.trim()) {
      errs.phone = "Please enter your contact phone number";
    } else if (formData.phone.trim().length < 8) {
      errs.phone = "Please enter a valid phone number";
    }
    if (!formData.experience) {
      errs.experience = "Please select an experience";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Generate formatted WhatsApp message with user details
    const textLines = [
      `*Himalayan Trip Inquiry — Namaste Auli Adventure*`,
      ``,
      `*Name:* ${formData.name.trim()}`,
      `*Phone:* ${formData.phone.trim()}`,
      `*Selected Service / Trek:* ${formData.experience}`,
      formData.travelDate ? `*Preferred Dates:* ${formData.travelDate}` : null,
      formData.travelers ? `*Group Size:* ${formData.travelers}` : null,
      formData.message.trim() ? `*Notes:* ${formData.message.trim()}` : null,
      ``,
      `_Sent via namaste-auli-adventure.vercel.app_`,
    ].filter(Boolean);

    const encodedText = encodeURIComponent(textLines.join("\n"));
    const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodedText}`;

    // Open WhatsApp in a new tab/app
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: "",
      phone: "",
      experience: "Kuari Pass Trek (₹13,569 INR)",
      travelDate: "",
      travelers: "2 travellers",
      message: "",
    });
    setErrors({});
  };

  const defaultWhatsAppUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    BUSINESS_INFO.defaultWhatsAppMessage
  )}`;

  return (
    <section
      id="contact"
      className="py-24 sm:py-32 bg-bg-secondary/70 relative border-t border-border"
      aria-label="Contact and Plan Your Adventure"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <span className="text-[11px] font-sans font-semibold tracking-[0.25em] uppercase text-accent-dark block mb-3">
            START YOUR JOURNEY
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-primary font-normal tracking-tight mb-4">
            Your next mountain experience starts here.
          </h2>
          <p className="font-sans text-muted text-base sm:text-lg leading-relaxed">
            Planning a trek, looking to experience skiing, or simply exploring Auli?
            Get in touch with Shailesh and discuss your plans directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Guide Contacts & Quick Actions */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="bg-bg-main rounded-2xl border border-border p-6 sm:p-8 shadow-[0_4px_25px_rgba(36,53,45,0.03)]">
              <h3 className="font-serif text-2xl text-primary font-normal mb-6 pb-4 border-b border-border">
                Direct Contact Information
              </h3>

              <div className="space-y-6 text-sm font-sans">
                {/* Guide */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-full bg-accent/15 flex items-center justify-center text-accent-dark shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] tracking-wider uppercase text-muted block font-medium">Local Guide &amp; Tour Operator</span>
                    <span className="font-semibold text-primary text-base">{BUSINESS_INFO.guide}</span>
                    <p className="text-xs text-muted mt-0.5">Native Himalayan trek &amp; ski guide</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-full bg-accent/15 flex items-center justify-center text-accent-dark shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] tracking-wider uppercase text-muted block font-medium">Phone &amp; WhatsApp</span>
                    <a
                      href={BUSINESS_INFO.phoneTel}
                      className="font-semibold text-primary text-base hover:text-accent-dark transition-colors"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                    <p className="text-xs text-muted mt-0.5">Available for direct calls &amp; inquiries</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-full bg-accent/15 flex items-center justify-center text-accent-dark shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] tracking-wider uppercase text-muted block font-medium">Business Email</span>
                    <a
                      href={BUSINESS_INFO.emailMailto}
                      className="font-medium text-primary text-sm hover:text-accent-dark transition-colors break-all"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                    <p className="text-xs text-muted mt-0.5">Direct email for trek &amp; itinerary inquiries</p>
                  </div>
                </div>

                {/* Operating Hours */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-full bg-accent/15 flex items-center justify-center text-accent-dark shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] tracking-wider uppercase text-muted block font-medium">Operating Hours</span>
                    <span className="font-medium text-primary text-sm">{BUSINESS_INFO.operatingHours}</span>
                    <p className="text-xs text-muted mt-0.5">Open Monday to Sunday (IST)</p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-full bg-accent/15 flex items-center justify-center text-accent-dark shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] tracking-wider uppercase text-muted block font-medium">Base Location</span>
                    <span className="font-medium text-primary text-sm">{BUSINESS_INFO.location}</span>
                    <p className="text-xs text-muted mt-0.5">Garhwal Himalayas, Chamoli</p>
                  </div>
                </div>
              </div>

              {/* Direct Quick Actions */}
              <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row gap-3">
                <a
                  href={BUSINESS_INFO.phoneTel}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-bg-secondary hover:bg-[#E5E4DC] border border-border text-primary font-sans text-xs font-semibold tracking-wider uppercase transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-accent" />
                  <span>Call Now</span>
                </a>

                <a
                  href={defaultWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-primary hover:bg-primary-light text-white font-sans text-xs font-semibold tracking-wider uppercase transition-colors shadow-sm"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-highlight" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Reassurance Callout */}
            <div className="p-5 rounded-2xl bg-[#EBE9DF]/70 border border-border text-xs text-muted leading-relaxed flex items-start gap-3">
              <Mountain className="w-4 h-4 text-accent-dark shrink-0 mt-0.5" />
              <p>
                All tariffs include official guidance and local knowledge. Custom dates, private groups, and permit logistics are coordinated directly with Shailesh Panwar.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-bg-main rounded-2xl border border-border p-6 sm:p-8 lg:p-10 shadow-[0_4px_30px_rgba(36,53,45,0.04)]">
              {submitted ? (
                <div className="py-8 text-center animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-accent/20 text-accent-dark flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-primary font-normal mb-3">
                    Inquiry Generated!
                  </h3>
                  <p className="font-sans text-muted text-sm sm:text-base max-w-md mx-auto leading-relaxed mb-6">
                    Your trip details have been prepared and forwarded to Shailesh on WhatsApp. If WhatsApp did not open automatically, click the button below:
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
                    <button
                      type="button"
                      onClick={() => handleSubmit({ preventDefault: () => {} } as any)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-white text-xs font-sans font-semibold tracking-wider uppercase hover:bg-primary-light transition-colors"
                    >
                      <MessageSquare className="w-4 h-4 text-highlight" />
                      <span>Re-open WhatsApp</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="w-full sm:w-auto px-6 py-3 rounded-full bg-bg-secondary text-primary text-xs font-sans font-semibold tracking-wider uppercase hover:bg-[#E5E4DC] border border-border transition-colors"
                    >
                      New Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h3 className="font-serif text-2xl text-primary font-normal mb-1">
                      Plan Your Mountain Experience
                    </h3>
                    <p className="font-sans text-xs text-muted mb-6">
                      Fill out this quick form — it will generate an instant WhatsApp message to Shailesh.
                    </p>
                  </div>

                  {/* Name and Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="form-name"
                        className="block text-xs font-sans font-medium text-primary mb-1.5"
                      >
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="form-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="e.g. Rahul Sharma"
                        className={`w-full px-4 py-3 rounded-xl bg-bg-secondary border text-sm font-sans text-primary placeholder-muted/60 focus:outline-none focus:ring-2 focus:ring-accent transition-all ${
                          errors.name ? "border-red-400 bg-red-50/20" : "border-border"
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="form-phone"
                        className="block text-xs font-sans font-medium text-primary mb-1.5"
                      >
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="form-phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData({ ...formData, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        placeholder="+91 98765 43210"
                        className={`w-full px-4 py-3 rounded-xl bg-bg-secondary border text-sm font-sans text-primary placeholder-muted/60 focus:outline-none focus:ring-2 focus:ring-accent transition-all ${
                          errors.phone ? "border-red-400 bg-red-50/20" : "border-border"
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Interested Experience / Trek Dropdown */}
                  <div>
                    <label
                      htmlFor="form-experience"
                      className="block text-xs font-sans font-medium text-primary mb-1.5"
                    >
                      Selected Service / Trek <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="form-experience"
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-bg-secondary border border-border text-sm font-sans text-primary focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                    >
                      <optgroup label="Popular Guided Treks (with Verified Pricing)">
                        {TREK_SERVICES.map((t) => (
                          <option key={t.id} value={`${t.name} (${t.price})`}>
                            {t.name} — {t.price}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Winter Sports & Skiing">
                        <option value="Auli Skiing & Snowboarding Guiding (Chairlift No. 8)">
                          Auli Skiing &amp; Snowboarding Guiding (Chairlift No. 8)
                        </option>
                      </optgroup>
                      <optgroup label="Sightseeing & Culture">
                        <option value="Joshimath Spiritual & Cultural Tour">Joshimath Spiritual &amp; Cultural Tour</option>
                        <option value="Tapovan Natural Hot Springs Excursion">Tapovan Natural Hot Springs Excursion</option>
                        <option value="Nanda Devi National Park Eco-Sightseeing">Nanda Devi National Park Eco-Sightseeing</option>
                      </optgroup>
                      <optgroup label="Travel Logistics & Transit">
                        <option value="Garhwal Himalayan Forest Permit Assistance">Garhwal Himalayan Forest Permit Assistance</option>
                        <option value="High-Altitude Trekking Gear Rentals">High-Altitude Trekking Gear Rentals</option>
                        <option value="Joshimath to Auli 4x4 Mountain Transit">Joshimath to Auli 4x4 Mountain Transit</option>
                        <option value="Custom Himalayan Itinerary & Stays">Custom Himalayan Itinerary &amp; Stays</option>
                      </optgroup>
                    </select>
                  </div>

                  {/* Travel Date & Number of Travellers */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="form-date"
                        className="block text-xs font-sans font-medium text-primary mb-1.5"
                      >
                        Preferred Travel Month / Dates
                      </label>
                      <input
                        id="form-date"
                        type="text"
                        value={formData.travelDate}
                        onChange={(e) => setFormData({ ...formData, travelDate: e.target.value })}
                        placeholder="e.g. December / Jan 2027"
                        className="w-full px-4 py-3 rounded-xl bg-bg-secondary border border-border text-sm font-sans text-primary placeholder-muted/60 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="form-travelers"
                        className="block text-xs font-sans font-medium text-primary mb-1.5"
                      >
                        Number of Travellers
                      </label>
                      <select
                        id="form-travelers"
                        value={formData.travelers}
                        onChange={(e) => setFormData({ ...formData, travelers: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-bg-secondary border border-border text-sm font-sans text-primary focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                      >
                        <option value="Solo Traveller (1 person)">Solo Traveller (1 person)</option>
                        <option value="Couple (2 persons)">Couple (2 persons)</option>
                        <option value="Small Group (3-5 persons)">Small Group (3–5 persons)</option>
                        <option value="Family / Large Group (6+ persons)">Family / Large Group (6+ persons)</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="form-message"
                      className="block text-xs font-sans font-medium text-primary mb-1.5"
                    >
                      Additional Message or Questions
                    </label>
                    <textarea
                      id="form-message"
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share any special preferences, fitness levels, or questions about Auli..."
                      className="w-full px-4 py-3 rounded-xl bg-bg-secondary border border-border text-sm font-sans text-primary placeholder-muted/60 focus:outline-none focus:ring-2 focus:ring-accent transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div>
                    <button
                      type="submit"
                      className="w-full py-4 rounded-full bg-primary hover:bg-primary-light text-white font-sans text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 group"
                    >
                      <span>Send WhatsApp Inquiry to Shailesh</span>
                      <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                    <p className="text-[11px] text-center text-muted mt-2.5">
                      Direct connection to local guide Shailesh Panwar. No middlemen or commissions.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
