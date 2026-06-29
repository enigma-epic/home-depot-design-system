/**
 * Code Connect mapping — EventCard.
 *
 * SCAFFOLD ONLY — do not publish until the workspace is on an Org/Enterprise
 * plan with a Dev/Full seat (`npx figma connect publish`).
 *
 * TODO: replace the `node-id` placeholder with the real EventCard node id and
 * confirm the property names below match the Figma component.
 */
import figma from "@figma/code-connect";
import { EventCard } from "./EventCard";

figma.connect(
  EventCard,
  "<FIGMA_FILE>?node-id=0-0", // TODO: real EventCard node id
  {
    props: {
      title: figma.string("Title"),
      description: figma.string("Description"),
      category: figma.string("Category"),
      price: figma.string("Price"),
      date: figma.string("Date"),
      location: figma.string("Location"),
    },
    example: ({ title, description, category, price, date, location }) => (
      <EventCard
        title={title}
        description={description}
        category={category}
        price={price}
        date={date}
        location={location}
      />
    ),
  },
);
