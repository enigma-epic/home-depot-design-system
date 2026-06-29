/**
 * Button — primary call-to-action and secondary outline button.
 *
 * Variants mirror the Figma component:
 *  - `variant`: "primary" (orange CTA) | "secondary" (outline)
 *  - `state`:   "default" | "hover" (forced) | "disabled"
 *  - `block`:   full-width
 *
 * Native `:hover`/`:active` still work; the `state` prop exists to render a
 * specific Figma variant on demand (e.g. for documentation or testing).
 */
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Button.css";

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  variant?: "primary" | "secondary";
  state?: "default" | "hover" | "disabled";
  block?: boolean;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  state = "default",
  block = false,
  children,
  className,
  disabled,
  type = "button",
  ...rest
}: ButtonProps) {
  const isDisabled = state === "disabled" || disabled;

  const classes = [
    "hd-button",
    `hd-button--${variant}`,
    block && "hd-button--block",
    state === "hover" && "is-hover",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button className={classes} type={type} disabled={isDisabled} {...rest}>
      {children}
    </button>
  );
}
