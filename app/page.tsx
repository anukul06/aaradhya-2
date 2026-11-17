import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageShell from "./components/PageShell";
import JourneyHero from "./components/JourneyHero";
import { EnquiryBanner, PhotoCard } from "./components/Editorial";
import TravelPackages from "./components/TravelPackages";
import TrendingCarousel from "./components/TrendingCarousel";
import WhyChooseUs from "./components/WhyChooseUs";
import ExploreWorldSection from "./components/ExploreWorldSection";
import { experiences } from "./lib/site-content";

export default function HomePage() {
  return (
    <PageShell>
      <JourneyHero />

      <section className="site-container section-space" id="experiences">
        <div className="section-intro centered">
          <h2>Your holiday, your way.</h2>
          <p>From the places you’ve always wanted to see to the quiet corners you’ve yet to discover, we plan each journey around how you like to travel.</p>
        </div>
        <div className="photo-grid">
          <PhotoCard href="/holiday/#international" image="/media/dest-switzerland.webp" alt="Swiss chalets in a green alpine valley" title="International holidays" description="Island hideaways, alpine villages and cities worth getting lost in." />
          <PhotoCard href="/holiday/#domestic" image="/media/dest-rajasthan.webp" alt="The pink sandstone façade of Hawa Mahal in Jaipur" title="Domestic holidays" description="Find a new side of India, from Rajasthan’s palaces to Kerala’s backwaters." />
        </div>
      </section>

      <section className="discovery-band section-space">
        <div className="site-container">
          <div className="section-intro spread">
            <div><p className="eyebrow">Destination inspiration</p><h2>Where to next?</h2></div>
            <Link className="text-link" href="/holiday/">View all holidays <ArrowUpRight size={17} /></Link>
          </div>
          <TrendingCarousel />
        </div>
      </section>

      <section className="site-container section-space" id="occasions">
        <div className="section-intro">
          <h2>Voyages &amp; occasions</h2>
          <p>Set sail, take a private flight or bring everyone together somewhere memorable.</p>
        </div>
        <div className="photo-grid occasions-grid">
          {experiences.map((experience) => (
            <PhotoCard key={experience.slug} href={`/${experience.slug}/`} image={experience.image} alt={experience.alt} title={experience.name} description={experience.summary} />
          ))}
        </div>
      </section>

      <div className="legacy-home">
        <TravelPackages />
        <WhyChooseUs />
        <ExploreWorldSection />
      </div>
      <EnquiryBanner title="Tell us where you’d love to go." description="Share a few ideas and we’ll help you turn them into a plan." />
    </PageShell>
  );
}
