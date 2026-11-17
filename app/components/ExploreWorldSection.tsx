"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Sparkles,
  ArrowRight,
  Clock,
  RotateCcw,
  Globe2,
} from "lucide-react";
import "maplibre-gl/dist/maplibre-gl.css";

export interface MapDestination {
  id: string;
  name: string;
  country: string;
  region: "all" | "domestic" | "international" | "middle-east" | "southeast-asia" | "europe" | "islands";
  category: string;
  coordinates: [number, number]; // [lng, lat]
  zoom?: number;
  tagline: string;
  description: string;
  image: string;
  badge: string;
  duration: string;
  highlights: string[];
}

export const MAP_DESTINATIONS: MapDestination[] = [
  {
    id: "kashmir",
    name: "Kashmir",
    country: "India",
    region: "domestic",
    category: "Domestic Marvel",
    coordinates: [74.7973, 34.0837],
    zoom: 6.5,
    tagline: "Dal Lake Shikaras & Snowy Peaks",
    description:
      "Drift along tranquil Dal Lake on handcrafted wooden houseboats, wander vibrant saffron meadows, and experience snow-kissed alpine magic in Gulmarg.",
    image: "/media/blog-kashmir.webp",
    badge: "Paradise on Earth",
    duration: "5D / 4N",
    highlights: ["Dal Lake Houseboat Stay", "Gulmarg Gondola Ride", "Pahalgam Valley Tour"],
  },
  {
    id: "goa",
    name: "Goa",
    country: "India",
    region: "domestic",
    category: "Coastal Luxury",
    coordinates: [73.8567, 15.2993],
    zoom: 7,
    tagline: "Private Beach Villas & Sunset Cruises",
    description:
      "Golden Arabian shores, Portuguese colonial heritage villas, private luxury catamaran sunset sailings, and vibrant beachfront dining.",
    image: "/media/dest-goa.webp",
    badge: "Coastal Escape",
    duration: "4D / 3N",
    highlights: ["Private Catamaran Cruise", "Boutique Heritage Resort", "VIP Beach Club Access"],
  },
  {
    id: "rajasthan",
    name: "Rajasthan",
    country: "India",
    region: "domestic",
    category: "Royal Heritage",
    coordinates: [73.7125, 24.5854],
    zoom: 6.2,
    tagline: "Udaipur Lake Palaces & Thar Safari",
    description:
      "Live like Maharajahs in majestic floating palaces, explore grand historic forts, and glamp beneath starlit Thar desert skies with private folk celebrations.",
    image: "/media/dest-rajasthan.webp",
    badge: "Royal Luxury",
    duration: "6D / 5N",
    highlights: ["Lake Pichola Private Boat", "Luxury Desert Glamping", "Royal Palace Suite"],
  },
  {
    id: "kerala",
    name: "Kerala",
    country: "India",
    region: "domestic",
    category: "Tropical Serenity",
    coordinates: [76.3388, 9.4981],
    zoom: 6.8,
    tagline: "Houseboat Cruises & Hilltop Tea Estates",
    description:
      "Sail lush emerald backwaters on private luxury houseboats, breathe crisp tea-scented air in Munnar, and rejuvenate with authentic Ayurvedic therapies.",
    image: "/media/dest-kerala.webp",
    badge: "God's Own Country",
    duration: "5D / 4N",
    highlights: ["Alleppey Premium Houseboat", "Munnar Tea Plantation", "Ayurvedic Spa Session"],
  },
  {
    id: "dubai",
    name: "Dubai & UAE",
    country: "United Arab Emirates",
    region: "middle-east",
    category: "Modern Opulence",
    coordinates: [55.2708, 25.2048],
    zoom: 6.5,
    tagline: "Skyline Suites & Private Desert Camps",
    description:
      "Marvel at towering architectural wonders, dine in Michelin-starred sky lounges, cruise Dubai Marina on private yachts, and enjoy VIP desert safaris.",
    image: "/media/dest-dubai.webp",
    badge: "Futuristic Luxury",
    duration: "5D / 4N",
    highlights: ["Burj Khalifa VIP Lounge", "Private Yacht Marina Cruise", "Luxury Desert Camp & BBQ"],
  },
  {
    id: "bali",
    name: "Bali",
    country: "Indonesia",
    region: "southeast-asia",
    category: "Tropical Sanctuary",
    coordinates: [115.1889, -8.4095],
    zoom: 7,
    tagline: "Cliffside Villas & Emerald Terraces",
    description:
      "Wake to mist rising over Ubud's jungle rice terraces, relax in private infinity pool cliff villas in Uluwatu, and witness spellbinding ocean temple sunsets.",
    image: "/media/dest-bali.webp",
    badge: "Spiritual Island",
    duration: "6D / 5N",
    highlights: ["Private Pool Villa in Ubud", "Uluwatu Sunset & Kecak", "Nusa Penida Speedboat Tour"],
  },
  {
    id: "maldives",
    name: "Maldives",
    country: "Maldives",
    region: "islands",
    category: "Ultra-Luxury Island",
    coordinates: [73.5093, 3.2028],
    zoom: 7,
    tagline: "Private Ocean Villas & House Reefs",
    description:
      "Step directly into sapphire lagoons from your private overwater villa, indulge in floating breakfasts, and swim with manta rays on private speedboat charters.",
    image: "/media/hero-maldives.webp",
    badge: "Overwater Heaven",
    duration: "5D / 4N",
    highlights: ["Overwater Pool Villa", "All-Inclusive Dining & Wine", "Seaplane Roundtrip Transfers"],
  },
  {
    id: "thailand",
    name: "Thailand",
    country: "Thailand",
    region: "southeast-asia",
    category: "Islands & Vibrance",
    coordinates: [98.3923, 7.8804],
    zoom: 6.5,
    tagline: "Phuket Catamarans & Bangkok Energy",
    description:
      "Cruise limestone karsts in Phang Nga Bay, savor gourmet rooftop dining overlooking Bangkok, and relax at secluded five-star island beach resorts.",
    image: "/media/pkg-friends.webp",
    badge: "Tropical Energy",
    duration: "6D / 5N",
    highlights: ["Phi Phi Islands Speedboat", "Bangkok Sky Dining", "Luxury Beachfront Resort"],
  },
  {
    id: "switzerland",
    name: "Switzerland & Europe",
    country: "Switzerland",
    region: "europe",
    category: "Alpine Fairytale",
    coordinates: [8.5417, 47.3769],
    zoom: 6.2,
    tagline: "Glacier Express & Luxury Chalets",
    description:
      "Journey through dramatic snow-capped alpine panoramas aboard scenic glass-domed trains, stay in luxury Swiss chalets, and cruise pristine crystal lakes.",
    image: "/media/dest-switzerland.webp",
    badge: "Alpine Splendor",
    duration: "7D / 6N",
    highlights: ["Swiss First-Class Travel Pass", "Jungfraujoch Top of Europe", "Lucerne Lake Private Boat"],
  },
  {
    id: "paris",
    name: "Paris & Europe",
    country: "France",
    region: "europe",
    category: "Haute Romance",
    coordinates: [2.3522, 48.8566],
    zoom: 6.2,
    tagline: "Eiffel Vistas & Côte d'Azur Elegance",
    description:
      "Private Seine sunset champagne cruises, boutique luxury along the Champs-Élysées, world-class art collections, and glamorous Mediterranean escapes.",
    image: "/media/hero-paris.webp",
    badge: "City of Light",
    duration: "6D / 5N",
    highlights: ["Eiffel Tower VIP Access", "Seine River Dinner Cruise", "Louvre Guided Art Tour"],
  },
  {
    id: "vietnam",
    name: "Vietnam",
    country: "Vietnam",
    region: "southeast-asia",
    category: "Exotic Wonders",
    coordinates: [107.0843, 20.9101],
    zoom: 6.5,
    tagline: "Emerald Karsts & Ancient Lantern Towns",
    description:
      "Overnight luxury junk boat cruises across misty limestone karsts in Halong Bay, lantern-lit riverside strolls in Hoi An, and rich cultural heritage.",
    image: "/media/vietnam.webp",
    badge: "Timeless Asia",
    duration: "6D / 5N",
    highlights: ["Halong Bay 5-Star Cruise", "Hoi An Lantern Boat Ride", "Ba Na Hills Golden Bridge"],
  },
  {
    id: "singapore",
    name: "Singapore",
    country: "Singapore",
    region: "southeast-asia",
    category: "Urban Marvel",
    coordinates: [103.8198, 1.3521],
    zoom: 8,
    tagline: "Marina Bay Luxury & Supertree Groves",
    description:
      "Futuristic illuminated bio-domes at Gardens by the Bay, world-renowned shopping on Orchard Road, rooftop infinity pools, and Michelin gastronomy.",
    image: "/media/singapore.webp",
    badge: "Garden Metropolis",
    duration: "4D / 3N",
    highlights: ["Marina Bay Sands SkyPark", "Gardens by the Bay Supertrees", "Universal Studios VIP Pass"],
  },
];

