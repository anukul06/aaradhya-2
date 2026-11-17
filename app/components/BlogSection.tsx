"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Calendar,
  Clock,
  User,
  ArrowRight,
  Share2,
  Bookmark,
  CheckCircle2,
  MapPin,
  Sparkles,
  Plane,
  Heart,
  BookOpen,
} from "lucide-react";

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: "all" | "guides" | "honeymoon" | "tips" | "culture" | "luxury";
  categoryLabel: string;
  excerpt: string;
  image: string;
  author?: {
    name: string;
    role: string;
    avatar?: string;
  };
  date: string;
  readTime: string;
  destinationTag: string;
  featured?: boolean;
  content: {
    intro: string;
    sections: {
      heading: string;
      body: string;
      bulletPoints?: string[];
    }[];
    proTip: string;
    recommendedItinerary: string;
  };
}

export const blogPosts: BlogPost[] = [
  {
    id: "kashmir-guide",
    slug: "ultimate-kashmir-travel-guide",
    title: "The Ultimate Kashmir Travel Guide: From Dal Lake Shikaras to Gulmarg Snows",
    category: "guides",
    categoryLabel: "Travel Guides",
    featured: true,
    excerpt:
      "Experience heaven on earth: wake up on a wooden cedar houseboat, glide past floating lotus gardens, and ascend to Apharwat peak at 14,000 feet.",
    image: "/media/blog-kashmir.webp",
    author: {
      name: "Aarav Sharma",
      role: "Senior Destination Curator",
    },
    date: "Sep 4, 2026",
    readTime: "6 min read",
    destinationTag: "Kashmir, India",
    content: {
      intro:
        "There is a timeless saying etched on the Shalimar Bagh pavilion: 'If there is a paradise on earth, it is this, it is this, it is this.' Kashmir in all its seasons—from the bloom of spring tulips and golden autumn Chinar leaves to the pristine white powder of winter Gulmarg—remains India's most poetic escape.",
      sections: [
        {
          heading: "1. The Magic of a Morning Shikara Ride on Dal Lake",
          body: "The true soul of Srinagar awakens at 5:30 AM on the tranquil waters of Dal Lake. Drifting past the floating vegetable market where vendors barter in wooden Shikaras against the backdrop of the Zabarwan range is an unmatched meditative experience.",
          bulletPoints: [
            "Opt for heritage houseboats docked near Nagin Lake for serene exclusivity.",
            "Sip authentic saffron Kahwa brewed with crushed almonds and green cardamom.",
            "Visit the historic floating post office and artisan Pashmina weavers.",
          ],
        },
        {
          heading: "2. Conquering the Gulmarg Gondola & Alpine Meadows",
          body: "Gulmarg isn't just for skiers; it offers one of the world's highest cable car systems. Phase 1 takes you to Kongdoori at 8,530 ft, while Phase 2 ascends to the majestic Apharwat Peak at nearly 13,800 ft with panoramic views extending toward Nanga Parbat.",
          bulletPoints: [
            "Always pre-book Phase 2 Gondola tickets at least 2 weeks in advance.",
            "Try snowmobiling and guided alpine meadow treks in the summer months.",
            "Stay in cedar-wood chalets with panoramic snow-capped mountain balconies.",
          ],
        },
        {
          heading: "3. The Valley of Shepherds: Pahalgam & Betaab Valley",
          body: "Follow the gushing Lidder River to Pahalgam. Surrounded by towering pine forests and snow-melt streams, this valley serves as the gateway to pristine Aru Valley and the dramatic Betaab Valley meadows.",
        },
      ],
      proTip:
        "Spring (April-May) brings the vibrant Tulip Garden in full bloom, while Autumn (October-November) offers radiant crimson Chinar trees without heavy winter crowds.",
      recommendedItinerary: "5 Nights / 6 Days: Srinagar (2N) + Gulmarg (1N) + Pahalgam (2N)",
    },
  },
  {
    id: "bali-hidden-gems",
    slug: "hidden-gems-in-bali-waterfalls-secret-beaches",
    title: "10 Hidden Gems in Bali Most Tourists Miss: Sacred Waterfalls & Secret Beaches",
    category: "culture",
    categoryLabel: "Hidden Gems",
    featured: false,
    excerpt:
      "Step off the beaten path in the Island of Gods. Discover secluded jungle plunge pools, ancient stone carvings, and tranquil sunrise viewpoints.",
    image: "/media/blog-bali.webp",
    author: {
      name: "Priya Nair",
      role: "Global Travel Specialist",
    },
    date: "Aug 28, 2026",
    readTime: "5 min read",
    destinationTag: "Bali, Indonesia",
    content: {
      intro:
        "While Seminyak and Canggu bustle with beach clubs and trendy cafes, the true mystical heartbeat of Bali thrives in its hidden rainforest gorges, sacred water temples, and cliffside secret coves.",
      sections: [
        {
          heading: "1. The Sacred Gorges of Tukad Cepung & Tibumana",
          body: "Hidden inside a circular rock cave where the midday sun pierces through rising mist, Tukad Cepung waterfall feels like stepping into a mythical realm. Nearby, Tibumana offers a serene emerald swimming lagoon framed by hanging jungle vines.",
          bulletPoints: [
            "Visit before 9:00 AM to enjoy the waterfalls entirely to yourself.",
            "Hire a local Balinese driver to navigate winding rural jungle paths.",
            "Wear water shoes for safe walking along river boulders.",
          ],
        },
        {
          heading: "2. The Peaceful Serenity of Sidemen Valley",
          body: "Reminiscent of Ubud from 30 years ago, Sidemen is a lush agricultural haven of emerald green terraced rice paddies with the imposing Mount Agung volcano looming majestically on the horizon.",
        },
      ],
      proTip:
        "Combine your Bali itinerary with a 2-day escape to Nusa Ceningan and Nusa Penida for swimming with giant manta rays.",
      recommendedItinerary: "7 Nights / 8 Days: Ubud (3N) + Sidemen (2N) + Uluwatu Luxury (2N)",
    },
  },
  {
    id: "travel-tips-packing",
    slug: "executive-travel-packing-and-visa-guide",
    title: "The Essential Luxury Packing & Visa Checklist for European Escapes",
    category: "tips",
    categoryLabel: "Travel Tips",
    featured: false,
    excerpt:
      "Expert tips on mastering Schengen visa appointments, multi-currency forex strategies, smart capsule wardrobes, and travel insurance essentials.",
    image: "/media/blog-tips.webp",
    author: {
      name: "Karan Verma",
      role: "Visa & Logistics Director",
    },
    date: "Aug 20, 2026",
    readTime: "4 min read",
    destinationTag: "Europe & Global",
    content: {
      intro:
        "Seamless international travel isn't an accident—it's the result of smart preparation. From navigating strict Schengen visa requirements to curating an ultra-efficient luxury travel capsule, here is our master playbook.",
      sections: [
        {
          heading: "1. The 90-Day Schengen Visa Strategy",
          body: "Schengen appointments fill up rapidly during peak summer and autumn seasons. Applying 90 days before your intended travel date ensures peace of mind and avoids express premium fees.",
          bulletPoints: [
            "Ensure flight and hotel bookings are fully verifiable with confirmed booking vouchers.",
            "Maintain consistent 6-month bank statements with clear salary / business inflows.",
            "Secure comprehensive travel medical insurance with minimum €30,000 coverage.",
          ],
        },
        {
          heading: "2. Smart Forex Cards vs International Credit Cards",
          body: "Zero forex markup credit cards are ideal for European boutique hotels and fine dining, while a multi-currency prepaid card ensures zero fee ATM withdrawals across different currencies.",
        },
      ],
      proTip:
        "Always carry digital cloud backups and laminated physical copies of your passport data page, visa, and insurance certificates.",
      recommendedItinerary: "Custom Multi-City Europe: Paris + Swiss Alps + Rome",
    },
  },
  {
    id: "maldives-stay-comparison",
    slug: "overwater-villa-vs-beach-bungalow-maldives",
    title: "Overwater Villas vs Beach Bungalows: Which Maldives Stay is Right for You?",
    category: "honeymoon",
    categoryLabel: "Honeymoon & Romance",
    featured: false,
    excerpt:
      "Compare direct ocean ladder access, privacy levels, coral reef snorkeling, and sea plane transfer perks to select your ultimate island stay.",
    image: "/media/pkg-honeymoon.webp",
    author: {
      name: "Sneha Reddy",
      role: "Romance & Honeymoon Lead",
    },
    date: "Aug 12, 2026",
    readTime: "7 min read",
    destinationTag: "Maldives",
    content: {
      intro:
        "Choosing between stepping directly from your private sun-deck into a turquoise lagoon or walking out onto powdery white sands shaded by coconut palms is the sweetest dilemma in luxury travel.",
      sections: [
        {
          heading: "1. The Overwater Villa Experience: Pure Romance",
          body: "Perched on stilts above crystalline waters, overwater villas offer glass floor viewing panels, private infinity plunge pools, and uninterrupted horizon sunsets.",
          bulletPoints: [
            "Best for honeymooners and couples seeking ultimate privacy.",
            "Direct ladder access to private house reefs for snorkeling.",
            "Floating breakfast in your pool delivered by personal butler.",
          ],
        },
        {
          heading: "2. The Beach Villa Advantage: Lush Tropical Charm",
          body: "Beach bungalows feature private walled tropical gardens, outdoor open-air rain showers, and immediate access to sun loungers on white sands.",
          bulletPoints: [
            "Ideal for travelers who prefer natural shade and spacious layouts.",
            "Often closer to the resort's signature restaurants and spa pavilions.",
          ],
        },
      ],
      proTip:
        "The smart traveler choice: Book a 'Split Stay' package (2 Nights in a Beach Villa + 3 Nights in a Sunset Water Villa) for the best of both worlds!",
      recommendedItinerary: "5 Nights / 6 Days: All-Inclusive Premium Resort with Seaplane Transfers",
    },
  },
  {
    id: "rajasthan-royal-heritage",
    slug: "royal-palace-heritage-tour-rajasthan",
    title: "Living Like Royalty: A 7-Day Royal Palace Tour Through Rajasthan",
    category: "culture",
    categoryLabel: "Heritage & Culture",
    featured: false,
    excerpt:
      "Journey through Udaipur's floating lake palaces, Jodhpur's blue ramparts, and luxury desert glamping under starlit Jaisalmer skies.",
    image: "/media/dest-rajasthan.webp",
    author: {
      name: "Vikram Rathore",
      role: "Heritage Expedition Guide",
    },
    date: "Jul 30, 2026",
    readTime: "6 min read",
    destinationTag: "Rajasthan, India",
    content: {
      intro:
        "Rajasthan is a grand living tapestry of valour, chivalry, and breathtaking architecture. Exploring its magnificent forts and residing in authentic heritage palaces transforms travel into timeless storytelling.",
      sections: [
        {
          heading: "1. The Venice of the East: Romantic Udaipur",
          body: "Cruising Lake Pichola as the sun sets behind the Aravali hills and casts golden light across the City Palace and Jag Mandir is one of India's most cherished travel vignettes.",
          bulletPoints: [
            "Stay in authentic heritage havelis overlooking the lake.",
            "Enjoy private vintage car museum tours and royal crystal galleries.",
            "Dine on rooftop royal Rajasthani Thali accompanied by classical sitar music.",
          ],
        },
        {
          heading: "2. The Golden Mirage: Thar Desert Camp in Jaisalmer",
          body: "Leave city lights behind for luxury Swiss tents nestled amidst undulating golden sand dunes, complete with sunset camel caravans and folk Kalbelia fire dancers.",
        },
      ],
      proTip:
        "October through March offers crisp sunny days and cool pleasant evenings perfect for outdoor fort explorations.",
      recommendedItinerary: "6 Nights / 7 Days: Jaipur (2N) + Jodhpur (1N) + Udaipur (3N)",
    },
  },
  {
    id: "luxury-yacht-charters",
    slug: "mediterranean-private-yacht-charters",
    title: "The VIP Charter Guide: How to Cruise the Mediterranean & French Riviera in Style",
    category: "luxury",
    categoryLabel: "VIP & Luxury",
    featured: false,
    excerpt:
      "Everything you need to know about bespoke superyacht itineraries, secluded cove anchorages, and Michelin-starred seaside dining.",
    image: "/media/pkg-luxury.webp",
    author: {
      name: "Elena Rossi",
      role: "VIP Luxury Concierge",
    },
    date: "Jul 18, 2026",
    readTime: "5 min read",
    destinationTag: "Mediterranean & Monaco",
    content: {
      intro:
        "There is no greater expression of luxury travel than waking up to a different Mediterranean port each morning aboard a private chartered yacht with a dedicated captain and private chef.",
      sections: [
        {
          heading: "1. The Glamour of the French Riviera & Monaco",
          body: "Anchor off the dramatic red cliffs of the Esterel coastline before tendering into Saint-Tropez for lunch at Club 55, followed by evening fireworks over Monte Carlo harbor.",
          bulletPoints: [
            "Tailored daily itineraries with complete flexibility.",
            "Personalized onboard gourmet dining by private Michelin-trained chef.",
            "Water toys including Seabobs, jet skis, and paddleboards ready on demand.",
          ],
        },
      ],
      proTip:
        "September is the golden month in the Mediterranean: warm seas, vibrant coastal ambiance, and far fewer mega-yacht anchorages than July-August.",
      recommendedItinerary: "7 Nights Bespoke Charter: Nice -> Cannes -> St. Tropez -> Monaco",
    },
  },
];

