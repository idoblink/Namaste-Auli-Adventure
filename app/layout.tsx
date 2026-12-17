import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Namaste Auli Adventure | Trekking, Skiing & Local Guide in Auli",
  description:
    "Explore Auli, Uttarakhand with Namaste Auli Adventure. Discover guided trekking, skiing experiences, local sightseeing, and Himalayan adventures with Shailesh Panwar.",
  keywords: [
    "Auli trekking",
    "Auli skiing",
    "Namaste Auli Adventure",
    "Shailesh Panwar Auli",
    "Gorson Bugyal trek",
    "Kuari Pass trek",
    "Joshimath guide",
    "Uttarakhand adventure travel",
    "Auli snow skiing",
  ],
  authors: [{ name: "Namaste Auli Adventure" }],
  creator: "Shailesh Panwar",
  publisher: "Namaste Auli Adventure",
  metadataBase: new URL("https://namaste-auli-adventure.vercel.app"),
  alternates: {
    canonical: "https://namaste-auli-adventure.vercel.app/",
  },
  openGraph: {
    title: "Namaste Auli Adventure | Trekking, Skiing & Local Guide in Auli",
    description:
      "Explore Auli, Uttarakhand with Namaste Auli Adventure. Discover guided trekking, skiing experiences, local sightseeing, and Himalayan adventures with Shailesh Panwar.",
    url: "https://namaste-auli-adventure.vercel.app/",
    siteName: "Namaste Auli Adventure",
    images: [
      {
        url: "https://namaste-auli-adventure.vercel.app/images/nanda-devi-sunset.webp",
        width: 1200,
        height: 630,
        alt: "Nanda Devi peak at sunset - Namaste Auli Adventure",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Namaste Auli Adventure | Trekking, Skiing & Local Guide in Auli",
    description:
      "Explore Auli, Uttarakhand with Namaste Auli Adventure. Discover guided trekking, skiing experiences, local sightseeing, and Himalayan adventures with Shailesh Panwar.",
    images: ["https://namaste-auli-adventure.vercel.app/images/nanda-devi-sunset.webp"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Namaste Auli Adventure",
    image: "https://namaste-auli-adventure.vercel.app/images/nanda-devi-sunset.webp",
    telephone: "+919068389261",
    email: "namsateauliadventuretreks@gmail.com",
    url: "https://namaste-auli-adventure.vercel.app/",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Auli, Joshimath",
      addressRegion: "Chamoli, Uttarakhand",
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "06:00",
        closes: "21:00",
      },
    ],
    founder: {
      "@type": "Person",
      name: "Shailesh Panwar",
      jobTitle: "Local Mountain Guide",
    },
    sameAs: [
      "https://www.instagram.com/namaste_auli_adventure/",
    ],
    areaServed: [
      "Auli",
      "Gorson Bugyal",
      "Kuari Pass",
      "Joshimath",
      "Chamoli",
      "Uttarakhand",
    ],
    priceRange: "₹₹",
    description:
      "Locally operated adventure and tourism guiding service in Auli, Uttarakhand offering guided trekking, snow skiing, and local Himalayan tours with Shailesh Panwar.",
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=Manrope:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-bg-main text-primary font-sans antialiased selection:bg-accent selection:text-white">
        {children}
      </body>
    </html>
  );
}
