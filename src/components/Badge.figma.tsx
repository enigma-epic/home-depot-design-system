/**
 * Code Connect mapping — Badge.
 *
 * SCAFFOLD ONLY — do not publish until the workspace is on an Org/Enterprise
 * plan with a Dev/Full seat (`npx figma connect publish`).
 *
 * The Badge has no standalone instance on the Events Page (badges are nested
 * inside Event Cards), so set the node-id to the Badge *component* node from the
 * Components page (via `get_metadata`) before publishing, and confirm the
 * "Status" / "Label" property names match the Figma component.
 */
import figma from "@figma/code-connect";
import { Badge } from "./Badge";

figma.connect(
  Badge,
  "<FIGMA_FILE>?node-id=0-0", // TODO: real Badge node id
  {
    props: {
      status: figma.enum("Status", {
        Sale: "sale",
        New: "new",
        "In stock": "instock",
        Neutral: "neutral",
      }),
      label: figma.string("Label"),
    },
    example: ({ status, label }) => <Badge status={status}>{label}</Badge>,
  },
);