const categoryFilters = [
  { id: "all", label: "All Stories" },
  { id: "guides", label: "Travel Guides" },
  { id: "honeymoon", label: "Honeymoon & Romance" },
  { id: "tips", label: "Travel Tips" },
  { id: "culture", label: "Culture & Heritage" },
  { id: "luxury", label: "VIP Luxury" },
];

export default function BlogSection() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);

  const filteredPosts =
    activeCategory === "all"
      ? blogPosts
      : blogPosts.filter((post) => post.category === activeCategory);

  const featuredPost = blogPosts.find((post) => post.featured) || blogPosts[0];

  const handleOpenReader = (post: BlogPost) => {
    setReadingPost(post);
  };

  const handlePlanThisTrip = (post: BlogPost) => {
    setReadingPost(null);
    const dest = post.destinationTag.split(",")[0].trim();
    router.push(`/contact?destination=${encodeURIComponent(dest)}`);
  };

  return (
    <section className="py-20 md:py-28 px-6 bg-gradient-to-b from-gray-50/50 via-white to-gray-50/30" id="travel-blog">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-accent text-xs font-semibold uppercase tracking-[0.25em] mb-2 block">
              Travel Stories & Insider Guides
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground font-serif leading-tight">
              Inspiration for Your Next Journey
            </h2>
            <p className="text-gray-400 mt-3 max-w-xl text-sm md:text-base">
              Expert travel guides, curated itineraries, packing secrets, and firsthand destination insights curated by our holiday specialists.
            </p>
          </div>

          <a
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-hover group shrink-0 transition-colors"
          >
            <span>View All Articles</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Category Filters */}
        <div className="flex items-center justify-start gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {categoryFilters.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-accent text-white shadow-md shadow-accent/20 scale-[1.02]"
                    : "bg-white text-gray-600 hover:text-accent hover:bg-gray-100 border border-gray-200/80"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Featured Story (Shown if "all" or matching category) */}
        {activeCategory === "all" && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div
              onClick={() => handleOpenReader(featuredPost)}
              className="group relative bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-accent/10 transition-all duration-500 cursor-pointer grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Featured Image */}
              <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto min-h-[320px] overflow-hidden">
                <Image
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:hidden" />
                <div className="absolute top-4 left-4 z-10">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-accent text-white font-semibold text-xs shadow-md">
                    <Sparkles className="w-3.5 h-3.5" />
                    Featured Story
                  </span>
                </div>
              </div>

              {/* Featured Content */}
              <div className="lg:col-span-5 p-8 md:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
                    <span className="px-2.5 py-1 rounded-md bg-accent/10 text-accent font-semibold">
                      {featuredPost.categoryLabel}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {featuredPost.readTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {featuredPost.date}
                    </span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-foreground font-serif leading-snug group-hover:text-accent transition-colors mb-3">
                    {featuredPost.title}
                  </h3>

                  <p className="text-gray-500 text-sm leading-relaxed mb-6">
                    {featuredPost.excerpt}
                  </p>
                </div>

                <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs text-gray-400 font-medium flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-accent" />
                    <span>Aaradhya Curated Story</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-accent group-hover:gap-2.5 transition-all">
                    <span>Read Full Story</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              onClick={() => handleOpenReader(post)}
              className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-accent/10 transition-all duration-300 flex flex-col cursor-pointer"
            >
              {/* Card Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-foreground font-semibold text-xs shadow-sm">
                    {post.categoryLabel}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md text-white text-[11px] font-medium flex items-center gap-1">
                    <Clock className="w-3 h-3 text-white/80" />
                    {post.readTime}
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-gray-400 mb-2.5">
                    <span className="flex items-center gap-1 text-accent font-medium">
                      <MapPin className="w-3.5 h-3.5" />
                      {post.destinationTag}
                    </span>
                    <span>•</span>
                    <span>{post.date}</span>
                  </div>

                  <h3 className="text-lg font-bold text-foreground font-serif leading-snug group-hover:text-accent transition-colors mb-2.5 line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-gray-500 text-xs leading-relaxed line-clamp-3 mb-4">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
                  <span className="text-xs text-gray-400 font-medium flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-accent" />
                    <span>Curated Guide</span>
                  </span>

                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent group-hover:translate-x-0.5 transition-transform">
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Full Article Reader Modal */}
      <AnimatePresence>
        {readingPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setReadingPost(null)}
              className="fixed inset-0 bg-black/70 backdrop-blur-md"
            />

            {/* Article Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col my-auto border border-gray-100"
            >
              {/* Article Hero Media */}
              <div className="relative h-64 sm:h-80 shrink-0">
                <Image
                  src={readingPost.image}
                  alt={readingPost.title}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                {/* Close Button */}
                <button
                  onClick={() => setReadingPost(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/80 transition-colors z-20 cursor-pointer shadow-lg"
                  aria-label="Close article"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Article Header Details */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 rounded-full bg-accent text-white text-xs font-semibold shadow-sm">
                      {readingPost.categoryLabel}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-medium">
                      {readingPost.destinationTag}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white font-serif leading-tight">
                    {readingPost.title}
                  </h2>

                  <div className="flex items-center gap-3 text-xs text-white/80 mt-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-accent" />
                      {readingPost.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-accent" />
                      {readingPost.readTime}
                    </span>
                  </div>
                </div>
              </div>

              {/* Article Content Body */}
              <div className="p-6 sm:p-10 overflow-y-auto flex-1 space-y-6 text-gray-700 leading-relaxed text-sm md:text-base">
                {/* Intro paragraph */}
                <p className="text-base md:text-lg font-serif italic text-gray-600 border-l-4 border-accent pl-4 py-1">
                  "{readingPost.content.intro}"
                </p>

                {/* Subsections */}
                {readingPost.content.sections.map((section, idx) => (
                  <div key={idx} className="space-y-3 pt-2">
                    <h3 className="text-xl font-bold text-foreground font-serif">
                      {section.heading}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {section.body}
                    </p>
                    {section.bulletPoints && (
                      <ul className="space-y-2 bg-gray-50 rounded-2xl p-4 border border-gray-100">
                        {section.bulletPoints.map((point, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2 text-xs md:text-sm text-gray-700">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}

                {/* Pro-Tip Callout Banner */}
                <div className="bg-accent/5 rounded-2xl p-5 border border-accent/15 flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-accent uppercase tracking-wider mb-1">
                      Aaradhya Travel Pro-Tip:
                    </h4>
                    <p className="text-xs md:text-sm text-gray-700">
                      {readingPost.content.proTip}
                    </p>
                  </div>
                </div>

                {/* Itinerary CTA Card */}
                <div className="bg-gradient-to-r from-accent to-[#213e7a] text-white rounded-2xl p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <span className="text-white/80 text-xs font-semibold uppercase tracking-wider block mb-1">
                      Ready to experience this?
                    </span>
                    <h4 className="text-lg font-bold font-serif">
                      {readingPost.content.recommendedItinerary}
                    </h4>
                    <p className="text-xs text-white/80 mt-1">
                      Customize this exact itinerary with verified stays, chauffeur transfers & transparent pricing.
                    </p>
                  </div>

                  <button
                    onClick={() => handlePlanThisTrip(readingPost)}
                    className="px-6 py-3 bg-white text-accent font-bold text-xs rounded-xl hover:bg-gray-100 transition-all shrink-0 shadow-md cursor-pointer"
                  >
                    Customize This Trip Plan
                  </button>
                </div>
              </div>

              {/* Modal Bottom Bar */}
              <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                <span className="flex items-center gap-1.5 text-gray-600 font-medium">
                  <Sparkles className="w-3.5 h-3.5 text-accent" />
                  <span>Aaradhya Travel Journal · Curated Guides</span>
                </span>
                <button
                  onClick={() => setReadingPost(null)}
                  className="font-semibold text-foreground hover:text-accent transition-colors cursor-pointer"
                >
                  Close Article
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
