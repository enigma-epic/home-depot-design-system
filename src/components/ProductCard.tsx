/**
 * ProductCard — merchandising card: image, badges, star rating, title, price,
 * and an "Add to Cart" CTA. Part of the design system library.
 */
import { Badge } from "./Badge";
import type { BadgeStatus } from "./Badge";
import { Button } from "./Button";
import { StarIcon } from "./Icons";
import "./ProductCard.css";

export interface ProductBadge {
  status: BadgeStatus;
  label: string;
}

export interface ProductCardProps {
  title: string;
  /** Pre-formatted price string, e.g. "$24.98". */
  price: string;
  /** 0–5; rendered as five stars rounded to the nearest whole. */
  rating?: number;
  reviewCount?: number;
  badges?: ProductBadge[];
  /** Short label shown over the placeholder image (also used as alt text). */
  imageLabel?: string;
  onAddToCart?: () => void;
}

export function ProductCard({
  title,
  price,
  rating = 0,
  reviewCount,
  badges = [],
  imageLabel,
  onAddToCart,
}: ProductCardProps) {
  const rounded = Math.round(rating);

  return (
    <article className="hd-productcard">
      <div
        className="hd-productcard__image"
        role="img"
        aria-label={imageLabel ?? title}
      >
        {imageLabel ? <span>{imageLabel}</span> : null}
      </div>

      <div className="hd-productcard__body">
        {badges.length > 0 && (
          <div className="hd-productcard__badges">
            {badges.map((badge) => (
              <Badge key={badge.label} status={badge.status}>
                {badge.label}
              </Badge>
            ))}
          </div>
        )}

        {rating > 0 && (
          <div className="hd-productcard__rating">
            <span
              className="hd-productcard__stars"
              role="img"
              aria-label={`Rated ${rating} out of 5`}
            >
              {[0, 1, 2, 3, 4].map((i) => (
                <StarIcon key={i} size={16} filled={i < rounded} />
              ))}
            </span>
            {typeof reviewCount === "number" && (
              <span className="hd-productcard__reviews">({reviewCount})</span>
            )}
          </div>
        )}

        <h3 className="hd-productcard__title">{title}</h3>
        <p className="hd-productcard__price text-price">{price}</p>

        <Button variant="primary" block onClick={onAddToCart}>
          Add to Cart
        </Button>
      </div>
    </article>
  );
}
