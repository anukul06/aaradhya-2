import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import PageShell from "../components/PageShell";
import TravelPackages from "../components/TravelPackages";
import { EnquiryBanner, PageHero, PhotoCard } from "../components/Editorial";
import { enquiryHref } from "../lib/site-content";

export const metadata: Metadata = {
  title: "Holidays in India and Abroad",
  description: "Explore domestic and international holiday ideas and plan a personalised itinerary with Aaradhya Travel Services.",
};

const collections = [
  {
    id: "international",
    label: "International holidays",
    intro: "Spend a week beside a lagoon, follow a scenic rail route or discover a new city at your own pace.",
    destinations: [
      ["Maldives", "hero-maldives", "Overwater bungalows in a turquoise lagoon", "Lagoon swims, overwater stays and unhurried island days."],
      ["Switzerland", "dest-switzerland", "The Swiss Alps above a village in Lauterbrunnen", "Mountain rail journeys, lakeside towns and alpine walks."],
      ["Bali", "dest-bali", "Green rice terraces in Bali", "Rice terraces, temple visits and time by the coast."],
    ],
  },
  {
    id: "domestic",
    label: "Domestic holidays",
    intro: "Explore India through its landscapes, kitchens and living traditions, with room in the itinerary to slow down.",
    destinations: [
      ["Rajasthan", "dest-rajasthan", "The ornate Hawa Mahal in Jaipur", "Palace courtyards, desert towns and Jaipur’s old bazaars."],
      ["Kerala", "dest-kerala", "Houseboats on the Kerala backwaters", "Quiet backwaters, spice gardens and long lunches by the water."],
      ["Ladakh", "dest-ladakh", "Pangong Lake against the mountains of Ladakh", "High-altitude lakes, monastery towns and open mountain roads."],
    ],
  },
] as const;

export default function HolidayPage() {
  return (
    <PageShell overlayHeader>
      <PageHero label="Tailor-made holidays" title="Find your next escape." description="Explore India or venture farther afield. We’ll shape the trip around the time you have and the places you want to see." image="/media/hero-maldives.webp" alt="Overwater bungalows in the Maldives" />
      <nav className="anchor-nav" aria-label="Holiday sections">
        <div className="site-container">
          {collections.map(({ id, label }) => <a key={id} href={`#${id}`}>{label} <ArrowDown size={14} /></a>)}
          <a href="#travel-packages">Travel packages <ArrowDown size={14} /></a>
          <a href="#travel-documents">Travel documents <ArrowDown size={14} /></a>
        </div>
      </nav>

      {collections.map(({ id, label, intro, destinations }) => (
        <section className="site-container section-space holiday-section" id={id} key={id}>
          <div className="section-intro spread">
            <div><h2>{label}</h2><p>{intro}</p></div>
            <Link className="text-link" href={`/${id}/`}>View more destinations <ArrowUpRight size={16} /></Link>
          </div>
          <div className="photo-grid destination-grid">
            {destinations.map(([name, image, alt, description]) => <PhotoCard key={name} href={enquiryHref(`holiday-${id}`, name)} image={`/media/${image}.webp`} title={name} alt={alt} description={description} />)}
          </div>
        </section>
      ))}

      <TravelPackages />

      <section className="document-band section-space" id="travel-documents">
        <div className="site-container">
          <div className="section-intro">
            <FileText size={27} aria-hidden="true" />
            <h2>Travel documents</h2>
            <p>Confirm requirements for each traveller with the airline, cruise operator or relevant official authority before travel. They vary by itinerary, nationality and transit point.</p>
          </div>
          <div className="detail-grid">
            <article><h3>Within India</h3><p>Check which government-issued photo ID your carrier accepts. Keep booking confirmations and any destination permits handy.</p></article>
            <article><h3>International travel</h3><p>Check passport validity and verify any visa, transit, entry and health documentation required for your itinerary.</p></article>
            <article><h3>For your departure</h3><p>Keep accessible copies of tickets, stays, transfers and travel insurance details if applicable.</p></article>
          </div>
        </div>
      </section>
      <EnquiryBanner title="Ready to plan your holiday?" description="Tell us your destination, dates and who’s coming along." />
    </PageShell>
  );
}
