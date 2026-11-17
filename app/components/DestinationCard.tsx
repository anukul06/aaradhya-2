"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";

interface DestinationCardProps {
  image: string;
  title: string;
  description: string;
  href?: string;
  index: number;
  onSelectPlan?: () => void;
}

export default function DestinationCard({
  image,
  title,
  description,
  href,
  index,
  onSelectPlan,
}: DestinationCardProps) {
  const content = (
    <div className="group block cursor-pointer" id={`destination-card-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="relative overflow-hidden rounded-2xl aspect-[4/5] bg-gray-100">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <div className="flex items-center gap-1.5 mb-1.5">
            <MapPin className="w-3.5 h-3.5 text-accent" />
            <span className="text-white text-base sm:text-lg font-bold tracking-tight">
              {title}
            </span>
          </div>
          <p className="text-white/75 text-xs sm:text-sm line-clamp-2 leading-relaxed">{description}</p>
        </div>

        {/* Hover CTA */}
        <div className="absolute top-4 right-4 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <div className="w-9 h-9 bg-accent rounded-xl flex items-center justify-center shadow-lg shadow-accent/30">
            <ArrowUpRight className="w-4 h-4 text-white" />
          </div>
        </div>
      </div>

      {/* Button below card */}
      <div className="mt-3.5">
        <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-accent group-hover:gap-2.5 transition-all">
          Get Complete Details
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
    >
      {onSelectPlan ? (
        <button
          type="button"
          onClick={onSelectPlan}
          className="w-full text-left cursor-pointer focus:outline-none"
        >
          {content}
        </button>
      ) : href ? (
        <Link href={href}>{content}</Link>
      ) : (
        content
      )}
    </motion.div>
  );
}
