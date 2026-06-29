/** Sample workshop data for the Events page (matches the Figma design). */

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
    id: "build-a-wooden-birdhouse",
    title: "Build a Wooden Birdhouse",
    description:
      "A hands-on family workshop where kids build and paint their own birdhouse.",
    category: "Kids Workshop",
    price: "Free",
    date: "Sat, Jul 12 · 10:00 AM",
    location: "The Home Depot · Lincoln Park",
  },
  {
    id: "tile-installation-101",
    title: "Tile Installation 101",
    description:
      "Learn to measure, cut, and set tile for a backsplash or small floor project.",
    category: "DIY Basics",
    price: "Free",
    date: "Sun, Jul 13 · 1:00 PM",
    location: "The Home Depot · Lincoln Park",
  },
  {
    id: "power-drill-and-driver-basics",
    title: "Power Drill & Driver Basics",
    description:
      "Get comfortable with drills, bits, and drivers in this beginner-friendly class.",
    category: "Power Tools",
    price: "Free",
    date: "Wed, Jul 16 · 6:00 PM",
    location: "The Home Depot · Lincoln Park",
  },
  {
    id: "container-gardening",
    title: "Container Gardening",
    description:
      "Plant a take-home container garden and learn seasonal care tips.",
    category: "Garden",
    price: "Free",
    date: "Sat, Jul 19 · 11:00 AM",
    location: "The Home Depot · Lincoln Park",
  },
  {
    id: "estimating-and-bidding-for-pros",
    title: "Estimating & Bidding for Pros",
    description:
      "A pro-focused session on accurate estimates and winning more bids.",
    category: "Pro",
    price: "$25",
    date: "Thu, Jul 24 · 8:00 AM",
    location: "The Home Depot · Lincoln Park",
  },
  {
    id: "smart-home-starter-setup",
    title: "Smart Home Starter Setup",
    description:
      "Install and connect smart plugs, bulbs, and a video doorbell.",
    category: "DIY Basics",
    price: "Free",
    date: "Sat, Jul 26 · 2:00 PM",
    location: "The Home Depot · Lincoln Park",
  },
];
