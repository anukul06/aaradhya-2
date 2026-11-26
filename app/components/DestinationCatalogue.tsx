"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import VideoHero from "./VideoHero";
import { heroVideos } from "../lib/hero-videos";
import { Search } from "lucide-react";
import DestinationCard from "./DestinationCard";
import SectionHeading from "./SectionHeading";
import type { SelectedPlanDetails } from "./PlanCustomizationModal";
import { destinations, type DestinationGroup } from "../lib/destinations";

import { destinationFilters, matchesDestinationFilter } from "../lib/destination-filters";

const PlanCustomizationModal = dynamic(() => import("./PlanCustomizationModal"));

export default function DestinationCatalogue({ group }: { group: DestinationGroup }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const requestedFilter = params.get("filter") || "all";
  const category = destinationFilters[group].some(([value]) => value === requestedFilter) ? requestedFilter : "all";

  function setCategory(value: string) {
    const nextParams = new URLSearchParams(params.toString());
    if (value === "all") nextParams.delete("filter");
    else nextParams.set("filter", value);
    const queryString = nextParams.toString();
    router.push(pathname + (queryString ? "?" + queryString : ""), { scroll: false });
  }
  const [search, setSearch] = useState("");
  const [plan, setPlan] = useState<SelectedPlanDetails | null>(null);
  const domestic = group === "domestic";
  const places = destinations[group];
  const query = search.trim().toLocaleLowerCase();
  const filtered = places.filter(place =>
    matchesDestinationFilter(group, category, place) &&
    [place.title, place.location, place.description].some(value => value.toLocaleLowerCase().includes(query))
  );

  return (
    <main id="main-content" className="bg-white">
      <VideoHero video={domestic ? heroVideos.domestic : heroVideos.international} name={group}
        label={domestic ? "Incredible India" : "Go Global"} title={domestic ? "Domestic Wonders" : "International Escapes"}
        description={domestic ? "Discover the landscapes, living traditions and remarkable cities of India." : "Explore new cultures, coastlines and landscapes around the world."}
        discoverHref={`#${group}-destinations`} />
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-white" id={group+"-destinations"}>
        <div className="max-w-7xl mx-auto">
          <SectionHeading label="Our Destinations" title={domestic ? "Handpicked Indian Experiences" : "World-Class Experiences"} description={`Explore ${places.length} destinations and open a place to start shaping your own itinerary.`} />
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-gray-100">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2" aria-label="Filter destinations">
              {destinationFilters[group].map(([value,label]) => <button type="button" key={value} aria-pressed={category === value} onClick={() => setCategory(value)} className={`px-4 py-2 text-xs font-semibold rounded-full transition-colors cursor-pointer ${category===value ? "bg-accent text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{label}</button>)}
            </div>
            <div className="relative w-full md:w-72 shrink-0">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input type="search" aria-label="Search destinations" value={search} onChange={event => setSearch(event.target.value)} placeholder="Search destinations…" className="w-full pl-10 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-full" />
            </div>
          </div>
          <p className="text-sm text-gray-500 mb-5" role="status">{filtered.length} {filtered.length === 1 ? "destination" : "destinations"}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((destination,index) => (
              <div key={destination.title}>
                <DestinationCard title={destination.title} description={destination.description} image={destination.image} index={index % 4}
                  onSelectPlan={() => setPlan({...destination,category:group})} />
                <a className="destination-photo-credit" href={destination.photoSource} target="_blank" rel="noopener noreferrer">Photo · {destination.artist || "Wikimedia Commons"}{destination.license ? " · "+destination.license : ""}</a>
                {destination.licenseUrl && <a className="destination-photo-credit" href={destination.licenseUrl} target="_blank" rel="noopener noreferrer">Licence · resized and converted to WebP</a>}
              </div>
            ))}
          </div>
          {filtered.length === 0 && <div className="text-center py-12"><p>No destinations match your search.</p><button type="button" className="text-link mt-3" onClick={() => {setSearch("");setCategory("all");}}>Reset filters</button></div>}
        </div>
      </section>
      {plan && <PlanCustomizationModal isOpen onClose={() => setPlan(null)} plan={plan} />}
    </main>
  );
}
