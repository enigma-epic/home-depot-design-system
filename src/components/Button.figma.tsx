/**
 * Code Connect mapping — Button.
 *
 * SCAFFOLD ONLY — do not publish until the workspace is on an Org/Enterprise
 * plan with a Dev/Full seat (`npx figma connect publish`).
 *
 * The node-id below points at a Button instance on the Events Page. Before
 * publishing, repoint it to the Button *component* node on the Components page
 * (via `get_metadata`) and confirm the property names below match the component.
 */
import figma from "@figma/code-connect";
import { Button } from "./Button";

figma.connect(
  Button,
  "<FIGMA_FILE>?node-id=18-41", // Events Page Button instance (repoint to component master)
  {
    props: {
      variant: figma.enum("Variant", {
        Primary: "primary",
        Secondary: "secondary",
      }),
      state: figma.enum("State", {
        Default: "default",
        Hover: "hover",
        Disabled: "disabled",
      }),
      block: figma.boolean("Block"),
      label: figma.string("Label"),
    },
    example: ({ variant, state, block, label }) => (
      <Button variant={variant} state={state} block={block}>
        {label}
      </Button>
    ),
  },
);
