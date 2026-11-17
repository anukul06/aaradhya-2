"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import DestinationCard from "../components/DestinationCard";
import SectionHeading from "../components/SectionHeading";
import PlanCustomizationModal, { SelectedPlanDetails } from "../components/PlanCustomizationModal";
import { Search } from "lucide-react";

interface DomesticDestination {
  title: string;
  location: string;
  duration: string;
  description: string;
  image: string;
  category: "himalayas" | "beaches" | "heritage" | "south" | "northeast";
}

const domesticDestinations: DomesticDestination[] = [
  {
    title: "Kashmir",
    location: "Srinagar, Gulmarg & Pahalgam",
    duration: "5 Nights / 6 Days",
    description: "Heaven on Earth — cruise on Dal Lake shikaras, marvel at snow-capped Gulmarg meadows, and wander pine valleys in Pahalgam.",
    image: "/media/blog-kashmir.webp",
    category: "himalayas",
  },
  {
    title: "Ladakh",
    location: "Leh, Nubra Valley & Pangong Lake",
    duration: "6 Nights / 7 Days",
    description: "High mountain passes, sapphire-blue Pangong Tso, ancient Buddhist monasteries, and stargazing in pristine Himalayan silence.",
    image: "/media/dest-ladakh.webp",
    category: "himalayas",
  },
  {
    title: "Manali",
    location: "Solang Valley & Rohtang Pass, Himachal",
    duration: "4 Nights / 5 Days",
    description: "Alpine meadows, thrilling adventure sports in Solang, cedar forests, and breathtaking panoramic Himalayan views.",
    image: "/media/blog-kashmir.webp",
    category: "himalayas",
  },
  {
    title: "Shimla",
    location: "Queen of Hills, Himachal Pradesh",
    duration: "3 Nights / 4 Days",
    description: "Colonial British architecture along the Mall Road, pine-clad mountain ridges, and scenic heritage toy train journeys.",
    image: "/media/dest-kerala.webp",
    category: "himalayas",
  },
  {
    title: "Rishikesh",
    location: "Yoga Capital & Ganga Valley, Uttarakhand",
    duration: "3 Nights / 4 Days",
    description: "Spiritual evening Ganga Aarti, white water river rafting through Himalayan gorges, riverside luxury camping, and wellness retreats.",
    image: "/media/blog-tips.webp",
    category: "himalayas",
  },
  {
    title: "Uttarakhand",
    location: "Nainital, Mussoorie & Valley of Flowers",
    duration: "6 Nights / 7 Days",
    description: "Tranquil emerald lakes, misty mountain peaks, rhododendron forests, and sacred Himalayan pilgrimage routes.",
    image: "/media/blog-kashmir.webp",
    category: "himalayas",
  },
  {
    title: "Goa",
    location: "North & South Coastal Haven",
    duration: "4 Nights / 5 Days",
    description: "Golden palm-fringed beaches, Portuguese heritage churches, luxury private beach villas, sunset yacht cruises, and vibrant nightlife.",
    image: "/media/dest-goa.webp",
    category: "beaches",
  },
  {
    title: "Kerala",
    location: "God's Own Country, South India",
    duration: "5 Nights / 6 Days",
    description: "Serene backwater houseboat cruises in Alleppey, misty tea hills of Munnar, and tranquil Kovalam coastlines.",
    image: "/media/dest-kerala.webp",
    category: "south",
  },
  {
    title: "Andaman & Nicobar",
    location: "Havelock, Neil Island & Port Blair",
    duration: "5 Nights / 6 Days",
    description: "Turquoise coral lagoons, world-famous Radhanagar Beach, scuba diving, and untouched tropical islands.",
    image: "/media/dest-andaman.webp",
    category: "beaches",
  },
  {
    title: "Rajasthan",
    location: "Royal Heritage Circuit",
    duration: "6 Nights / 7 Days",
    description: "The land of Maharajas — majestic hill forts, opulent heritage palaces, and desert camel safaris under starlit skies.",
    image: "/media/dest-rajasthan.webp",
    category: "heritage",
  },
  {
    title: "Jaipur",
    location: "The Pink City, Rajasthan",
    duration: "3 Nights / 4 Days",
    description: "Grand Amber Fort, iconic Hawa Mahal, vibrant artisan bazaars, and opulent royal royal palaces of the Rajput royalty.",
    image: "/media/dest-rajasthan.webp",
    category: "heritage",
  },
  {
    title: "Udaipur",
    location: "The City of Lakes, Rajasthan",
    duration: "3 Nights / 4 Days",
    description: "Venice of the East — romantic boat rides on Lake Pichola, glowing City Palace courtyards, and grand lakeside dinners.",
    image: "/media/dest-rajasthan.webp",
    category: "heritage",
  },
  {
    title: "Jaisalmer",
    location: "The Golden City & Thar Desert",
    duration: "3 Nights / 4 Days",
    description: "Living sandstone fortress, golden dunes of Sam, folk musical evenings around bonfires, and starry desert glamping.",
    image: "/media/dest-rajasthan.webp",
    category: "heritage",
  },
  {
    title: "Sikkim",
    location: "Gangtok, Pelling & Tsomgo Lake",
    duration: "5 Nights / 6 Days",
    description: "Majestic views of Mount Kanchenjunga, high-altitude glacial lakes, prayer-wheeled monasteries, and lush valleys.",
    image: "/media/dest-ladakh.webp",
    category: "northeast",
  },
  {
    title: "Meghalaya",
    location: "Shillong, Cherrapunji & Dawki",
    duration: "5 Nights / 6 Days",
    description: "Abode of Clouds — double decker living root bridges, roaring waterfalls, and crystal-clear emerald waters of the Umngot River.",
    image: "/media/dest-kerala.webp",
    category: "northeast",
  },
  {
    title: "Darjeeling",
    location: "Queen of the Hills, West Bengal",
    duration: "4 Nights / 5 Days",
    description: "World-renowned aromatic tea gardens, sunrise over Kanchenjunga from Tiger Hill, and the UNESCO heritage Himalayan Toy Train.",
    image: "/media/dest-kerala.webp",
    category: "northeast",
  },
  {
    title: "Mumbai",
    location: "The Financial & Glamour Capital, Maharashtra",
    duration: "3 Nights / 4 Days",
    description: "Gateway of India, sunset strolls along Marine Drive, Victorian Gothic architecture, and vibrant urban energy.",
    image: "/media/dest-dubai.webp",
    category: "heritage",
  },
  {
    title: "Agra",
    location: "City of Taj & Mughal Grandeur, Uttar Pradesh",
    duration: "2 Nights / 3 Days",
    description: "Witness the timeless marble poetry of the Taj Mahal, the formidable red sandstone Agra Fort, and Fatehpur Sikri.",
    image: "/media/hero-taj-mahal.webp",
    category: "heritage",
  },
  {
    title: "Varanasi",
    location: "Spiritual Capital on the Sacred Ganges",
    duration: "3 Nights / 4 Days",
    description: "One of the world's oldest living cities — soul-stirring Ganga Aarti, spiritual sunrise boat journeys, and ancient labyrinthine ghats.",
    image: "/media/dest-varanasi.webp",
    category: "heritage",
  },
  {
    title: "Ooty",
    location: "Queen of Nilgiri Hills, Tamil Nadu",
    duration: "3 Nights / 4 Days",
    description: "Rolling blue hills of Nilgiris, fragrant eucalyptus groves, sprawling botanical gardens, and charming colonial cottages.",
    image: "/media/dest-kerala.webp",
    category: "south",
  },
];

