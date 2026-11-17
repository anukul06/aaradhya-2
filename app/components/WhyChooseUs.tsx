"use client";

import { motion } from "framer-motion";
import { Shield, Clock, Heart, Headphones } from "lucide-react";
import SectionHeading from "./SectionHeading";

const features = [
  {
    icon: Shield,
    title: "Trusted & Verified",
    description:
      "Every hotel, flight, and experience is vetted for quality. Travel with complete peace of mind.",
  },
  {
    icon: Clock,
    title: "Seamless Planning",
    description:
      "From visa assistance to custom itineraries, we handle every detail so you can focus on the journey.",
  },
  {
    icon: Heart,
    title: "Curated Luxury",
    description:
      "We don't just book trips — we craft experiences. Every journey is tailored to your unique preferences.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description:
      "Our travel concierge team is available round the clock. Wherever you are, we're just a call away.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28 px-6 bg-white" id="why-choose-us">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Why Aaradhya"
          title="Travel With Confidence"
          description="We believe in delivering not just trips, but transformative experiences that stay with you forever."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group p-6 rounded-2xl border border-gray-100 hover:border-accent/20 hover:shadow-xl hover:shadow-accent/5 transition-all duration-500 bg-white"
            >
              <div className="w-12 h-12 bg-accent/8 rounded-xl flex items-center justify-center mb-5 group-hover:bg-accent/15 transition-colors">
                <feature.icon className="w-5 h-5 text-accent" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
