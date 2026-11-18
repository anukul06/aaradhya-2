import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import TravelAtmosphere from "./TravelAtmosphere";

const journeys = [
  ["Domestic", "/domestic/?filter=mountains#domestic-destinations", "dest-ladakh", "Mountains that make you pause", "Follow the road to Ladakh’s open valleys and high-altitude lakes. Leave time for a monastery visit, a cup of butter tea and the changing light across the mountains.", "Pangong Lake and the mountains of Ladakh"],
  ["International", "/international/?filter=beaches#international-destinations", "hero-maldives", "Days measured by the tide", "Step from an overwater villa into a clear lagoon. Between swims, take a shaded lunch and watch the boats come home as evening settles over the Maldives.", "Overwater bungalows in the Maldives"],
  ["Domestic", "/domestic/?filter=heritage#domestic-destinations", "hero-taj-mahal", "A morning with history", "See the Taj Mahal in the softer light of morning, then explore Agra beyond its most familiar view. The details in the stonework are worth slowing down for.", "The Taj Mahal and its reflecting pool"],
  ["Domestic", "/domestic/?filter=heritage#domestic-destinations", "dest-rajasthan", "Through royal Rajasthan", "Walk past Jaipur’s pink façades and into courtyards shaped by generations of craftspeople. Pair the city’s palace architecture with time in its bustling bazaars.", "The ornate façade of Hawa Mahal"],
  ["Domestic", "/domestic/?filter=nature#domestic-destinations", "dest-kerala", "Life along the backwaters", "Watch the palms drift by from a houseboat in Kerala. A leisurely lunch, village views and the sound of water give the day its rhythm.", "Houseboats on Kerala’s backwaters"],
  ["International", "/international/?filter=mountains#international-destinations", "dest-switzerland", "A different view around every bend", "Ride between lakeside towns and alpine villages in Switzerland. Break the journey for a waterfall walk or a picnic with the mountains in view.", "Chalets and mountains in Lauterbrunnen"],
  ["International", "/international/?filter=heritage#international-destinations", "dest-bali", "The quieter side of Bali", "Begin among the rice terraces, then make time for a temple courtyard and a local meal. An inland stay offers a gentler rhythm between days at the coast.", "Green rice terraces in Bali"],
  ["Cruise", "/cruise/", "cruise", "Wake up to a new shore", "Spend the morning watching the horizon and the afternoon exploring a port. Choose a sailing with a balance of days at sea and places you want to linger.", "A cruise vessel on calm water"],
  ["Charter", "/charter/", "charter", "A journey shaped around your day", "Plan a private flight around your route, group and timing. Coordinate the arrival with your next stop, whether it is a celebration, a retreat or a long-awaited holiday.", "A private aircraft on a runway"],
  ["Domestic", "/domestic/?filter=beaches#domestic-destinations", "dest-andaman", "An island afternoon", "Find a stretch of sand in the Andamans and leave the afternoon open. Swim when the conditions suit, walk along the shore and stay for the colours of sunset.", "A tropical beach in the Andaman Islands"],
  ["Domestic", "/domestic/?filter=heritage#domestic-destinations", "dest-varanasi", "Stories beside the Ganges", "Walk the ghats of Varanasi with time to observe the city’s daily rituals. A boat ride offers another perspective on the steps, temples and life along the river.", "Boats and ghats along the Ganges in Varanasi"],
  ["International", "/international/?filter=cities#international-destinations", "hero-paris", "Paris, one neighbourhood at a time", "Take a morning walk, stop at a bakery and spend an afternoon in a museum. Leave enough room between landmarks to find a favourite street of your own.", "The Eiffel Tower above Paris"],
  ["Domestic", "/domestic/?filter=mountains#domestic-destinations", "blog-kashmir", "Room to breathe in Kashmir", "Spend a few days among the valley’s meadows and mountain views. Build the itinerary around gentle walks, local food and time to sit beside the water.", "Mountain scenery in Kashmir"],
  ["International", "/international/?filter=cities#international-destinations", "dest-dubai", "A city of changing perspectives", "See Dubai from the water, wander an older neighbourhood and take in the skyline after dark. Give each part of the city time beyond a quick photograph.", "Dubai’s skyline at dusk"],
  ["Domestic", "/domestic/?filter=beaches#domestic-destinations", "dest-goa", "Goa at your own pace", "Take an early beach walk before the day warms up. Follow it with a long lunch and an afternoon exploring a village or returning to a quiet spot by the sea.", "Palolem Beach in Goa"],
  ["International", "/international/?filter=nature#international-destinations", "vietnam", "Between limestone islands", "Sail past the karsts of Ha Long Bay and watch the landscape change with the light. Choose an itinerary with time on the water and opportunities to explore ashore.", "Limestone islands in Ha Long Bay"],
  ["International", "/international/?filter=cities#international-destinations", "singapore", "Gardens above the city", "Explore Singapore’s gardens, neighbourhoods and hawker centres. Mix a city adventure with an easy afternoon so everyone in the group can enjoy the pace.", "Marina Bay Sands in Singapore"],
  ["International", "/international/?filter=beaches#international-destinations", "blog-bali", "A few days to slow down", "Find a coastal stay with space to read, swim and share a meal with a view. Let the destination become part of the day instead of filling every hour with plans.", "A resort above the coast of Bali"],
  ["Domestic", "/domestic/?filter=nature#domestic-destinations", "pkg-friends-v2", "The pleasure of a shared trail", "Head out on a walk with friends and let conversation set the pace. Choose a route that suits the whole group, with time for stops and a meal together afterwards.", "Friends walking through a forest"],
  ["International", "/international/?filter=beaches#international-destinations", "pkg-family-v2", "Time together, away from the everyday", "Bring generations together for a beach stay with room for everyone’s interests. Balance shared outings with restful mornings and evenings around the same table.", "A family spending time together at the beach"],
] as const;

