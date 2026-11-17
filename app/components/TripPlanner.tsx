"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search, Sparkles, MapPin, Calendar, Users, ArrowRight } from "lucide-react";

export default function TripPlanner() {
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [dates, setDates] = useState("");
  const [guests, setGuests] = useState("");

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const params = new URLSearchParams();
    if (destination.trim()) params.set("destination", destination.trim());
    if (dates.trim()) params.set("dates", dates.trim());
    if (guests.trim()) params.set("travelers", guests.trim());

    const queryString = params.toString();
    router.push(queryString ? `/contact?${queryString}` : "/contact");
  };

  const handleTagClick = (tag: string) => {
    setDestination(tag);
    router.push(`/contact?destination=${encodeURIComponent(tag)}`);
  };

  return (
    <section className="relative -mt-20 z-20 px-6" id="trip-planner">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="glass rounded-2xl p-6 md:p-8 shadow-2xl shadow-black/5 border border-gray-100"
        >
          {/* Header */}
          <div className="flex items-center gap-2 mb-5">
            <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-accent" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                AI Trip Planner
              </h2>
              <p className="text-xs text-gray-400">
                Tell us your dream destination & customize your journey
              </p>
            </div>
          </div>

          {/* Search Form */}
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5 relative">
              <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
              <input
                type="text"
                placeholder="Where do you want to go?"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full pl-10 pr-4 py-3.5 bg-gray-50 border border-gray-100 rounded-xl text-sm text-foreground placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/30 transition-all"
              />
            </div>
            <div className="md:col-span-3 relative">
              <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
              <input
                type="text"
                placeholder="Travel dates (e.g. Oct 2026)"
                value={dates}
                onChange={(e) => setDates(e.target.value)}
                className="w-full pl-10 pr-4 py-3.5 bg-gray-50 border border-gray-100 rounded-xl text-sm text-foreground placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/30 transition-all"
              />
            </div>
            <div className="md:col-span-2 relative">
              <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
              <input
                type="text"
                placeholder="Guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full pl-10 pr-4 py-3.5 bg-gray-50 border border-gray-100 rounded-xl text-sm text-foreground placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/30 transition-all"
              />
            </div>
            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-accent text-white font-semibold rounded-xl hover:bg-accent-hover transition-all duration-300 hover:shadow-lg hover:shadow-accent/25 active:scale-[0.98] cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span className="text-sm">Plan Trip</span>
              </button>
            </div>
          </form>

          {/* Quick Tags */}
          <div className="flex flex-wrap items-center gap-2 mt-4">
            <span className="text-xs text-gray-400 mr-1">Popular:</span>
            {[
              "Kashmir",
              "Goa",
              "Maldives",
              "Dubai",
              "Bali",
              "Switzerland",
              "Paris",
            ].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => handleTagClick(tag)}
                className="px-3 py-1.5 bg-gray-50 text-xs font-medium text-gray-600 rounded-lg hover:bg-accent/10 hover:text-accent transition-all border border-gray-100 cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
