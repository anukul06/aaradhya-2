import VideoHero from "./VideoHero";
import { heroVideos } from "../lib/hero-videos";

export default function JourneyHero() {
  return <VideoHero video={heroVideos.international} name="homepage" label="Tailor-made travel" title="A world worth exploring."
    action={{ href: "#experiences", text: "Explore experiences" }} secondaryAction={{ href: "/contact/", text: "Plan my trip" }} discoverHref="#our-approach" />;
}
