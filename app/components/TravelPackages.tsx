"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Users,
  Briefcase,
  Home as HomeIcon,
  Crown,
  Sparkles,
  Check,
  ArrowRight,
  Clock,
  Star,
  MapPin,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

export interface PackageItem {
  id: string;
  category: "family" | "honeymoon" | "luxury" | "friends" | "corporate";
  categoryLabel: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  badge: string;
  duration: string;
  rating: string;
  reviewsCount: number;
  destinations: string[];
  inclusions: string[];
  highlights: string[];
  idealFor: string;
}

export const travelPackages: PackageItem[] = [
  {
    id: "family",
    category: "family",
    categoryLabel: "Family Holidays",
    title: "Family Holidays & Multi-Gen Vacations",
    tagline: "Worry-Free Vacations Crafted for All Ages",
    description:
      "Comfort-first itineraries with kid-friendly resorts, easy-paced sightseeing, dedicated private transport, and attractions that delight grandparents and kids alike.",
    image: "/media/pkg-family-v2.webp",
    badge: "All-Inclusive Family",
    duration: "5 to 10 Days",
    rating: "4.97",
    reviewsCount: 510,
    destinations: ["Kerala", "Singapore", "Andaman", "Ooty & Coorg", "Golden Triangle", "Dubai"],
    inclusions: [
      "Family-Friendly 4 & 5-Star Resorts with Kids Clubs",
      "All-Inclusive Breakfasts, Dinners & Snacks",
      "Private Air-Conditioned Van with Friendly Chauffeur",
      "Theme Park & Sightseeing Fast-Track Tickets",
      "Flexible Itineraries with Zero Rushing",
    ],
    highlights: [
      "Dedicated spacious interconnected family suites",
      "Child-safe activity zones and senior-friendly accessibility",
      "Guided cultural heritage tours at a comfortable pace",
      "Complimentary baby cots and special dietary meal arrangements",
    ],
    idealFor: "Families with Kids, Parents & Multi-Generational Reunions",
  },
  {
    id: "honeymoon",
    category: "honeymoon",
    categoryLabel: "Honeymoon & Romance",
    title: "Honeymoon Bliss & Romantic Escapes",
    tagline: "Celebrate Your Love in Pure Paradise",
    description:
      "Handcrafted romantic journeys featuring private overwater villas, candlelit beach dinners, couples spa rejuvenation, and sunset catamaran cruises.",
    image: "/media/pkg-honeymoon-v2.webp",
    badge: "Most Romantic",
    duration: "5 to 8 Days",
    rating: "4.98",
    reviewsCount: 340,
    destinations: ["Maldives", "Bali", "Santorini", "Switzerland", "Kashmir", "Andaman"],
    inclusions: [
      "Private Pool Villa / 5-Star Ocean Suites",
      "Complimentary Candlelight Dinner & Wine",
      "Couples Spa & Wellness Therapies",
      "Private Sunset Cruise & Transfers",
      "Flower Bed Decoration & Honeymoon Cake",
    ],
    highlights: [
      "Secluded private beach dinners under the starlight",
      "Champagne breakfast floating in your private pool",
      "Professional honeymoon photoshoot session",
      "Dedicated 24/7 personal romance concierge",
    ],
    idealFor: "Newlyweds, Anniversaries & Romantic Escapes",
  },
  {
    id: "luxury",
    category: "luxury",
    categoryLabel: "VIP & Luxury Experience",
    title: "VIP Bespoke & Ultra-Luxury Escapes",
    tagline: "Peerless Opulence, Privacy & Bespoke Privilege",
    description:
      "The pinnacle of bespoke travel: royal palace suites, private yacht charters, helicopter transfers, Michelin-starred dining, and 24/7 personal concierge.",
    image: "/media/pkg-luxury-v2.webp",
    badge: "Ultra Luxury VIP",
    duration: "Bespoke Length",
    rating: "5.0",
    reviewsCount: 140,
    destinations: ["French Riviera", "Dubai Palm", "Udaipur Royal Palaces", "Amalfi Coast", "Swiss Alps"],
    inclusions: [
      "Presidential Suites, Heritage Palaces & Private Island Villas",
      "Chauffeur-Driven Rolls Royce / Mercedes Maybach Transfers",
      "Private Chartered Yacht or Helicopter Sightseeing",
      "Private Chef, Butler & 24/7 Dedicated Concierge",
      "VIP Fast-Track Airport Security & Lounge Access",
    ],
    highlights: [
      "Exclusive access to private heritage monuments and VIP venues",
      "Tailor-made itineraries with complete confidentiality",
      "Helicopter glacier landings and private wine tastings",
      "Personalized luxury gifting and luggage handling",
    ],
    idealFor: "VIPs, Executives, Luxury Aficionados & Grand Celebrations",
  },
  {
    id: "friends",
    category: "friends",
    categoryLabel: "Friends & Group Trips",
    title: "Friends Trip & Epic Group Adventures",
    tagline: "High-Energy Adventures & Lifelong Memories",
    description:
      "Thrilling expeditions, beach clubs, bonfire campsites, water sports, and vibrant nightlife curated specially for friend circles and youth explorer squads.",
    image: "/media/pkg-friends-v2.webp",
    badge: "Best for Groups",
    duration: "4 to 7 Days",
    rating: "4.95",
    reviewsCount: 420,
    destinations: ["Goa", "Manali & Kasol", "Ladakh", "Thailand", "Dubai", "Rishikesh"],
    inclusions: [
      "Boutique Resorts / Luxury Glamping Tents",
      "Water Sports, Trekking & Quad Biking",
      "VIP Entry to Top Beach Clubs & Lounges",
      "Private Tempo Traveller / SUV with Driver",
      "Bonfire Nights with BBQ & Music",
    ],
    highlights: [
      "Curated adventure trails and river rafting excursions",
      "Group party passes and exclusive beach sundowner access",
      "Flexible self-drive or chauffeur vehicle options",
      "Custom group itineraries with zero rigid schedules",
    ],
    idealFor: "College Groups, Reunited Friends & Adventure Seekers",
  },
  {
    id: "corporate",
    category: "corporate",
    categoryLabel: "Corporate & MICE",
    title: "Corporate Retreats & MICE Offsites",
    tagline: "Executive Excellence & Inspiring Team Offsites",
    description:
      "Seamless end-to-end corporate event management, executive leadership summits, team-building retreats, and world-class conference facilities.",
    image: "/media/pkg-corporate.webp",
    badge: "Business & MICE",
    duration: "3 to 6 Days",
    rating: "4.92",
    reviewsCount: 180,
    destinations: ["Jim Corbett", "Dubai", "Singapore", "Udaipur", "Goa", "Lonavala"],
    inclusions: [
      "5-Star Conference & Convention Resorts",
      "High-Tech AV & Professional Meeting Setups",
      "Expert Facilitated Team Bonding & Gala Dinners",
      "End-to-End Flight, Airport & Luxury Coach Logistics",
      "Dedicated On-Ground Event Operations Lead",
    ],
    highlights: [
      "Custom branded welcome kits and executive gifts",
      "Curated leadership breakout rooms and outdoor team activities",
      "Gala awards night with gourmet dining and live entertainment",
      "Complete GST invoicing and corporate travel desk support",
    ],
    idealFor: "Corporate Teams, Leadership Offsites, Annual MICE & Rewards",
  },
];

