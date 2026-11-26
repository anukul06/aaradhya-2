import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageShell from "./components/PageShell";
import JourneyHero from "./components/JourneyHero";
import GoogleReviews from "./components/GoogleReviews";
import InstagramSection from "./components/InstagramSection";
import ExperienceStories from "./components/ExperienceStories";
import TravelAtmosphere from "./components/TravelAtmosphere";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <PageShell overlayHeader>
      <JourneyHero />

      <div className="home-intro-atmosphere">
      <TravelAtmosphere />
      <section className="site-container journey-intro" id="our-approach" aria-labelledby="journey-intro-title">
        <h2 id="journey-intro-title">Every journey starts with a feeling</h2>
        <p>Think of how you want to feel when you arrive. Curious about what’s around the next corner? Ready for a few slow days by the water? Or simply glad to have everyone together?</p>
        <p>Aaradhya Travel designs personalised journeys for friends, couples, solo travellers and families spanning generations. We shape each itinerary around <em>what you want to experience</em>, with room for the moments that make it yours.</p>
        <p>For over nine years, we’ve planned tailor-made trips across 50+ domestic and international destinations.</p>
        <Link href="/contact/" className="button button-navy">Get in touch <ArrowUpRight size={16} /></Link>
      </section>
      </div>

      <ExperienceStories />
      <GoogleReviews />
      <InstagramSection />
    </PageShell>
  );
}
