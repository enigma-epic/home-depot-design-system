/**
 * Code Connect mapping — FilterChip.
 *
 * SCAFFOLD ONLY — do not publish until the workspace is on an Org/Enterprise
 * plan with a Dev/Full seat (`npx figma connect publish`).
 *
 * The node-id below points at a Filter Chip instance on the Events Page. Before
 * publishing, repoint it to the Filter Chip *component* node and confirm the
 * "Selected" / "Label" property names match the Figma component.
 */
import figma from "@figma/code-connect";
import { FilterChip } from "./FilterChip";

figma.connect(
  FilterChip,
  "<FIGMA_FILE>?node-id=19-38", // Events Page Filter Chip instance (repoint to component master)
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
