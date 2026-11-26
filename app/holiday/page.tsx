import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, FileText, Luggage, ShieldCheck } from "lucide-react";
import PageShell from "../components/PageShell";
import { EnquiryBanner, PageHero } from "../components/Editorial";

export const metadata: Metadata = {
  alternates: { canonical: "/holiday/" },
  title: "Travel Guide & Document Checklist",
  description: "Prepare for domestic and international trips with document checklists, packing essentials and airport reminders from Aaradhya Travel Services.",
};

const domestic = [
  ["Photo identification", "Carry a valid photo ID accepted by your airline, such as Aadhaar, passport, voter ID or driving licence. Foreign nationals should carry their original passport."],
  ["Tickets and bookings", "Keep your flight or train ticket, hotel confirmation, transfer details and itinerary accessible. Check that your booking name matches your identification."],
  ["Children’s documents", "Check the carrier’s age-proof and identification requirements for infants and children before departure."],
  ["Destination permissions", "Check whether your destination requires an entry or protected-area permit, and arrange it before travel where required."],
];
const international = [
  ["Original passport", "Check the validity period and blank pages required by every destination and transit country. Do not assume one passport-validity rule applies everywhere."],
  ["Visa or entry authorisation", "Carry the visa, e-visa, entry permit or electronic authorisation required for your nationality and purpose of travel. Check transit requirements too."],
  ["Journey and stay details", "Keep onward or return tickets, accommodation details and host contacts ready. Check whether immigration also requires proof of funds."],
  ["Insurance and health documents", "Check whether travel insurance, vaccination records or other health certificates are required. Keep your policy and emergency-assistance details handy if insured."],
  ["Travelling with children", "Each child needs the travel documents required for the route. Check whether a birth certificate or parental consent is needed, especially when travelling with one parent or another adult."],
  ["Offline backups", "Save secure offline copies of your passport, visa, tickets and reservations, and keep a separate paper backup. Copies do not replace required originals."],
];
const packing = [
  ["Your document pouch", "Keep identification, tickets and essential permissions in your hand baggage, easy to reach at checkpoints."],
  ["Medication and prescriptions", "Pack essential medication in its original packaging with prescriptions. Before taking medicine abroad, check the destination’s import restrictions and approval requirements."],
  ["Phone and charging kit", "Bring your phone, charging cable and a suitable plug adapter. Check airline permission before packing a power bank."],
  ["Everyday comfort", "Pack comfortable footwear, weather-appropriate layers, toiletries, sun protection and a change of clothes in your cabin bag."],
  ["Payment options", "Carry suitable payment methods and a modest amount of local cash. Check your card’s overseas access and destination currency rules."],
  ["Useful contact details", "Save your hotel address, transfer contact, travel organiser and emergency contacts offline. For overseas trips, save your embassy or consulate details too."],
];
const reminders = [
  ["Check your baggage allowance", "Weight, dimensions and number of bags depend on the airline, fare and route. Check each flight, including connecting flights, before packing."],
  ["Power banks belong in the cabin", "Do not put power banks or spare lithium batteries in checked baggage. Protect their terminals and check your airline’s capacity, quantity, storage and onboard-use restrictions."],
  ["Check cabin liquid restrictions", "For Air India, ordinary cabin liquids, aerosols and gels must be in containers of 100 ml or less, inside a 1-litre transparent resealable bag. Confirm the rules at every departure and transfer airport, including exceptions for medicine and baby food."],
  ["Allow time at the airport", "Follow your airline’s recommended arrival time and check-in deadline. Allow extra time for document checks, security, immigration and connections; reach the gate before its closing time."],
  ["Check restricted items and customs", "Check airline and destination restrictions before carrying food, plants, medicines, drones or other regulated items. Complete arrival forms and customs declarations where required."],
  ["Respect local requirements", "Check destination permits, site rules and photography restrictions. Follow local dress expectations and the instructions of your guide or site staff."],
];

function Checklist({ items }: { items: string[][] }) {
  return <ul className="travel-checklist">{items.map(([title, text]) => <li key={title}><span className="travel-check-marker" aria-hidden="true">✓</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ul>;
}

export default function HolidayPage() {
  return (
    <PageShell overlayHeader>
      <PageHero label="Before you go" title="Travel prepared." description="Documents, packing essentials and useful reminders for journeys within India and around the world." image="/media/hero-maldives.webp" alt="A walkway across a clear lagoon in the Maldives" />
      <nav className="anchor-nav" aria-label="Travel guide sections"><div className="site-container">
        {[["travel-documents", "Travel documents"], ["domestic", "Within India"], ["international", "International"], ["packing-essentials", "What to pack"], ["travel-rules", "Airport & travel reminders"]].map(([id, label]) => <a key={id} href={`#${id}`}>{label}<ArrowDown size={14} /></a>)}
      </div></nav>
      <section className="site-container section-space travel-guide" id="travel-documents" aria-labelledby="guide-title">
        <div className="section-intro"><FileText size={28} aria-hidden="true" /><h2 id="guide-title">Your travel document checklist</h2><p>A practical starting point for trips within India and overseas. Requirements depend on your nationality, destination, transit points and carrier. Recheck official guidance close to departure.</p></div>
        <div className="travel-document-columns">
          <article id="domestic" className="travel-guide-card"><p className="eyebrow">Domestic travel</p><h2>Within India</h2><Checklist items={domestic} /><a className="text-link" href="https://www.goindigo.in/travel-information/en/travel-documents.html" target="_blank" rel="noopener noreferrer">Check IndiGo’s document guidance <ArrowUpRight size={15} /></a></article>
          <article id="international" className="travel-guide-card"><p className="eyebrow">International travel</p><h2>Beyond India</h2><Checklist items={international} /><a className="text-link" href="https://www.iata.org/en/travel-centre" target="_blank" rel="noopener noreferrer">Check passport, visa & health requirements <ArrowUpRight size={15} /></a></article>
        </div>
        <p className="travel-guide-source">Also consult <a href="https://www.airindia.com/content/air-india/in/en/travel-information/visa-documents/documents-required.html" target="_blank" rel="noopener noreferrer">Air India’s document checklist</a> and the destination’s official immigration or embassy website for your itinerary.</p>
      </section>
      <section className="document-band section-space" id="packing-essentials" aria-labelledby="packing-title"><div className="site-container">
        <div className="section-intro"><Luggage size={28} aria-hidden="true" /><h2 id="packing-title">Keep these close.</h2><p>Useful packing suggestions for a comfortable journey. Adjust your bag for the weather, activities and people travelling with you.</p></div>
        <Checklist items={packing} />
      </div></section>
      <section className="site-container section-space travel-guide" id="travel-rules" aria-labelledby="rules-title">
        <div className="section-intro"><ShieldCheck size={28} aria-hidden="true" /><h2 id="rules-title">A few things to check.</h2><p>Before you zip your suitcase, review your airline’s current baggage policy and the rules for your destination.</p></div>
        <div className="travel-rule-list">{reminders.map(([title, text]) => <details key={title}><summary>{title}</summary><p>{text}</p></details>)}</div>
        <p className="travel-guide-source">Baggage reference: <a href="https://www.airindia.com/in/en/travel-information/baggage-guidelines/restricted-baggage.html" target="_blank" rel="noopener noreferrer">Air India’s restricted baggage guidance</a>. Check your own carrier for the policy applying to your booking.</p>
      </section>
      <EnquiryBanner title="Need help preparing?" description="Share your itinerary with us and we’ll help you identify the documents and practical checks for your journey." />
    </PageShell>
  );
}
