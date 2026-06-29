/**
 * Code Connect mapping — Button.
 *
 * SCAFFOLD ONLY — do not publish until the workspace is on an Org/Enterprise
 * plan with a Dev/Full seat (`npx figma connect publish`).
 *
 * TODO: replace the `node-id` placeholder below with the real Button node id
 * (find it via `get_metadata` on the Components page) and confirm the Figma
 * property names ("Variant", "State", "Block", "Label") match the component.
 */
import figma from "@figma/code-connect";
import { Button } from "./Button";

figma.connect(
  Button,
  "<FIGMA_FILE>?node-id=0-0", // TODO: real Button node id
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
