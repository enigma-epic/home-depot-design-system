/**
 * SearchBar — search field with a leading magnifier and a trailing orange
 * submit button. Renders as a `<form role="search">`; calls `onSearch` with the
 * query on submit.
 */
import { useId } from "react";
import type { FormHTMLAttributes } from "react";
import { SearchIcon } from "./Icons";
import "./SearchBar.css";

export interface SearchBarProps
  extends Omit<FormHTMLAttributes<HTMLFormElement>, "onSubmit"> {
  placeholder?: string;
  defaultValue?: string;
  /** Accessible label for the field (visually hidden). */
  label?: string;
  onSearch?: (query: string) => void;
}

export function SearchBar({
  placeholder = "What can we help you find today?",
  defaultValue,
  label = "Search the store",
  onSearch,
  className,
  ...rest
}: SearchBarProps) {
  const id = useId();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    onSearch?.(String(data.get("q") ?? ""));
  }

  return (
    <form
      className={["hd-searchbar", className].filter(Boolean).join(" ")}
      role="search"
      onSubmit={handleSubmit}
      {...rest}
    >
      <label htmlFor={id} className="visually-hidden">
        {label}
      </label>
      <div className="hd-searchbar__field-area">
        <SearchIcon size={20} className="hd-searchbar__field-icon" />
        <input
          id={id}
          name="q"
          type="search"
          className="hd-searchbar__field"
          placeholder={placeholder}
          defaultValue={defaultValue}
        />
      </div>
      <button type="submit" className="hd-searchbar__button" aria-label="Search">
        <SearchIcon size={22} />
      </button>
    </form>
  );
}
