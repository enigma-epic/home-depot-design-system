/**
 * Header — site header with the Home Depot logo mark, a search bar, and
 * Account + Cart actions.
 */
import { SearchBar } from "./SearchBar";
import { CartIcon, UserIcon } from "./Icons";
import "./Header.css";

export interface HeaderProps {
  onSearch?: (query: string) => void;
  cartCount?: number;
}

export function Header({ onSearch, cartCount = 0 }: HeaderProps) {
  return (
    <header className="hd-header">
      <div className="container hd-header__inner">
        <a className="hd-header__brand" href="#" aria-label="The Home Depot, home">
          <span className="hd-header__logo" aria-hidden="true">
            HD
          </span>
          <span className="hd-header__wordmark">
            The Home&nbsp;Depot
          </span>
        </a>

        <div className="hd-header__search">
          <SearchBar onSearch={onSearch} />
        </div>

        <nav className="hd-header__actions" aria-label="Account and cart">
          <a className="hd-header__action" href="#">
            <UserIcon size={22} />
            <span className="hd-header__action-text">
              <span className="hd-header__action-label">Hi there</span>
              <span className="hd-header__action-value">Account</span>
            </span>
          </a>

          <a className="hd-header__action" href="#" aria-label={`Cart, ${cartCount} items`}>
            <span className="hd-header__cart">
              <CartIcon size={22} />
              {cartCount > 0 && (
                <span className="hd-header__cart-count">{cartCount}</span>
              )}
            </span>
            <span className="hd-header__action-text">
              <span className="hd-header__action-label">Cart</span>
              <span className="hd-header__action-value">{cartCount} items</span>
            </span>
          </a>
        </nav>
      </div>
    </header>
  );
}
