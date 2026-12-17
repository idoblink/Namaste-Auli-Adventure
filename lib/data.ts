export interface TrekService {
  id: string;
  name: string;
  category: "day-trek" | "multi-day-trek" | "high-altitude-expedition";
  price: string;
  priceRaw: number;
  altitude?: string;
  image: string;
  description: string;
  highlights: string[];
  featured?: boolean;
}

export interface TourService {
  id: string;
  name: string;
  category: "skiing" | "sightseeing" | "logistics";
  image: string;
  description: string;
  highlights: string[];
}

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: "all" | "landscapes" | "skiing" | "trekking" | "culture";
  categoryLabel: string;
  aspect: "landscape" | "portrait" | "square";
  description: string;
  location: string;
}

export const BUSINESS_INFO = {
  name: "Namaste Auli Adventure",
  tagline: "Local Guidance · Himalayan Adventures · Authentic Experiences",
  guide: "Shailesh Panwar",
  location: "Auli, Joshimath, Chamoli, Uttarakhand, India",
  websiteUrl: "https://namaste-auli-adventure.vercel.app/",
  email: "namsateauliadventuretreks@gmail.com",
  emailMailto: "mailto:namsateauliadventuretreks@gmail.com",
  operatingHours: "Daily: 6:00 AM – 9:00 PM",
  phone: "+91 90683 89261",
  phoneDisplay: "+91 90683 89261",
  phoneTel: "tel:+919068389261",
  whatsappNumber: "919068389261",
  whatsappBaseUrl: "https://wa.me/919068389261",
  instagramUrl: "https://www.instagram.com/namaste_auli_adventure/",
  instagramHandle: "@namaste_auli_adventure",
  coordinates: "30.5284° N, 79.5689° E",
  elevation: "2,800m – 3,050m",
  defaultWhatsAppMessage:
    "Hello Shailesh! I found Namaste Auli Adventure through your website. I would like to know more about your trekking, skiing, and local tour experiences in Auli.",
};

