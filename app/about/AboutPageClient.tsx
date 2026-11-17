"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Target, Eye, Award, Users, Globe, Calendar } from "lucide-react";
import SectionHeading from "../components/SectionHeading";

const stats = [
  { icon: Users, value: "10,000+", label: "Happy Travelers" },
  { icon: Globe, value: "50+", label: "Destinations" },
  { icon: Award, value: "9+ yrs", label: "Years Experience" },
  { icon: Calendar, value: "5,000+", label: "Trips Planned" },
];

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To transform every journey into an extraordinary experience. We believe travel is not just about destinations — it's about the stories you create, the cultures you embrace, and the memories that last a lifetime.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To become India's most trusted and loved travel partner. We envision a world where every traveler, regardless of their budget, can access curated, meaningful, and seamless travel experiences.",
  },
];

export default function AboutPageClient() {
  return (
    <main id="main-content" className="bg-white">
      {/* Hero Banner */}
      <section className="relative h-[50vh] min-h-[350px] overflow-hidden">
        <Image
          src="/media/dest-switzerland.webp"
          alt="About Aaradhya Travel"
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
          className="legacy-hero-copy absolute inset-0 flex flex-col items-center justify-center text-center px-6 max-w-4xl mx-auto"
        >
          <span className="text-amber-300 text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] mb-3">
            Our Story
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight">
            About Aaradhya Travel
          </h1>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 bg-white border-b border-gray-100" id="about-stats">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 mx-auto bg-accent/8 rounded-xl flex items-center justify-center mb-3">
                  <stat.icon className="w-5 h-5 text-accent" />
                </div>
                <p className="text-3xl font-bold text-foreground tracking-tight">
                  {stat.value}
                </p>
                <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 md:py-28 px-6 bg-white" id="mission-vision">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            label="Who We Are"
            title="Crafting Extraordinary Journeys"
            description="Founded in Hyderabad with a passion for travel, Aaradhya Travel Services has been creating unforgettable experiences for over 9 years."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="p-8 rounded-2xl border border-gray-100 hover:border-accent/20 hover:shadow-lg transition-all duration-500 bg-white"
              >
                <div className="w-12 h-12 bg-accent/8 rounded-xl flex items-center justify-center mb-5">
                  <value.icon className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3 tracking-tight">
                  {value.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
