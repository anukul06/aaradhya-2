"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  MapPin,
  Moon,
  Users,
  User,
  Phone,
  Mail,
  Calendar,
  Sparkles,
  CheckCircle2,
  MessageCircle,
  Sliders,
  Hotel,
  ShieldCheck,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { submitToFormspree } from "../lib/formspree";
import { contact } from "../lib/site-content";
import ContactNumbers from "./ContactNumbers";

export interface SelectedPlanDetails {
  title: string;
  image: string;
  description?: string;
  location?: string;
  duration?: string;
  category?: "domestic" | "international" | "package";
}

interface PlanCustomizationModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: SelectedPlanDetails | null;
}

const quickCustomizationTags = [
  "5-Star Resort / Villa Upgrade",
  "Private AC Vehicle with Chauffeur",
  "Houseboat / Private Cruise",
  "Flight & Airport Transfers",
  "Pure Veg / Jain Meals",
  "Couple / Candlelight Setup",
  "Kids & Senior-Friendly Pacing",
  "Adventure & Water Sports",
];

export default function PlanCustomizationModal({
  isOpen,
  onClose,
  plan,
}: PlanCustomizationModalProps) {
  const [formData, setFormData] = useState({
    destination: "",
    fullName: "",
    phone: "",
    email: "",
    nights: "5 Nights",
    members: "2",
    travelDate: "",
    hotelPreference: "4-Star Premium",
    customizationNotes: "",
    selectedTags: [] as string[],
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // When a plan is selected, prefix the destination as "Destination: [Plan Title]"
  useEffect(() => {
    if (plan) {
      setFormData((prev) => ({
        ...prev,
        destination: `Destination: ${plan.title}`,
        nights: plan.duration ? plan.duration.replace(" Days", " Nights") : "5 Nights",
      }));
      setSubmitted(false);
      setSubmitError(null);
    }
  }, [plan]);

  if (!isOpen || !plan) return null;

  const handleTagToggle = (tag: string) => {
    setFormData((prev) => {
      const exists = prev.selectedTags.includes(tag);
      const newTags = exists
        ? prev.selectedTags.filter((t) => t !== tag)
        : [...prev.selectedTags, tag];
      return { ...prev, selectedTags: newTags };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    const payload = {
      destination: formData.destination,
      packageName: plan?.title || "Customized Package",
      leadTravelerName: formData.fullName.trim(),
      name: formData.fullName.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim() || "Not provided",
      durationNights: formData.nights,
      travelersCount: formData.members,
      travelDate: formData.travelDate.trim() || "Flexible",
      hotelPreference: formData.hotelPreference,
      selectedAddOns: formData.selectedTags.length > 0 ? formData.selectedTags.join(", ") : "None",
      customizationNotes: formData.customizationNotes.trim() || "None",
      _subject: `Custom Trip Request: ${formData.destination} - ${formData.fullName}`.trim(),
    };

    const result = await submitToFormspree(payload);
    setIsSubmitting(false);

    if (result.ok) {
      setSubmitted(true);
    } else {
      setSubmitError(
        result.error || "Failed to submit request. Please try again or connect directly on WhatsApp."
      );
    }
  };

  const generateWhatsAppMessage = () => {
    const customTags =
      formData.selectedTags.length > 0
        ? `\n*Add-ons:* ${formData.selectedTags.join(", ")}`
        : "";
    const notes = formData.customizationNotes
      ? `\n*Customization Preferences:* ${formData.customizationNotes}`
      : "";

    const message = `*Trip Customization Enquiry - Aaradhya Travel*
---------------------------------------
*Selected Plan:* ${formData.destination}
*Lead Traveler Name:* ${formData.fullName || "Not provided"}
*Phone:* ${formData.phone || "Not provided"}
*Email:* ${formData.email || "Not provided"}
*Trip Duration:* ${formData.nights}
*Number of Members:* ${formData.members} Members
*Expected Travel Date:* ${formData.travelDate || "Flexible"}
*Hotel Preference:* ${formData.hotelPreference}${customTags}${notes}
---------------------------------------
Please share customized itinerary and best quote.`;

    return `${contact.whatsapp}?text=${encodeURIComponent(message)}`;
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/70 backdrop-blur-md"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.93, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.93, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col my-auto border border-gray-100"
        >
          {/* Header Banner with Selected Plan Media */}
          <div className="relative h-48 sm:h-56 shrink-0 bg-gray-900">
            <Image
              src={plan.image}
              alt={plan.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 800px"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/20" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/80 transition-colors z-20 cursor-pointer shadow-lg"
              aria-label="Close form"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header Content */}
            <div className="absolute bottom-5 left-6 right-6 z-10">
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent text-white text-xs font-semibold shadow-md">
                  <Sparkles className="w-3.5 h-3.5" />
                  Customizable Trip Plan
                </span>
                {plan.location && (
                  <span className="text-white/80 text-xs font-medium bg-black/40 px-2.5 py-1 rounded-full backdrop-blur-sm">
                    {plan.location}
                  </span>
                )}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white font-serif">
                Customize Your {plan.title} Plan
              </h2>
              {plan.description && (
                <p className="text-white/80 text-xs sm:text-sm mt-1 line-clamp-1 max-w-xl">
                  {plan.description}
                </p>
              )}
            </div>
          </div>

          {/* Form Body */}
          <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-4"
              >
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-emerald-900 font-serif">
                    Customization Request Received!
                  </h3>
                  <p className="text-sm text-emerald-700 mt-2 max-w-md mx-auto">
                    Thank you <strong>{formData.fullName || "Traveler"}</strong>. Our dedicated destination specialist for <strong>{plan.title}</strong> is preparing your customized itinerary for {formData.nights} and {formData.members} members.
                  </p>
                </div>

                <div className="bg-white rounded-xl p-4 border border-emerald-100 max-w-md mx-auto text-left text-xs space-y-1.5 text-gray-700">
                  <p><strong>Destination:</strong> {formData.destination}</p>
                  <p><strong>Duration:</strong> {formData.nights}</p>
                  <p><strong>Members:</strong> {formData.members} travelers</p>
                  {formData.travelDate && <p><strong>Travel Date:</strong> {formData.travelDate}</p>}
                  {formData.hotelPreference && <p><strong>Hotel Tier:</strong> {formData.hotelPreference}</p>}
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <a
                    href={generateWhatsAppMessage()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-6 py-3 bg-[#25D366] text-white font-semibold text-xs rounded-xl hover:bg-[#20bd5a] transition-all flex items-center justify-center gap-2 shadow-md shadow-[#25D366]/20 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Get Instant Quote on WhatsApp</span>
                  </a>
                  <button
                    onClick={onClose}
                    className="w-full sm:w-auto px-6 py-3 bg-gray-100 text-gray-700 font-semibold text-xs rounded-xl hover:bg-gray-200 transition-all cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* 1. Destination Field (Prefixed as "Destination: [Plan Name]") */}
                <div className="bg-accent/5 p-4 rounded-2xl border border-accent/15">
                  <label className="block text-xs font-bold text-accent uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-accent" />
                    Selected Destination Plan (Prefixed)
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={formData.destination}
                      onChange={(e) =>
                        setFormData({ ...formData, destination: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white border border-accent/30 rounded-xl text-sm font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent"
                      placeholder="Destination: Kerala"
                    />
                  </div>
                  <p className="text-[11px] text-gray-500 mt-1.5">
                    You can add specific cities or areas you wish to cover (e.g., <em>Munnar, Alleppey & Thekkady</em>).
                  </p>
                </div>

                {/* 2. Traveler Details */}
                <div>
                  <h4 className="text-xs font-bold text-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <User className="w-4 h-4 text-accent" />
                    Traveler Information
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Rajesh Sharma"
                        value={formData.fullName}
                        onChange={(e) =>
                          setFormData({ ...formData, fullName: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-foreground placeholder:text-gray-400 focus:outline-none focus:border-accent focus:bg-white transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-foreground placeholder:text-gray-400 focus:outline-none focus:border-accent focus:bg-white transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="rajesh@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-foreground placeholder:text-gray-400 focus:outline-none focus:border-accent focus:bg-white transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* 3. Trip Specifications: Nights, Members, Dates */}
                <div>
                  <h4 className="text-xs font-bold text-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <Sliders className="w-4 h-4 text-accent" />
                    Trip Specifications
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {/* Nights Duration */}
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1 flex items-center gap-1">
                        <Moon className="w-3.5 h-3.5 text-accent" />
                        How Many Nights? *
                      </label>
                      <select
                        value={formData.nights}
                        onChange={(e) =>
                          setFormData({ ...formData, nights: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-foreground focus:outline-none focus:border-accent focus:bg-white transition-all"
                      >
                        <option value="2 Nights / 3 Days">2 Nights / 3 Days (Weekend Short)</option>
                        <option value="3 Nights / 4 Days">3 Nights / 4 Days</option>
                        <option value="4 Nights / 5 Days">4 Nights / 5 Days</option>
                        <option value="5 Nights / 6 Days">5 Nights / 6 Days (Recommended)</option>
                        <option value="6 Nights / 7 Days">6 Nights / 7 Days</option>
                        <option value="7 Nights / 8 Days">7 Nights / 8 Days (Complete)</option>
                        <option value="8+ Nights (Custom)">8+ Nights (Extended Grand Tour)</option>
                      </select>
                    </div>

                    {/* Members Count */}
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1 flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-accent" />
                        Number of Members *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., 2 Adults, 1 Child"
                        value={formData.members}
                        onChange={(e) =>
                          setFormData({ ...formData, members: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-foreground placeholder:text-gray-400 focus:outline-none focus:border-accent focus:bg-white transition-all"
                      />
                    </div>

                    {/* Travel Dates */}
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-accent" />
                        Expected Travel Date
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., 15th Oct or Nov 2026"
                        value={formData.travelDate}
                        onChange={(e) =>
                          setFormData({ ...formData, travelDate: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-foreground placeholder:text-gray-400 focus:outline-none focus:border-accent focus:bg-white transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* 4. Hotel Category Preference */}
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5 flex items-center gap-1">
                    <Hotel className="w-3.5 h-3.5 text-accent" />
                    Preferred Stay / Accommodation Tier
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      "3-Star Comfort",
                      "4-Star Premium",
                      "5-Star Luxury",
                      "Heritage Villa / Palace",
                    ].map((tier) => (
                      <button
                        type="button"
                        key={tier}
                        onClick={() =>
                          setFormData({ ...formData, hotelPreference: tier })
                        }
                        className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer text-center ${
                          formData.hotelPreference === tier
                            ? "bg-accent text-white border-accent shadow-sm"
                            : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100"
                        }`}
                      >
                        {tier}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 5. Customization Preferences & Add-ons */}
                <div>
                  <label className="block text-xs font-bold text-foreground uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-accent" />
                    How would you like to customize according to your preferences?
                  </label>

                  {/* Quick toggle chips */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {quickCustomizationTags.map((tag) => {
                      const isSelected = formData.selectedTags.includes(tag);
                      return (
                        <button
                          type="button"
                          key={tag}
                          onClick={() => handleTagToggle(tag)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                            isSelected
                              ? "bg-accent/15 text-accent border border-accent/40 font-semibold"
                              : "bg-gray-50 text-gray-500 border border-gray-200 hover:bg-gray-100"
                          }`}
                        >
                          {isSelected ? `✓ ${tag}` : `+ ${tag}`}
                        </button>
                      );
                    })}
                  </div>

                  <textarea
                    rows={3}
                    placeholder="Tell us any specific requirements (e.g. want a private pool villa, special anniversary dinner, senior-friendly ground-floor rooms, sightseeing wishlist, vegetarian meal preferences, etc.)..."
                    value={formData.customizationNotes}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        customizationNotes: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs text-foreground placeholder:text-gray-400 focus:outline-none focus:border-accent focus:bg-white resize-none"
                  />
                </div>

                  {/* Error Alert */}
                  {submitError && (
                    <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs flex items-start gap-2.5">
                      <AlertCircle className="w-4 h-4 shrink-0 text-rose-500 mt-0.5" />
                      <div className="flex-1 space-y-1">
                        <p className="font-semibold">Unable to submit request automatically</p>
                        <p className="text-rose-600">{submitError}</p>
                      </div>
                    </div>
                  )}

                  {/* Submit & WhatsApp Buttons */}
                  <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:flex-1 py-3.5 bg-accent hover:bg-accent-hover disabled:bg-accent/70 disabled:cursor-not-allowed text-white font-semibold text-sm rounded-xl transition-all duration-300 shadow-lg shadow-accent/25 active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Submitting Request...</span>
                        </>
                      ) : (
                        <>
                          <ShieldCheck className="w-4 h-4" />
                          <span>Submit Plan Customization Request</span>
                        </>
                      )}
                    </button>

                    <a
                      href={generateWhatsAppMessage()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-6 py-3.5 bg-[#25D366] text-white font-semibold text-sm rounded-xl hover:bg-[#20bd5a] transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#25D366]/20 active:scale-[0.98] cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Customize via WhatsApp</span>
                    </a>
                  </div>
              </form>
            )}
          </div>

          {/* Modal Footer */}
          <div className="bg-gray-50 px-6 py-3.5 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500">
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-accent" />
              <span>Need immediate assistance? Call <ContactNumbers /></span>
            </div>
            <span className="text-gray-400">100% Tailored & Transparent Pricing</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