export const NAV_LINKS = [
  { label: "Home", href: "/#hero" },
  { label: "Services & Treks", href: "/#services" },
  { label: "Experiences", href: "/#experiences" },
  { label: "Destinations", href: "/#destinations" },
  { label: "Gallery", href: "/#gallery" },
  { label: "About Us", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

// Verified services and treks from official listing with verified pricing
export const TREK_SERVICES: TrekService[] = [
  {
    id: "gorson-bugyal",
    name: "Gorson Bugyal Day Trek & Auli Snow Hike",
    category: "day-trek",
    price: "₹2,000 INR",
    priceRaw: 2000,
    altitude: "3,050m",
    image: "/images/gorson-bugyal-meadow-hires.jpg",
    description: "Trek through oak and deodar forests opening into vast alpine meadows with uninterrupted views of Nanda Devi and Trishul.",
    highlights: ["Beginner friendly", "Oak forest trail", "Panoramic Nanda Devi vista"],
    featured: true,
  },
  {
    id: "kuari-pass",
    name: "Kuari Pass Trek",
    category: "multi-day-trek",
    price: "₹13,569 INR",
    priceRaw: 13569,
    altitude: "3,876m",
    image: "/images/kuari-pass-hires.jpg",
    description: "The classic Lord Curzon Trail offering one of the grandest panoramic amphitheaters of the Garhwal Himalayas including Dronagiri, Kamet, and Chaukhamba.",
    highlights: ["Curzon heritage trail", "Expansive 360° vistas", "High alpine ridge walks"],
    featured: true,
  },
  {
    id: "valley-of-flowers",
    name: "UNESCO Valley of Flowers Trek",
    category: "multi-day-trek",
    price: "₹15,999 INR",
    priceRaw: 15999,
    altitude: "3,658m",
    image: "/images/valley-of-flowers-hires.jpg",
    description: "Trek the world-famous UNESCO World Heritage botanical wonderland from Govindghat, surrounded by hundreds of wild Himalayan flower species.",
    highlights: ["UNESCO World Heritage site", "Pushpawati river valley", "Hemkund Sahib option"],
    featured: true,
  },
  {
    id: "satopanth-tal",
    name: "Badrinath Satopanth Tal Trek",
    category: "high-altitude-expedition",
    price: "₹20,000 INR",
    priceRaw: 20000,
    altitude: "4,603m",
    image: "/images/satopanth-tal-glacial-lake.jpg",
    description: "Journey from Mana Village past Vasundhara Falls into high moraines to reach the mystical triangular holy glacial lake beneath Swargarohana.",
    highlights: ["Mana village departure", "Vasundhara waterfalls", "Sacred triangular glacial lake"],
    featured: true,
  },
  {
    id: "bagini-glacier",
    name: "Bagini Glacier Trek",
    category: "multi-day-trek",
    price: "₹15,000 INR",
    priceRaw: 15000,
    altitude: "4,484m",
    image: "/images/himalayan-trekking-ridge.jpg",
    description: "Venture deep into the rugged Rishi Ganga basin with up-close views of Changabang, Kalanka, and Dunagiri peaks.",
    highlights: ["Rishi Ganga gorge", "Changabang base camp", "Glacial moraines"],
  },
  {
    id: "rudranath-urgam",
    name: "Rudranath via Urgam Valley Trek",
    category: "multi-day-trek",
    price: "₹15,000 INR",
    priceRaw: 15000,
    altitude: "3,600m",
    image: "/images/mountain-group-trek.webp",
    description: "Traverse the tranquil, less-trodden Urgam valley through ancient rhododendron groves to the sacred cave temple of Rudranath.",
    highlights: ["Remote Urgam valley", "Pristine forest trails", "Spiritual Himalayan sanctuary"],
  },
  {
    id: "bhavishya-badri",
    name: "Bhavishya Badri Day Trek",
    category: "day-trek",
    price: "₹10,000 INR",
    priceRaw: 10000,
    altitude: "2,744m",
    image: "/images/valley-river-gorge.webp",
    description: "Scenic day pilgrimage trek through dense cedar forests beyond Subhai village, leading to the prophesied future seat of Lord Badrinath.",
    highlights: ["Ancient deodar forests", "Quiet village trails", "Historic temple site"],
  },
  {
    id: "dharansi-pass",
    name: "Dharansi Pass Trek",
    category: "high-altitude-expedition",
    price: "₹18,000 INR",
    priceRaw: 18000,
    altitude: "4,250m",
    image: "/images/nanda-devi-sunset.webp",
    description: "Dramatic high-altitude crossing on the outer rim of the Nanda Devi Sanctuary, known for sweeping precipices and jagged summits.",
    highlights: ["Sanctuary rim vantage", "Raw high-altitude wilderness", "Alpine ridge traversing"],
  },
  {
    id: "kagbhusandi-lake",
    name: "Kagbhusandi Lake Trek",
    category: "high-altitude-expedition",
    price: "₹40,000 INR",
    priceRaw: 40000,
    altitude: "4,363m",
    image: "/images/hemkund-alpine-lake.webp",
    description: "Discover the remote emerald-green glacial lake cradled beneath Hathi Parvat via Bhyundar in the Nanda Devi National Park zone.",
    highlights: ["Emerald glacial waters", "Hathi & Ghori Parvat vistas", "Untouched high alpine trail"],
  },
  {
    id: "dodital-darwa",
    name: "Dodital Darwa Pass Trek",
    category: "high-altitude-expedition",
    price: "₹67,000 INR",
    priceRaw: 67000,
    altitude: "4,150m",
    image: "/images/hero-auli-snow-peaks.jpg",
    description: "Complete expedition to the trout-rich holy freshwater lake nestled in pine and oak groves, continuing over the high Darwa Top pass.",
    highlights: ["Sacred Dodital lake", "Darwa Pass high ridge", "Comprehensive expedition logistics"],
  },
];

// Additional Specialized High-Altitude Expeditions
export const EXPEDITION_SERVICES = [
  {
    id: "sahastra-tal",
    name: "Sahastra Tal High-Altitude Trek",
    altitude: "4,740m",
    route: "Silla Base Camp via Budha Kedar",
    description: "Trek to the pristine cluster of glacial lakes known as Sahastra Tal, where high Himalayan rivers meet.",
  },
  {
    id: "roopkund",
    name: "Roopkund Mystery Lake Expedition",
    altitude: "5,029m",
    route: "Wan Base Camp via Ali & Bedni Bugyal",
    description: "Iconic high-altitude trek crossing the twin grand meadows of Ali Bedni Bugyal towards the glacial tarn.",
  },
  {
    id: "nandanvan-vasuki",
    name: "Nandanvan Vasuki Tal Glacial Trek",
    altitude: "4,938m",
    route: "Gangotri Dham & Gaumukh via Akash Ganga",
    description: "Scale high moraines above the Gangotri glacier facing the towering granite needles of Shivling and Bhagirathi.",
  },
  {
    id: "kedartal",
    name: "Kedartal Glacial Lake Trek",
    altitude: "4,750m",
    route: "Gangotri across spider wall facing Mt. Thalaysagar",
    description: "A challenging ascent to the crystal-clear emerald glacial lake directly beneath Mount Thalaysagar and Bhrigupanth.",
  },
  {
    id: "har-ki-dun",
    name: "Har Ki Dun Valley Trek",
    altitude: "3,566m",
    route: "Sankri Base in Govind National Park",
    description: "Hike the cradle-shaped valley framed by Swargarohini peaks and historic wooden village architecture.",
  },
  {
    id: "deoriatal",
    name: "Deoriatal Lake Reflection Trek",
    altitude: "2,438m",
    route: "Sari Village into Kedarnath Musk Deer Sanctuary",
    description: "Scenic tranquil lake famous for mirror-like reflections of Chaukhamba peaks in early morning light.",
  },
  {
    id: "kyarkoti-tal",
    name: "Kyarkoti Tal Alpine Valley Trek",
    altitude: "3,820m",
    route: "Harsil Base Camp along Jalandhari River",
    description: "Explore the untouched pine and birch valley along roaring river trails near Lamkhaga pass approach.",
  },
  {
    id: "harsil-sattal",
    name: "Harsil Sattal Seven Lakes Trek",
    altitude: "3,000m",
    route: "Dharali Apple Orchards to Sattal Glacial Lakes",
    description: "A serene trail wandering past mountain orchards to the seven crystal glacial tarns of Sattal and Kalp Kedar.",
  },
];

// Sightseeing & Winter Services
export const SIGHTSEEING_SERVICES: TourService[] = [
  {
    id: "auli-skiing",
    name: "Auli Skiing & Snowboarding Guiding",
    category: "skiing",
    image: "/images/auli-slopes-skiing-hires.jpg",
    description: "Master Auli's winter slopes (December–February) via Chairlift No. 8 with vistas of Nanda Devi and Dronagiri, tailored for beginners to advanced skiers.",
    highlights: ["Ski slope instruction", "Chairlift No. 8 access", "Snow condition guidance", "Winter equipment support"],
  },
  {
    id: "joshimath-spiritual",
    name: "Joshimath Spiritual & Cultural Tour",
    category: "sightseeing",
    image: "/images/valley-river-gorge.webp",
    description: "Uncover Joshimath's sacred heritage at the ancient Narsingh Temple and Adi Shankaracharya Math, led by native guides with oral history.",
    highlights: ["Narsingh Temple visit", "Adi Shankaracharya Math", "Historic mountain town heritage", "Local Garhwali culture"],
  },
  {
    id: "tapovan-hot-springs",
    name: "Tapovan Natural Hot Springs Excursion",
    category: "sightseeing",
    image: "/images/nanda-devi-sunset.webp",
    description: "Relax at Tapovan's therapeutic natural sulphur hot springs near Joshimath along the scenic Dhauliganga river gorge.",
    highlights: ["Natural mineral sulfur springs", "Dhauliganga river views", "Relaxing mountain excursion", "En-route to Niti Valley"],
  },
  {
    id: "nanda-devi-biosphere",
    name: "Nanda Devi National Park Eco-Sightseeing",
    category: "sightseeing",
    image: "/images/hero-auli-snow-peaks.jpg",
    description: "Tour the UNESCO biosphere gateway to Nanda Devi National Park, observing native Himalayan flora, birdlife, and dramatic mountain geology.",
    highlights: ["UNESCO Biosphere Reserve gateway", "Himalayan wildlife observation", "Eco-sensitive guided walks", "Unmatched mountain panoramas"],
  },
];

// Travel Agent & Logistics Services
export const TRAVEL_AGENT_SERVICES = [
  {
    id: "permits",
    name: "Garhwal Himalayan Forest Permit Assistance",
    image: "/images/mountain-group-trek.webp",
    description: "Secure official forest and national park permits for Nanda Devi, Gangotri, and Kedarnath Sanctuaries directly through local channels.",
    highlights: ["Official forest department liaison", "Sanctuary entry passes", "Camping permit assistance"],
  },
  {
    id: "gear-rentals",
    name: "High-Altitude Trekking Gear Rentals",
    image: "/images/ski-friends-forest.webp",
    description: "Rent premium winter jackets, mountaineering boots, crampons, trekking poles, and alpine camping equipment directly in Joshimath.",
    highlights: ["Sub-zero winter down jackets", "Waterproof mountaineering boots", "Four-season tents & sleeping bags"],
  },
  {
    id: "transit-4x4",
    name: "Joshimath to Auli 4x4 Mountain Transit",
    image: "/images/valley-river-gorge.webp",
    description: "Book safe 4x4 jeep transport between Joshimath and Auli across steep mountain hairpin turns in snow and dry conditions.",
    highlights: ["Chains-equipped 4x4 snow transit", "Experienced mountain drivers", "Flexible pick-up & drop-off"],
  },
];

export const EXPERIENCES = [
  {
    id: "trekking",
    number: "01",
    category: "TREKKING & TRAILS",
    title: "Find the trail less travelled.",
    description:
      "Explore the beauty of the Garhwal Himalayas through guided mountain trails, open meadows, and breathtaking viewpoints.",
    image: "/images/kuari-pass-hires.jpg",
    features: [
      "Guided local trekking",
      "Gorson Bugyal trail exploration",
      "Kuari Pass mountain panoramas",
      "Local trail guidance & route knowledge",
    ],
    ctaText: "Explore Trekking",
    highlightTag: "Year-Round Trails",
  },
  {
    id: "skiing",
    number: "02",
    category: "WINTER SPORTS",
    title: "Feel the freedom of the snow.",
    description:
      "Experience the excitement of skiing in Auli with local guidance and an introduction to the mountain slopes.",
    image: "/images/auli-slopes-skiing-hires.jpg",
    features: [
      "Skiing guidance on natural snow slopes",
      "Snow experiences for beginners & families",
      "Winter adventure sessions in Auli",
      "Weather & snow condition assistance",
    ],
    ctaText: "Explore Skiing",
    highlightTag: "Snow Season",
  },
  {
    id: "sightseeing",
    number: "03",
    category: "SIGHTSEEING & CULTURE",
    title: "Discover Auli beyond the slopes.",
    description:
      "Experience the landscapes, viewpoints, and surroundings of Auli and Joshimath with guidance from someone familiar with the region.",
    image: "/images/auli-chairlift-ropeway.webp",
    features: [
      "Auli scenic exploration & viewpoint visits",
      "Joshimath mountain town guidance",
      "Local travel assistance & itinerary tips",
      "Assistance with local stays & logistics",
    ],
    ctaText: "Discover More",
    highlightTag: "Local Perspective",
  },
];

export const DESTINATIONS = [
  {
    id: "auli",
    name: "Auli",
    descriptor: "Ski Slopes & Mountain Panoramas",
    image: "/images/auli-slopes-skiing-hires.jpg",
    description:
      "The premier Himalayan mountain destination known for its snow-covered winter slopes, panoramic vistas of Nanda Devi, and serene alpine atmosphere.",
    highlights: ["Snow slopes & chairlift", "Nanda Devi viewpoint", "Himalayan panoramic ridge"],
  },
  {
    id: "gorson-bugyal",
    name: "Gorson Bugyal",
    descriptor: "Expansive Alpine Meadow",
    image: "/images/gorson-bugyal-meadow-hires.jpg",
    description:
      "An expansive alpine meadow offering peaceful walking trails, sweeping views of snow peaks, and lush green carpet in summer transitioning to pristine snow in winter.",
    highlights: ["Alpine meadows", "Oak & deodar forests", "Tranquil trail experience"],
  },
  {
    id: "kuari-pass",
    name: "Kuari Pass",
    descriptor: "Legendary Himalayan Vista Trail",
    image: "/images/kuari-pass-hires.jpg",
    description:
      "A renowned Himalayan trekking trail celebrated for its dramatic high-altitude vistas, offering uninterrupted horizons of the Garhwal Himalayan peaks.",
    highlights: ["Wide mountain horizon", "Historic trail legacy", "High-altitude scenery"],
  },
  {
    id: "joshimath",
    name: "Joshimath",
    descriptor: "The Mountain Base & Gateway",
    image: "/images/valley-river-gorge.webp",
    description:
      "A mountain town nestled in the valley that serves as an important cultural center and the historic staging base for journeys deeper into the Himalayas.",
    highlights: ["Valley views", "Alaknanda gorge", "Historic staging town"],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    src: "/images/nanda-devi-sunset.webp",
    title: "Alpenglow on the Himalayan Peak",
    category: "landscapes",
    categoryLabel: "Mountain Landscape",
    aspect: "square",
    description: "Golden hour lighting on the sacred Himalayan peaks seen from the Auli ridge.",
    location: "Auli Viewpoint",
  },
  {
    id: "g2",
    src: "/images/mountain-group-trek.webp",
    title: "Trekking Group on the Ridge",
    category: "trekking",
    categoryLabel: "Guided Trek",
    aspect: "landscape",
    description: "Namaste Auli Adventure group enjoying the expansive Himalayan backdrop on Gorson ridge.",
    location: "Gorson Bugyal Trail",
  },
  {
    id: "g3",
    src: "/images/ski-friends-forest.webp",
    title: "Alpine Skiing in Pine Woods",
    category: "skiing",
    categoryLabel: "Ski Adventure",
    aspect: "portrait",
    description: "Skiers geared up amongst the snow-laden pine forest of Auli slopes.",
    location: "Auli Ski Slopes",
  },
  {
    id: "g4",
    src: "/images/hemkund-alpine-lake.webp",
    title: "Crystal Alpine Glacial Water",
    category: "landscapes",
    categoryLabel: "Himalayan Nature",
    aspect: "square",
    description: "Turquoise glacial mountain waters beneath high altitude snow-capped peaks.",
    location: "Garhwal Himalayas",
  },
  {
    id: "g5",
    src: "/images/auli-chairlift-ropeway.webp",
    title: "Ropeway Over Mountain Ridges",
    category: "culture",
    categoryLabel: "Sightseeing",
    aspect: "portrait",
    description: "Ascending via chairlift above the hills with panoramic views of the great peaks.",
    location: "Auli Cableway",
  },
  {
    id: "g6",
    src: "/images/i-love-auli-group.webp",
    title: "Travelers at Auli Landmark",
    category: "culture",
    categoryLabel: "Local Sightseeing",
    aspect: "portrait",
    description: "Guests gathering near the Auli artificial lake and scenic viewpoints.",
    location: "Auli Lake Promenade",
  },
  {
    id: "g7",
    src: "/images/ski-team-snowfall.webp",
    title: "Fresh Powder Ski Session",
    category: "skiing",
    categoryLabel: "Winter Sports",
    aspect: "landscape",
    description: "Experiencing winter snowfall on the natural mountain slopes with gear and local guide.",
    location: "Auli Slopes",
  },
  {
    id: "g8",
    src: "/images/snowboard-adventure.webp",
    title: "Winter Snowboard Fun",
    category: "skiing",
    categoryLabel: "Snow Sports",
    aspect: "portrait",
    description: "Embracing winter snow activities on the upper slopes.",
    location: "Auli Upper Slopes",
  },
  {
    id: "g9",
    src: "/images/valley-river-gorge.webp",
    title: "Alaknanda Gorge & Valley Road",
    category: "landscapes",
    categoryLabel: "Valley Landscape",
    aspect: "portrait",
    description: "The winding mountain corridor leading toward Joshimath with turquoise river flow.",
    location: "Chamoli Valley",
  },
  {
    id: "g10",
    src: "/images/winter-snowman-fun.webp",
    title: "Snow Moments in the Himalayas",
    category: "culture",
    categoryLabel: "Winter Joy",
    aspect: "portrait",
    description: "Lighthearted mountain memories created on fresh winter snow.",
    location: "Auli Meadows",
  },
  {
    id: "g11",
    src: "/images/snow-slope-couple.webp",
    title: "Sunny Winter Day on Snow",
    category: "culture",
    categoryLabel: "Mountain Travel",
    aspect: "portrait",
    description: "Enjoying the crisp alpine sun and clear blue Himalayan skies.",
    location: "Auli Hills",
  },
  {
    id: "g12",
    src: "/images/snow-mountain-portrait.webp",
    title: "Himalayan Ridge Horizons",
    category: "trekking",
    categoryLabel: "Alpine Trails",
    aspect: "portrait",
    description: "Resting above the tree line with endless snowy ranges in the distance.",
    location: "Auli Ridge",
  },
];

export const INSTAGRAM_POSTS = [
  {
    id: "ig-1",
    image: "/images/nanda-devi-sunset.webp",
    caption: "Alpenglow magic over the peaks. The mountain silence you only find here.",
    link: "https://www.instagram.com/namaste_auli_adventure/",
  },
  {
    id: "ig-2",
    image: "/images/ski-friends-forest.webp",
    caption: "Ski days in Auli! Good trails, crisp powder, and local guidance.",
    link: "https://www.instagram.com/namaste_auli_adventure/",
  },
  {
    id: "ig-3",
    image: "/images/mountain-group-trek.webp",
    caption: "Our trekking group making memories on the Gorson Bugyal trail.",
    link: "https://www.instagram.com/namaste_auli_adventure/",
  },
  {
    id: "ig-4",
    image: "/images/hemkund-alpine-lake.webp",
    caption: "Pristine glacial blues and untouched Himalayan horizons.",
    link: "https://www.instagram.com/namaste_auli_adventure/",
  },
];
