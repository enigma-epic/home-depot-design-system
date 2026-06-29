/**
 * FilterChip — toggleable pill used in filter rows.
 * `selected` controls the active (filled) state and sets `aria-pressed`.
 */
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./FilterChip.css";

export interface FilterChipProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  selected?: boolean;
  children: ReactNode;
}

export function FilterChip({
  selected = false,
  children,
  className,
  type = "button",
  ...rest
}: FilterChipProps) {
  const classes = ["hd-chip", selected && "hd-chip--selected", className]
    .filter(Boolean)
    .join(" ");
  return (
    <button
      className={classes}
      type={type}
      aria-pressed={selected}
      {...rest}
    >
      {children}
    </button>
  );
}
