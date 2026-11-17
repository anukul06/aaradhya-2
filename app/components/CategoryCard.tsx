"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface CategoryCardProps {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  href: string;
  index: number;
}

export default function CategoryCard({
  title,
  subtitle,
  description,
  image,
  href,
  index,
}: CategoryCardProps) {
  return (
    <div className="w-full">
      <Link href={href} className="group block relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all" id={`category-${title.toLowerCase().replace(/\s+/g, '-')}`}>
        <div className="relative aspect-[16/9] md:aspect-[2/1]">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />

          <div className="absolute inset-0 flex flex-col justify-center p-8 md:p-12">
            <span className="text-amber-300 text-xs font-bold uppercase tracking-[0.25em] mb-2 drop-shadow-sm">
              {subtitle}
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2.5 tracking-tight drop-shadow-sm">
              {title}
            </h3>
            <p className="text-white/80 text-sm max-w-md mb-5 leading-relaxed">
              {description}
            </p>
            <div className="flex items-center gap-2 text-amber-300 font-semibold text-sm group-hover:gap-3 transition-all">
              <span>Explore Destinations</span>
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
