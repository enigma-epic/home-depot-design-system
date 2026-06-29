/**
 * Header — site header with the Home Depot logo mark, a search bar, and
 * Account + Cart actions.
 */
import { SearchBar } from "./SearchBar";
import { CartIcon, UserIcon } from "./Icons";
import "./Header.css";

export interface HeaderProps {
  onSearch?: (query: string) => void;
}

export function Header({ onSearch }: HeaderProps) {
  return (
    <header className="hd-header">
      <a className="hd-header__brand" href="#" aria-label="The Home Depot, home">
        <span className="hd-header__logo" aria-hidden="true">
          HD
        </span>
        <span className="hd-header__wordmark">The Home Depot</span>
      </a>

      <div className="hd-header__search">
        <SearchBar onSearch={onSearch} />
      </div>

      <nav className="hd-header__actions" aria-label="Account and cart">
        <a className="hd-header__action" href="#">
          <UserIcon size={22} />
          <span>Account</span>
        </a>
        <a className="hd-header__action" href="#">
          <CartIcon size={22} />
          <span>Cart</span>
        </a>
      </nav>
    </header>
  );
}