const categoryTabs = [
  { id: "all", label: "All Packages", icon: Sparkles },
  { id: "family", label: "Family Trip", icon: HomeIcon },
  { id: "honeymoon", label: "Honeymoon", icon: Heart },
  { id: "luxury", label: "VIP Luxury", icon: Crown },
  { id: "friends", label: "Friends Trip", icon: Users },
  { id: "corporate", label: "Corporate", icon: Briefcase },
];

export default function TravelPackages() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const filteredPackages =
    activeTab === "all"
      ? travelPackages
      : travelPackages.filter((pkg) => pkg.category === activeTab);

  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 bg-gradient-to-b from-white via-gray-50/50 to-white" id="travel-packages">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <SectionHeading
          label="Curated Experiences"
          title="Tailored Travel Packages for Every Journey"
          description="Whether you're planning a relaxed family vacation, a romantic honeymoon, an ultra-luxury VIP escape, an epic adventure with friends, or a corporate offsite — we curate perfection."
        />

        {/* Category Tabs */}
        <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
          {categoryTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-accent text-white shadow-lg shadow-accent/25 scale-[1.02]"
                    : "bg-white text-gray-600 hover:text-accent hover:bg-gray-100 border border-gray-200/80"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-gray-400"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Packages Horizontal Stack List */}
        <div className="flex flex-col gap-8">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredPackages.map((pkg) => {
              return (
                <motion.div
                  key={pkg.id}
                  layout
                  initial={false}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className="group bg-white rounded-3xl overflow-hidden border border-gray-100/90 shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-accent/10 transition-all duration-500 flex flex-col md:flex-row"
                >
                  {/* Left Side: Package Media */}
                  <div className="relative w-full md:w-5/12 lg:w-[42%] min-h-[260px] sm:min-h-[300px] md:min-h-[360px] lg:min-h-[400px] overflow-hidden shrink-0">
                    <Image
                      src={pkg.image}
                      alt={pkg.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 42vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent md:bg-gradient-to-t md:from-black/75 md:via-black/20 md:to-transparent" />

                    {/* Top Floating Badges */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-foreground font-semibold text-xs shadow-md">
                        {pkg.category === "family" && <HomeIcon className="w-3.5 h-3.5 text-emerald-600" />}
                        {pkg.category === "honeymoon" && <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />}
                        {pkg.category === "luxury" && <Crown className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />}
                        {pkg.category === "friends" && <Users className="w-3.5 h-3.5 text-blue-600" />}
                        {pkg.category === "corporate" && <Briefcase className="w-3.5 h-3.5 text-indigo-600" />}
                        {pkg.badge}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-white text-xs font-medium">
                          <Clock className="w-3 h-3 text-white/80" />
                          {pkg.duration}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-amber-300 text-xs font-semibold">
                          <Star className="w-3 h-3 fill-amber-300" />
                          {pkg.rating}
                        </span>
                      </div>
                    </div>

                    {/* Bottom overlay info for mobile only */}
                    <div className="absolute bottom-4 left-5 right-5 z-10 md:hidden">
                      <p className="text-white/80 text-xs font-semibold uppercase tracking-wider">
                        {pkg.categoryLabel}
                      </p>
                      <h3 className="text-lg font-bold text-white drop-shadow-sm tracking-tight">
                        {pkg.title}
                      </h3>
                    </div>
                  </div>

                  {/* Right Side: Package Details & Inclusions */}
                  <div className="p-6 sm:p-7 md:p-8 lg:p-9 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Header for Desktop */}
                      <div className="hidden md:block mb-3">
                        <span className="text-xs font-semibold text-accent uppercase tracking-wider block mb-1">
                          {pkg.categoryLabel}
                        </span>
                        <h3 className="text-xl lg:text-2xl font-bold text-foreground leading-snug tracking-tight">
                          {pkg.title}
                        </h3>
                      </div>

                      {/* Tagline & Description */}
                      <p className="text-accent font-medium text-xs sm:text-sm mb-2">
                        {pkg.tagline}
                      </p>
                      <p className="text-gray-500 text-xs sm:text-sm leading-relaxed mb-5">
                        {pkg.description}
                      </p>

                      {/* Top Destinations */}
                      <div className="mb-5">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                          <MapPin className="w-3.5 h-3.5 text-accent" />
                          <span>Popular Destinations:</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {pkg.destinations.map((dest) => (
                            <span
                              key={dest}
                              className="px-2.5 py-1 rounded-lg bg-gray-50 text-xs font-medium text-foreground/80 border border-gray-100"
                            >
                              {dest}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Package Highlights Grid */}
                      <div className="border-t border-gray-100 pt-4 mb-6">
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5">
                          Key Inclusions & Highlights:
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {pkg.inclusions.slice(0, 4).map((item, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-xs text-gray-600">
                              <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                              <span className="line-clamp-1">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Card Footer: Custom Tailored & CTA Action */}
                    <div className="pt-5 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-auto">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-xs text-gray-500 font-medium">
                          100% Customized Itinerary & Private Concierge
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <Link
                          href={`/contact?destination=${encodeURIComponent(pkg.destinations[0] || pkg.title)}&plan=${encodeURIComponent(pkg.title)}`}
                          className="px-6 py-3 rounded-xl bg-accent text-white font-semibold text-xs hover:bg-accent-hover transition-all duration-300 shadow-md shadow-accent/20 flex items-center gap-2 group/btn cursor-pointer"
                        >
                          <span>Enquire Now</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
