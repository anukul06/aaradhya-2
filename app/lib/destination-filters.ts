import type { DestinationGroup } from "./destinations";

export const destinationFilters = {
  domestic: [
    ["all", "All Destinations"], ["mountains", "Mountains"], ["beaches", "Beaches & Islands"],
    ["heritage", "History & Royalty"], ["nature", "Nature & Landscapes"],
    ["cities", "Cities & Culture"], ["himalayas", "Himalayas & North"],
    ["south", "South & Hills"], ["northeast", "East & North East"],
  ],
  international: [
    ["all", "All Destinations"], ["mountains", "Mountains"], ["beaches", "Beaches & Islands"],
    ["heritage", "History & Royalty"], ["nature", "Nature & Landscapes"],
    ["cities", "Cities & Culture"], ["europe", "Europe"], ["asia", "Asia"],
    ["islands", "Indian Ocean Islands"], ["middle-east", "Middle East"],
    ["africa", "Africa"], ["americas", "Americas"], ["oceania", "Oceania"],
  ],
} as const;

const themedPlaces: Record<DestinationGroup, Record<string, readonly string[]>> = {
  domestic: {
    mountains: ["Kashmir", "Ladakh", "Manali", "Shimla", "Rishikesh", "Nainital", "Mussoorie", "Spiti Valley", "Dharamshala", "Munnar", "Wayanad", "Ooty", "Coorg", "Kodaikanal", "Sikkim", "Darjeeling", "Tawang", "Ziro Valley", "Nagaland"],
    nature: ["Kashmir", "Ladakh", "Kerala Backwaters", "Munnar", "Wayanad", "Ooty", "Coorg", "Kodaikanal", "Meghalaya", "Kaziranga", "Ziro Valley", "Nagaland", "Sundarbans"],
    cities: ["Amritsar", "Puducherry", "Mysuru", "Jaipur", "Udaipur", "Jaisalmer", "Jodhpur", "Agra", "Varanasi", "Delhi", "Mumbai", "Hyderabad"],
  },
  international: {
    mountains: ["Switzerland", "Iceland", "Norway", "Japan", "Bhutan", "Nepal", "Oman", "South Africa", "Cape Town", "Canada", "Peru", "New Zealand"],
    beaches: ["Maldives", "Mauritius", "Seychelles", "Bali", "Phuket", "Vietnam", "Sri Lanka", "Malaysia", "Dubai", "Oman", "South Africa", "Cape Town", "Australia", "Santorini"],
    heritage: ["Paris", "Rome", "Venice", "Florence", "Athens", "London", "Edinburgh", "Barcelona", "Lisbon", "Prague", "Vienna", "Bali", "Bangkok", "Cambodia", "Japan", "South Korea", "Bhutan", "Nepal", "Sri Lanka", "Abu Dhabi", "Oman", "Jordan", "Egypt", "Morocco", "Peru"],
    nature: ["Switzerland", "Iceland", "Norway", "Maldives", "Mauritius", "Seychelles", "Bali", "Vietnam", "Japan", "Bhutan", "Nepal", "Sri Lanka", "Kenya", "South Africa", "Canada", "Peru", "Australia", "New Zealand"],
    cities: ["Paris", "Rome", "Venice", "Florence", "Athens", "London", "Edinburgh", "Barcelona", "Lisbon", "Amsterdam", "Prague", "Vienna", "Singapore", "Bangkok", "South Korea", "Malaysia", "Dubai", "Abu Dhabi", "Cape Town", "New York", "Australia"],
  },
};

export function matchesDestinationFilter(group: DestinationGroup, filter: string, place: { title: string; category: string }) {
  if (filter === "all") return true;
  const titles = themedPlaces[group][filter];
  return titles ? titles.includes(place.title) : place.category === filter;
}
