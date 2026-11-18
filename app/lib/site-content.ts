export const contact = {
  phones: [
    { label: "+91 98667 77771", tel: "+919866777771" },
    { label: "+91 95023 33964", tel: "+919502333964" },
  ],
  email: "hello@aaradhyatravel.com",
  whatsapp: "https://wa.me/919866777771",
};

export const experiences = [
  {
    slug: "cruise",
    name: "Cruise",
    title: "The world by water.",
    image: "/media/cruise.webp",
    alt: "A cruise ship seen from above on blue water",
    summary: "Ocean voyages, river journeys and time to explore ashore.",
    intro: "Wake up somewhere new, unpack once and spend each day at a different pace. We help you choose a ship, itinerary and cabin that fit the way you like to travel.",
    details: [
      ["Ocean cruises", "Explore itineraries built around coastal cities, island stops or long, quiet days at sea."],
      ["River cruises", "Travel between smaller ports and historic towns, with more time to explore at each stop."],
      ["Before and after sailing", "Plan flights, transfers and hotel stays around embarkation so the journey fits together."],
    ],
    prompt: "Tell us your preferred region, sailing dates and who is travelling.",
  },
  {
    slug: "charter",
    name: "Charter",
    title: "Travel on your terms.",
    image: "/media/charter.webp",
    alt: "A private aircraft on a runway",
    summary: "Private air travel planned around your route and schedule.",
    intro: "For a group departure, a multi-city itinerary or a tighter schedule, share your route and timing so we can help you explore suitable private aircraft options.",
    details: [
      ["Private flights", "Discuss your departure point, destination, passenger count and luggage requirements."],
      ["Multi-stop itineraries", "Plan flight legs and arrival times around the occasions and places that matter."],
      ["Group movements", "Coordinate flights and ground transfers for guests travelling together."],
    ],
    prompt: "Include your departure and arrival cities, preferred dates and passenger count.",
  },
  {
    slug: "destination-weddings",
    name: "Destination Weddings & Events",
    title: "A place to say yes.",
    image: "/media/weddings.webp",
    alt: "An outdoor wedding ceremony set up beside the sea",
    summary: "Thoughtful celebrations in places your guests will remember.",
    intro: "Bring your favourite people together somewhere special. From a seaside ceremony to a celebration in a heritage setting, we help you plan the destination and the journey there.",
    details: [
      ["Destination and venue", "Explore settings that suit the size, season and feel of your celebration."],
      ["Guest travel and stays", "Bring room blocks, airport transfers and guest arrivals into one plan."],
      ["Celebration itineraries", "Plan welcome gatherings and time for guests to enjoy the destination between events."],
    ],
    prompt: "Share your dates, approximate guest count and the setting you have in mind.",
  },
  {
    slug: "corporate-events",
    name: "Corporate Events",
    title: "Bring your team together.",
    image: "/media/corporate.webp",
    alt: "A corporate conference with an audience facing the stage",
    summary: "Offsites, conferences and incentive trips with coordinated travel.",
    intro: "Give your team room to connect. We help plan the destination, venue and travel logistics for gatherings that have a clear purpose and a well-paced agenda.",
    details: [
      ["Offsites and retreats", "Find a setting with the right mix of workspaces, downtime and shared activities."],
      ["Meetings and conferences", "Plan venue requirements and coordinate accommodation and arrivals."],
      ["Incentive travel", "Build a group itinerary around memorable experiences and practical travel arrangements."],
    ],
    prompt: "Tell us the purpose of your event, preferred dates, group size and location.",
  },
] as const;

export const primaryLinks = [
  { href: "/", label: "Home" },
  { href: "/holiday/", label: "Holiday" },
  ...experiences.map(({ slug, name }) => ({ href: `/${slug}/`, label: name })),
];

export const enquiryTypes = [
  ["holiday-international", "International holiday"],
  ["holiday-domestic", "Domestic holiday"],
  ...experiences.map(({ slug, name }) => [slug, name]),
  ["other", "Other enquiry"],
] as const;

export function enquiryHref(service: string, destination?: string) {
  const params = new URLSearchParams({ service });
  if (destination) params.set("destination", destination);
  return `/contact/?${params}`;
}
