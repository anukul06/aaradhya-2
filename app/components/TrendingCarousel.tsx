"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight, MapPin, Star } from "lucide-react";

const trending = [
  {
    image: "/media/dest-kerala.webp",
    title: "Kerala",
    location: "God's Own Country, South India",
    rating: 4.9,
    days: "5 Days",
    description: "Cruise through emerald backwaters, lush tea estates in Munnar, and tranquil beaches.",
    category: "domestic" as const,
  },
  {
    image: "/media/hero-maldives.webp",
    title: "Maldives",
    location: "Indian Ocean Paradise",
    rating: 5.0,
    days: "7 Days",
    description: "Private overwater ocean suites, coral reef diving, and serene crystal-clear lagoons.",
    category: "international" as const,
  },
  {
    image: "/media/dest-rajasthan.webp",
    title: "Rajasthan",
    location: "Land of Kings, North India",
    rating: 4.8,
    days: "6 Days",
    description: "Majestic palace hotels, camel desert safaris in Jaisalmer, and vibrant heritage forts.",
    category: "domestic" as const,
  },
  {
    image: "/media/dest-dubai.webp",
    title: "Dubai",
    location: "United Arab Emirates",
    rating: 4.9,
    days: "5 Days",
    description: "Futuristic skyscrapers, desert dune bashing, luxury yacht cruises, and world-class shopping.",
    category: "international" as const,
  },
  {
    image: "/media/dest-bali.webp",
    title: "Bali",
    location: "Island of Gods, Indonesia",
    rating: 4.8,
    days: "8 Days",
    description: "Lush tropical jungle villas in Ubud, iconic sea temples, and stunning golden sunsets.",
    category: "international" as const,
  },
  {
    image: "/media/dest-goa.webp",
    title: "Goa",
    location: "Pearl of the Orient, West India",
    rating: 4.7,
    days: "4 Days",
    description: "Pristine white beaches, heritage Portuguese villas, beach sundowners, and lively nightlife.",
    category: "domestic" as const,
  },
];

export default function TrendingCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [hasMoved, setHasMoved] = useState(false);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setHasMoved(false);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    if (Math.abs(walk) > 5) {
      setHasMoved(true);
    }
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <div className="relative select-none" id="trending-carousel">
      {/* Navigation */}
      <div className="flex justify-end gap-2 mb-6">
        <button
          onClick={() => scroll("left")}
          className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-foreground/50 hover:text-accent hover:border-accent/30 transition-all cursor-pointer"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={() => scroll("right")}
          className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-foreground/50 hover:text-accent hover:border-accent/30 transition-all cursor-pointer"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Cards Scroll Container */}
      <div
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        className={`flex gap-5 overflow-x-auto scrollbar-hide pb-4 snap-x snap-mandatory ${
          isDragging ? "cursor-grabbing select-none" : "cursor-grab"
        }`}
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {trending.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="flex-none w-[300px] snap-start"
          >
            <Link
              href={`/contact?destination=${encodeURIComponent(item.title)}`}
              onClick={(e) => {
                if (hasMoved) e.preventDefault();
              }}
              draggable={false}
              className="group block w-full text-left cursor-pointer focus:outline-none select-none"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[3/4] bg-gray-100 shadow-md group-hover:shadow-xl transition-shadow duration-300">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  draggable={false}
                  className="object-cover group-hover:scale-105 transition-transform duration-700 pointer-events-none select-none"
                  sizes="300px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

                {/* Rating Badge */}
                <div className="absolute top-4 left-4 flex items-center gap-1 bg-black/40 backdrop-blur-md rounded-lg px-2.5 py-1 pointer-events-none border border-white/10">
                  <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                  <span className="text-white text-xs font-semibold">
                    {item.rating}
                  </span>
                </div>

                {/* Duration Badge */}
                <div className="absolute top-4 right-4 bg-[#D4A83F] backdrop-blur-md rounded-lg px-2.5 py-1 pointer-events-none shadow-sm">
                  <span className="text-[#192E5B] text-xs font-bold">
                    {item.days}
                  </span>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-5 pointer-events-none">
                  <h3 className="text-xl font-bold text-white font-serif tracking-tight drop-shadow-sm">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#D4A83F]" />
                    <span className="text-white/80 text-xs font-medium">
                      {item.location}
                    </span>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 group-hover:text-amber-200 group-hover:gap-2.5 transition-all">
                      Customize This Trip
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
