/** Sample workshop data for the Events page. */

export type EventCategory =
  | "Kids Workshop"
  | "DIY Basics"
  | "Power Tools"
  | "Garden"
  | "Pro";

export interface WorkshopEvent {
  id: string;
  title: string;
  description: string;
  category: EventCategory;
  price: string;
  date: string;
  location: string;
}

export const EVENT_FILTERS: Array<"All" | EventCategory> = [
  "All",
  "Kids Workshop",
  "DIY Basics",
  "Power Tools",
  "Garden",
  "Pro",
];

export const EVENTS: WorkshopEvent[] = [
  {
    id: "build-a-birdhouse",
    title: "Build-a-Birdhouse Kids Workshop",
    description:
      "A free hands-on session where kids assemble and paint their own wooden birdhouse with help from our associates.",
    category: "Kids Workshop",
    price: "Free",
    date: "Sat, Jul 12 · 10:00 AM",
    location: "Garden Center · Building 4",
  },
  {
    id: "tile-a-backsplash",
    title: "Tile a Kitchen Backsplash",
    description:
      "Learn layout, spacing, cutting, and grouting techniques to install a professional-looking tile backsplash at home.",
    category: "DIY Basics",
    price: "$25",
    date: "Sun, Jul 13 · 1:00 PM",
    location: "Aisle 12 · Flooring",
  },
  {
    id: "power-tool-safety",
    title: "Power Tool Safety & Setup",
    description:
      "Get comfortable with drills, circular saws, and sanders. Covers blade changes, safe handling, and maintenance.",
    category: "Power Tools",
    price: "Free",
    date: "Wed, Jul 16 · 6:00 PM",
    location: "Tool Rental Counter",
  },
  {
    id: "raised-garden-beds",
    title: "Build Raised Garden Beds",
    description:
      "Plan, cut, and assemble a cedar raised bed, then learn soil prep and planting basics for a productive season.",
    category: "Garden",
    price: "$25",
    date: "Sat, Jul 19 · 9:30 AM",
    location: "Garden Center · Building 4",
  },
  {
    id: "pro-estimating",
    title: "Pro Estimating & Takeoffs",
    description:
      "A Pro-focused session on accurate material takeoffs, bulk ordering, and using the Pro Desk to save on big jobs.",
    category: "Pro",
    price: "Free",
    date: "Tue, Jul 22 · 7:00 AM",
    location: "Pro Desk · Front of Store",
  },
  {
    id: "smart-home-lighting",
    title: "Smart Home Lighting 101",
    description:
      "Install smart switches and bulbs, set up scenes, and wire a dimmer safely. Bring questions about your setup.",
    category: "DIY Basics",
    price: "$25",
    date: "Thu, Jul 24 · 6:30 PM",
    location: "Aisle 7 · Electrical",
  },
];
