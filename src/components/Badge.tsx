/**
 * Badge — small status pill used on cards (e.g. "Sale", "New", "In stock").
 * `status` selects the color treatment; mirrors the Figma Badge variants.
 */
import type { ReactNode } from "react";
import "./Badge.css";

export type BadgeStatus = "sale" | "new" | "instock" | "neutral";

export interface BadgeProps {
  status?: BadgeStatus;
  children: ReactNode;
  className?: string;
}

export function Badge({ status = "neutral", children, className }: BadgeProps) {
  const classes = ["hd-badge", `hd-badge--${status}`, className]
    .filter(Boolean)
    .join(" ");
  return <span className={classes}>{children}</span>;
}
