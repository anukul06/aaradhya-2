"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import DestinationCard from "../components/DestinationCard";
import SectionHeading from "../components/SectionHeading";
import PlanCustomizationModal, { SelectedPlanDetails } from "../components/PlanCustomizationModal";

const internationalDestinations = [
  {
    image: "/media/hero-paris.webp",
    title: "Paris",
    location: "France, Europe",
    duration: "6 Nights / 7 Days",
    description:
      "The City of Light beckons with the Eiffel Tower, Louvre Museum, charming cafés, and boulevards steeped in art and history.",
  },
  {
    image: "/media/hero-maldives.webp",
    title: "Maldives",
    location: "Indian Ocean",
    duration: "5 Nights / 6 Days",
    description:
      "Crystal-clear lagoons, overwater bungalows, and pristine coral reefs — the ultimate tropical escape in the Indian Ocean.",
  },
  {
    image: "/media/dest-switzerland.webp",
    title: "Switzerland",
    location: "Central Europe",
    duration: "7 Nights / 8 Days",
    description:
      "Snow-capped Alpine peaks, pristine lakes, luxurious chalets, and scenic train rides through breathtaking mountain passes.",
  },
  {
    image: "/media/dest-dubai.webp",
    title: "Dubai",
    location: "United Arab Emirates",
    duration: "5 Nights / 6 Days",
    description:
      "A futuristic oasis where towering skyscrapers meet desert adventures, world-class shopping, and luxury dining experiences.",
  },
  {
    image: "/media/dest-bali.webp",
    title: "Bali",
    location: "Indonesia",
    duration: "7 Nights / 8 Days",
    description:
      "Emerald rice terraces, ancient temples, volcanic landscapes, and serene beaches — Indonesia's island of the gods awaits.",
  },
  {
    image: "/media/dest-switzerland.webp",
    title: "Singapore",
    location: "Southeast Asia",
    duration: "5 Nights / 6 Days",
    description:
      "A vibrant city-state blending futuristic architecture, world-class cuisine, lush gardens, and rich multicultural heritage.",
  },
];

export default function InternationalPageClient() {
  const [selectedPlan, setSelectedPlan] = useState<SelectedPlanDetails | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const handleOpenPlan = (dest: typeof internationalDestinations[0]) => {
    setSelectedPlan({
      title: dest.title,
      image: dest.image,
      location: dest.location,
      duration: dest.duration,
      description: dest.description,
      category: "international",
    });
    setIsModalOpen(true);
  };

  return (
    <main id="main-content" className="bg-white">
      {/* Hero Banner */}
      <section className="relative h-[55vh] min-h-[420px] overflow-hidden">
        <Image
          src="/media/hero-paris.webp"
          alt="International Destinations"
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
            Go Global
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight">
            International Escapes
          </h1>
          <p className="text-white/80 mt-3.5 max-w-lg text-sm sm:text-base leading-relaxed">
            Discover the world&apos;s most enchanting destinations with curated luxury travel experiences.
          </p>
        </motion.div>
      </section>

      {/* Destinations Grid */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-white" id="international-destinations">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            label="Our Destinations"
            title="World-Class Experiences"
            description="From European elegance to tropical paradises, explore our handpicked international destinations that promise extraordinary memories."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {internationalDestinations.map((dest, i) => (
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