const categories = [
  ["Domestic", "/domestic/", "dest-rajasthan", "Palaces, mountains and the many sides of India."],
  ["International", "/international/", "hero-maldives", "New cultures, coastlines and places to discover."],
  ["Cruise", "/cruise/", "cruise", "Ocean horizons and journeys from port to port."],
  ["Charter", "/charter/", "charter", "Private flights around your route and schedule."],
] as const;

export default function ExperienceStories() {
  return (
    <section id="experiences" className="experience-stories" aria-labelledby="experiences-title">
      <TravelAtmosphere variant="stories" />
      <div className="site-container experience-about">
        <div className="section-intro">
          <p className="eyebrow">About Aaradhya Travel</p>
          <h2 id="experiences-title">The experience comes first.</h2>
          <p>Based in Hyderabad, Aaradhya Travel plans personalised holidays, voyages and private travel. We start with the places that interest you and the way you like to spend your time, then bring the journey together around your dates and companions.</p>
        </div>
        <nav className="experience-panels" aria-label="Explore travel services">
          {categories.map(([name, href, image, description]) => (
            <Link key={name} href={href} className="experience-panel">
              <div className="experience-panel-image"><Image src={`/media/${image}.webp`} alt="" fill sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 25vw" /></div>
              <h3>{name}<ArrowUpRight size={17} /></h3>
              <p>{description}</p>
            </Link>
          ))}
        </nav>
      </div>
      <div className="experience-story-list">
        {journeys.map(([category, href, image, title, description, alt]) => (
          <article className="experience-story site-container" key={title}>
            <div className="experience-story-copy">
              <p className="eyebrow">{category}</p>
              <h3>{title}</h3>
              <p>{description}</p>
              <Link className="text-link" href={href}>Explore {category.toLowerCase()} <ArrowUpRight size={16} /></Link>
            </div>
            <div className="experience-story-image">
              <Image src={`/media/${image}.webp`} alt={alt} fill sizes="(max-width: 700px) 100vw, 55vw" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
