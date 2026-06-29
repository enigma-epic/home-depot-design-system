/**
 * Code Connect mapping — FilterChip.
 *
 * SCAFFOLD ONLY — do not publish until the workspace is on an Org/Enterprise
 * plan with a Dev/Full seat (`npx figma connect publish`).
 *
 * TODO: replace the `node-id` placeholder with the real FilterChip node id and
 * confirm the "Selected" / "Label" property names match the Figma component.
 */
import figma from "@figma/code-connect";
import { FilterChip } from "./FilterChip";

figma.connect(
  FilterChip,
  "<FIGMA_FILE>?node-id=0-0", // TODO: real FilterChip node id
  {
    props: {
      selected: figma.boolean("Selected"),
      label: figma.string("Label"),
    },
    example: ({ selected, label }) => (
      <FilterChip selected={selected}>{label}</FilterChip>
    ),
  },
);
