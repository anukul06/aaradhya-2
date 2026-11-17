"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Compass } from "lucide-react";

export default function BlogPageClient() {
  return (
    <main id="main-content" className="bg-white">
      {/* Hero Banner */}
      <section className="relative h-[65vh] min-h-[480px] overflow-hidden flex items-center justify-center">
        <Image
          src="/media/blog-kashmir.webp"
          alt="Travel Stories & Guides - Aaradhya Travel"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="legacy-hero-copy relative z-10 text-center px-6 max-w-2xl mx-auto flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 text-xs font-semibold uppercase tracking-[0.25em] mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Travel Stories & Guides</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold text-white tracking-tight uppercase">
            Coming Soon
          </h1>

          <p className="text-white/80 mt-5 text-sm sm:text-base leading-relaxed max-w-lg font-normal">
            We are curating immersive travel stories, insider destination guides, packing playbooks, and bespoke travel journals. Stay tuned!
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-accent text-white font-semibold text-xs sm:text-sm uppercase tracking-wider rounded-xl hover:bg-accent-hover transition-all duration-300 shadow-lg hover:shadow-accent/30"
            >
              <Compass className="w-4 h-4" />
              <span>Explore Destinations</span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/15 backdrop-blur-md border border-white/30 text-white font-semibold text-xs sm:text-sm uppercase tracking-wider rounded-xl hover:bg-white/25 transition-all duration-300"
            >
              <span>Plan A Trip</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Subtle Information Section */}
      <section className="py-20 px-6 bg-white text-center">
        <div className="max-w-xl mx-auto">
          <span className="text-xs font-semibold text-accent uppercase tracking-[0.25em] block mb-2">
            Aaradhya Travel Journal
          </span>
          <h2 className="text-2xl font-bold text-foreground tracking-tight mb-4">
            Inspiring Your Next Journey
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed mb-6">
            In the meantime, feel free to browse our domestic and international packages or reach out directly to our travel specialists to plan your personalized journey.
          </p>
          <div className="flex justify-center gap-6 text-xs font-semibold text-accent">
            <Link href="/domestic" className="hover:underline">
              Domestic Wonders →
            </Link>
            <Link href="/international" className="hover:underline">
              International Escapes →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