const REGION_TABS = [
  { id: "all", label: "All Destinations", count: MAP_DESTINATIONS.length },
  { id: "domestic", label: "India / Domestic", count: MAP_DESTINATIONS.filter((d) => d.region === "domestic").length },
  { id: "europe", label: "Europe", count: MAP_DESTINATIONS.filter((d) => d.region === "europe").length },
  { id: "middle-east", label: "Middle East", count: MAP_DESTINATIONS.filter((d) => d.region === "middle-east").length },
  { id: "southeast-asia", label: "Southeast Asia", count: MAP_DESTINATIONS.filter((d) => d.region === "southeast-asia").length },
  { id: "islands", label: "Island Escapes", count: MAP_DESTINATIONS.filter((d) => d.region === "islands").length },
];

export default function ExploreWorldSection() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const maplibreModuleRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);

  const [activeRegion, setActiveRegion] = useState<string>("all");
  const [selectedDestination, setSelectedDestination] = useState<MapDestination>(MAP_DESTINATIONS[0]);
  const [isCardVisible, setIsCardVisible] = useState<boolean>(true);
  const [isMapReady, setIsMapReady] = useState<boolean>(false);

  const filteredDestinations = useMemo(() => {
    if (activeRegion === "all") return MAP_DESTINATIONS;
    return MAP_DESTINATIONS.filter((dest) => dest.region === activeRegion);
  }, [activeRegion]);

  // Dynamic MapLibre GL Map Setup
  useEffect(() => {
    let isCancelled = false;

    async function loadMap() {
      if (!mapContainerRef.current) return;

      try {
        const ml: any = await import("maplibre-gl");
        const maplibregl = ml.default || ml;
        maplibreModuleRef.current = maplibregl;

        if (isCancelled || !mapContainerRef.current) return;

        // Clean CartoDB Dark Matter style without any font or WebGL font dependencies
        const midnightStyle: any = {
          version: 8,
          sources: {
            "dark-basemap": {
              type: "raster",
              tiles: [
                "https://a.basemaps.cartocdn.com/rastertiles/dark_all/{z}/{x}/{y}.png",
                "https://b.basemaps.cartocdn.com/rastertiles/dark_all/{z}/{x}/{y}.png",
                "https://c.basemaps.cartocdn.com/rastertiles/dark_all/{z}/{x}/{y}.png",
                "https://d.basemaps.cartocdn.com/rastertiles/dark_all/{z}/{x}/{y}.png",
              ],
              tileSize: 256,
              attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
              maxzoom: 19,
            },
          },
          layers: [
            {
              id: "dark-layer",
              type: "raster",
              source: "dark-basemap",
              minzoom: 0,
              maxzoom: 19,
              paint: {
                "raster-opacity": 0.98,
              },
            },
          ],
        };

        const MapConstructor = maplibregl.Map || maplibregl;
        const map = new MapConstructor({
          container: mapContainerRef.current,
          style: midnightStyle,
          center: [78.9629, 20.5937],
          zoom: 2.8,
          pitch: 20,
          bearing: 0,
          attributionControl: false,
          cooperativeGestures: true,
        });

        const NavControl = maplibregl.NavigationControl || (maplibregl as any).default?.NavigationControl;
        const FullControl = maplibregl.FullscreenControl || (maplibregl as any).default?.FullscreenControl;

        if (NavControl) map.addControl(new NavControl({ showCompass: true }), "top-right");
        if (FullControl) map.addControl(new FullControl(), "top-right");

        map.on("load", () => {
          if (!isCancelled) {
            setIsMapReady(true);
            map.resize();
          }
        });

        const handleResize = () => {
          if (mapInstanceRef.current) {
            mapInstanceRef.current.resize();
          }
        };

        window.addEventListener("resize", handleResize);
        setTimeout(() => map.resize(), 200);
        setTimeout(() => map.resize(), 800);

        mapInstanceRef.current = map;
      } catch (err) {
        console.warn("MapLibre dynamic import or initialization error:", err);
      }
    }

    loadMap();

    return () => {
      isCancelled = true;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update Markers whenever filtered destinations or selected destination changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    const maplibregl = maplibreModuleRef.current;
    if (!map || !maplibregl) return;

    // Clear existing markers
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    const MarkerConstructor = maplibregl.Marker || (maplibregl as any).default?.Marker;
    if (!MarkerConstructor) return;

    // Create custom gold markers for each destination
    filteredDestinations.forEach((dest) => {
      const isSelected = selectedDestination.id === dest.id;

      // Custom marker container
      const el = document.createElement("div");
      el.className = "custom-maplibre-gold-marker group cursor-pointer";
      el.style.width = "40px";
      el.style.height = "40px";
      el.style.display = "flex";
      el.style.alignItems = "center";
      el.style.justifyContent = "center";

      // Inner pulsating element
      el.innerHTML = `
        <div class="relative flex items-center justify-center">
          <div class="absolute w-7 h-7 rounded-full bg-[#D4A83F]/30 animate-ping"></div>
          <div class="w-8 h-8 rounded-full bg-[#192E5B] border-2 ${
            isSelected
              ? "border-[#FFFFFF] scale-125 shadow-lg shadow-[#D4A83F]/80 ring-2 ring-[#D4A83F]"
              : "border-[#D4A83F] shadow-md shadow-black/60"
          } flex items-center justify-center transition-all duration-300 transform hover:scale-125">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${
              isSelected ? "#FFFFFF" : "#D4A83F"
            }" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
          </div>
          <div class="absolute -bottom-6 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-[#192E5B]/90 backdrop-blur-md text-[10px] font-bold text-[#D4A83F] border border-[#D4A83F]/30 whitespace-nowrap shadow pointer-events-none opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all">
            ${dest.name}
          </div>
        </div>
      `;

      el.addEventListener("click", () => {
        handleSelectDestination(dest);
      });

      const marker = new MarkerConstructor({ element: el, anchor: "center" })
        .setLngLat(dest.coordinates)
        .addTo(map);

      markersRef.current.push(marker);
    });
  }, [filteredDestinations, selectedDestination, isMapReady]);

  const handleSelectDestination = (dest: MapDestination) => {
    setSelectedDestination(dest);
    setIsCardVisible(true);

    // Fly map camera with smooth cinematic transition
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo({
        center: dest.coordinates,
        zoom: dest.zoom || 6,
        pitch: 35,
        bearing: 15,
        speed: 1.2,
        curve: 1.4,
        essential: true,
      });
    }
  };

  const handleResetMap = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo({
        center: [78.9629, 20.5937],
        zoom: 2.8,
        pitch: 20,
        bearing: 0,
        speed: 1.2,
        essential: true,
      });
    }
  };

  return (
    <section
      className="py-24 md:py-32 px-4 sm:px-6 bg-[#0E1B38] text-white relative overflow-hidden"
      id="explore-the-world"
    >
      {/* Cinematic Ambient Glow Background */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#192E5B]/60 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#D4A83F]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#192E5B] border border-[#D4A83F]/30 text-[#D4A83F] text-xs font-semibold uppercase tracking-widest shadow-lg shadow-black/40 mb-4">
            <Globe2 className="w-3.5 h-3.5 text-[#D4A83F]" />
            <span>Interactive World Map</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif text-white tracking-tight leading-tight">
            EXPLORE THE WORLD
          </h2>

          <p className="mt-4 text-gray-300 text-sm sm:text-base leading-relaxed font-sans">
            Pan across the globe, click any gold destination marker to preview bespoke Aaradhya journeys, and customize your luxury dream getaway.
          </p>

          {/* Region Filter Tabs */}
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 mt-8 scrollbar-none">
            {REGION_TABS.map((tab) => {
              const isActive = activeRegion === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveRegion(tab.id);
                    const list = tab.id === "all" ? MAP_DESTINATIONS : MAP_DESTINATIONS.filter((d) => d.region === tab.id);
                    if (list.length > 0) {
                      handleSelectDestination(list[0]);
                    }
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-300 cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? "bg-[#D4A83F] text-[#192E5B] font-bold shadow-lg shadow-[#D4A83F]/30 scale-[1.03]"
                      : "bg-[#192E5B]/80 text-gray-300 hover:text-white hover:bg-[#192E5B] border border-white/10"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isActive ? "bg-[#192E5B]/20 text-[#192E5B]" : "bg-white/10 text-gray-400"}`}>
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Map Canvas Container */}
        <div className="relative w-full min-h-[520px] rounded-3xl overflow-hidden border border-[#D4A83F]/30 shadow-2xl shadow-black/80 bg-[#132347]">
          {/* Top Bar on Map */}
          <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
            <div className="px-3.5 py-2 rounded-2xl bg-[#192E5B]/90 backdrop-blur-md border border-[#D4A83F]/30 flex items-center gap-2 text-xs text-white shadow-xl">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D4A83F] animate-pulse" />
              <span className="font-semibold">{filteredDestinations.length} Key Destinations Live</span>
            </div>

            <button
              onClick={handleResetMap}
              className="p-2 rounded-2xl bg-[#192E5B]/90 hover:bg-[#192E5B] backdrop-blur-md border border-[#D4A83F]/30 text-gray-300 hover:text-[#D4A83F] transition-colors shadow-xl cursor-pointer"
              title="Reset World View"
              aria-label="Reset Map"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Destination Pill Carousel */}
          <div className="absolute top-16 left-4 right-4 sm:right-auto sm:max-w-md z-20 overflow-x-auto pb-2 scrollbar-none flex gap-1.5 pointer-events-auto">
            {filteredDestinations.slice(0, 6).map((dest) => (
              <button
                key={dest.id}
                onClick={() => handleSelectDestination(dest)}
                className={`px-3 py-1 rounded-xl text-xs whitespace-nowrap transition-all backdrop-blur-md flex items-center gap-1 cursor-pointer ${
                  selectedDestination.id === dest.id
                    ? "bg-[#D4A83F] text-[#192E5B] font-bold shadow-md shadow-[#D4A83F]/40"
                    : "bg-[#192E5B]/85 text-white/90 hover:bg-[#192E5B] border border-white/10"
                }`}
              >
                <MapPin className="w-3 h-3 text-current" />
                <span>{dest.name}</span>
              </button>
            ))}
          </div>

          {/* Real MapLibre Canvas Container */}
          <div
            ref={mapContainerRef}
            className="w-full h-[520px] sm:h-[580px] md:h-[640px] lg:h-[700px] z-10 relative"
          />

          {/* Destination Information Overlay Card */}
          <AnimatePresence>
            {isCardVisible && selectedDestination && (
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:w-[380px] md:w-[420px] z-30 bg-[#192E5B]/95 backdrop-blur-xl rounded-3xl border border-[#D4A83F]/40 shadow-2xl shadow-black/80 overflow-hidden text-white"
              >
                {/* Card Media Header */}
                <div className="relative h-44 sm:h-48 w-full overflow-hidden">
                  <Image
                    src={selectedDestination.image}
                    alt={selectedDestination.name}
                    fill
                    className="object-cover"
                    sizes="420px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#192E5B] via-[#192E5B]/30 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#192E5B]/90 backdrop-blur-md text-[#D4A83F] text-xs font-bold border border-[#D4A83F]/30 shadow">
                      <Sparkles className="w-3 h-3 text-[#D4A83F]" />
                      {selectedDestination.badge}
                    </span>

                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-semibold">
                      <Clock className="w-3 h-3 text-white/80" />
                      {selectedDestination.duration}
                    </span>
                  </div>

                  {/* Destination Title on Image */}
                  <div className="absolute bottom-3 left-4 right-4 z-10">
                    <span className="text-[11px] font-bold text-[#D4A83F] uppercase tracking-wider block">
                      {selectedDestination.country}
                    </span>
                    <h3 className="text-2xl font-bold font-serif text-white drop-shadow-sm">
                      {selectedDestination.name}
                    </h3>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 sm:p-6 space-y-4">
                  <p className="text-xs text-[#D4A83F] font-semibold italic">
                    {selectedDestination.tagline}
                  </p>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    {selectedDestination.description}
                  </p>

                  {/* Highlights Checklist */}
                  <div className="space-y-1.5 pt-2 border-t border-white/10">
                    {selectedDestination.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-gray-200">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#D4A83F] shrink-0" />
                        <span className="line-clamp-1">{h}</span>
                      </div>
                    ))}
                  </div>

                  {/* Action CTA */}
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                    <span className="text-xs text-[#D4A83F] font-semibold flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Custom Tailored
                    </span>

                    <Link
                      href={`/contact?destination=${encodeURIComponent(selectedDestination.name)}`}
                      className="px-5 py-2.5 rounded-xl bg-[#D4A83F] hover:bg-[#c49833] text-[#192E5B] font-bold text-xs transition-all duration-300 shadow-lg shadow-[#D4A83F]/30 flex items-center gap-1.5 group/btn cursor-pointer"
                    >
                      <span>EXPLORE JOURNEY</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