const CATEGORIES = [
  { id: "all", label: "All Destinations" },
  { id: "himalayas", label: "Himalayas & North" },
  { id: "beaches", label: "Beaches & Islands" },
  { id: "heritage", label: "Heritage & Royal" },
  { id: "south", label: "South & Hills" },
  { id: "northeast", label: "North East" },
];

export default function DomesticPageClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedPlan, setSelectedPlan] = useState<SelectedPlanDetails | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const filteredDestinations = domesticDestinations.filter((dest) => {
    const matchesCategory = selectedCategory === "all" || dest.category === selectedCategory;
    const matchesSearch =
      dest.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleOpenPlan = (dest: DomesticDestination) => {
    setSelectedPlan({
      title: dest.title,
      image: dest.image,
      location: dest.location,
      duration: dest.duration,
      description: dest.description,
      category: "domestic",
    });
    setIsModalOpen(true);
  };

  return (
    <main id="main-content" className="bg-white">
      {/* Hero Banner */}
      <section className="relative h-[55vh] min-h-[420px] overflow-hidden">
        <Image
          src="/media/hero-taj-mahal.webp"
          alt="Domestic Destinations - India"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/75" />
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 max-w-4xl mx-auto"
        >
          <span className="text-amber-300 text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] mb-3">
            Incredible India
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight">
            Domestic Wonders
          </h1>
          <p className="text-white/80 mt-3.5 max-w-lg text-sm sm:text-base leading-relaxed">
            Curated journeys across India&apos;s most celebrated landscapes, from high Himalayas to royal deserts and tranquil backwaters.
          </p>
        </motion.div>
      </section>

      {/* Destinations Grid Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-white" id="domestic-destinations">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            label="Our Destinations"
            title="Handpicked Indian Experiences"
            description="Explore all 20 curated domestic destinations. Click on any destination to get complete customized itinerary details."
          />

          {/* Search & Filter Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-gray-100">
            {/* Filter Pills */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer ${
                    selectedCategory === cat.id
                      ? "bg-accent text-white shadow-sm"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Quick Search */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search destination (e.g. Kashmir, Goa)..."
                className="w-full pl-10 pr-4 py-2 text-xs bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:border-accent focus:bg-white transition-all text-neutral-800 placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* Destinations Grid */}
          {filteredDestinations.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredDestinations.map((dest, i) => (
                <DestinationCard
                  key={dest.title}
                  image={dest.image}
                  title={dest.title}
                  description={dest.description}
                  onSelectPlan={() => handleOpenPlan(dest)}
                  index={i}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-500 text-sm">No destinations found matching &quot;{searchQuery}&quot;.</p>
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchQuery("");
                }}
                className="mt-3 text-xs text-accent font-semibold underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Plan Customization Modal */}
      <PlanCustomizationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        plan={selectedPlan}
      />
    </main>
  );
}
