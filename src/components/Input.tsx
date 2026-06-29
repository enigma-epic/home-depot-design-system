/**
 * Input — labeled single-line text field.
 * The label is always rendered and programmatically associated with the input
 * for accessibility. Additional native input attributes are forwarded.
 */
import { useId } from "react";
import type { InputHTMLAttributes } from "react";
import "./Input.css";

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
  label: string;
  placeholder?: string;
}

export function Input({ label, className, ...rest }: InputProps) {
  const id = useId();
  return (
    <div className={["hd-input", className].filter(Boolean).join(" ")}>
      <label className="hd-input__label" htmlFor={id}>
        {label}
      </label>
      <input id={id} className="hd-input__field" {...rest} />
    </div>
  );
}
