import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageShell from "./components/PageShell";
import JourneyHero from "./components/JourneyHero";
import GoogleReviews from "./components/GoogleReviews";
import { PhotoCard } from "./components/Editorial";
import { experiences } from "./lib/site-content";

const travelStyles = [
  {
    title: "With family",
    description: "A houseboat in Kerala, a wildlife morning and plenty of time for the grandparents and kids to explore at their own pace.",
    image: "/media/pkg-family-v2.webp",
    alt: "A family walking together along a beach",
    href: "/domestic/",
  },
  {
    title: "With friends",
    description: "Follow a mountain road, stop for chai and end the day around a campfire with the people you rarely get in one place.",
    image: "/media/pkg-friends-v2.webp",
    alt: "A group of friends walking through a forest",
    href: "/domestic/",
  },
  {
    title: "As a couple",
    description: "Share a slow breakfast by the sea, swim in a quiet lagoon and leave the evening open for dinner on the beach.",
    image: "/media/pkg-honeymoon-v2.webp",
    alt: "A couple walking together on a sandy beach",
    href: "/international/",
  },
  {
    title: "On your own",
    description: "Take a scenic train, explore a village on foot and linger anywhere that makes you want to stay a little longer.",
    image: "/media/dest-switzerland.webp",
    alt: "An alpine village in Switzerland",
    href: "/international/",
  },
];

export default function HomePage() {
  return (
    <PageShell overlayHeader>
      <JourneyHero />

      <section className="site-container journey-intro" id="our-approach" aria-labelledby="journey-intro-title">
        <h2 id="journey-intro-title">Every journey starts with a feeling</h2>
        <p>Think of how you want to feel when you arrive. Curious about what’s around the next corner? Ready for a few slow days by the water? Or simply glad to have everyone together?</p>
        <p>Aaradhya Travel designs personalised journeys for friends, couples, solo travellers and families spanning generations. We shape each itinerary around <em>what you want to experience</em>, with room for the moments that make it yours.</p>
        <p>For over nine years, we’ve planned tailor-made trips across 50+ domestic and international destinations.</p>
        <Link href="/contact/" className="button button-navy">Get in touch <ArrowUpRight size={16} /></Link>
      </section>

      <section className="travel-styles section-space" id="experiences" aria-labelledby="travel-styles-title">
        <div className="site-container">
          <div className="section-intro">
            <h2 id="travel-styles-title">Who are you travelling with?</h2>
          </div>
          <div className="photo-grid travel-style-grid">
            {travelStyles.map((style) => <PhotoCard key={style.title} {...style} />)}
          </div>
        </div>
      </section>

      <section className="site-container section-space" aria-labelledby="destination-title">
        <div className="section-intro">
          <h2 id="destination-title">Explore by destination</h2>
        </div>
        <div className="photo-grid">
          <PhotoCard href="/domestic/" image="/media/dest-rajasthan.webp" alt="The pink sandstone façade of Hawa Mahal in Jaipur" title="Domestic holidays" description="From Rajasthan’s palace courtyards to Kerala’s palm-lined backwaters." />
          <PhotoCard href="/international/" image="/media/hero-maldives.webp" alt="Overwater bungalows above a turquoise lagoon" title="International holidays" description="Island hideaways, alpine villages and cities worth getting lost in." />
        </div>
      </section>

      <section className="discovery-band section-space" id="occasions" aria-labelledby="occasions-title">
        <div className="site-container">
          <div className="section-intro">
            <h2 id="occasions-title">Voyages &amp; occasions</h2>
            <p>Set sail, take a private flight or bring everyone together somewhere memorable.</p>
          </div>
          <div className="photo-grid occasions-grid">
            {experiences.map((experience) => (
              <PhotoCard key={experience.slug} href={`/${experience.slug}/`} image={experience.image} alt={experience.alt} title={experience.name} description={experience.summary} />
            ))}
          </div>
        </div>
      </section>
      <GoogleReviews />
    </PageShell>
  );
}
