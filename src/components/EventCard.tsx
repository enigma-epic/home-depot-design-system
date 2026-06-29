/**
 * EventCard — workshop/event card used on the Events page.
 * Layout: image, category + price badges, title, description, a date row
 * (calendar icon), a location row (pin icon), and a Register CTA.
 */
import { Badge } from "./Badge";
import { Button } from "./Button";
import { CalendarIcon, LocationIcon } from "./Icons";
import "./EventCard.css";

export interface EventCardProps {
  title: string;
  description: string;
  category: string;
  /** Pre-formatted price, e.g. "Free" or "$25". */
  price: string;
  /** Human-readable date/time, e.g. "Sat, Jul 12 · 10:00 AM". */
  date: string;
  location: string;
  /** Optional image; falls back to a neutral placeholder when omitted. */
  imageSrc?: string;
  imageAlt?: string;
  onRegister?: () => void;
}

export function EventCard({
  title,
  description,
  category,
  price,
  date,
  location,
  imageSrc,
  imageAlt,
  onRegister,
}: EventCardProps) {
  return (
    <article className="hd-eventcard">
      {imageSrc ? (
        <img className="hd-eventcard__image" src={imageSrc} alt={imageAlt ?? ""} />
      ) : (
        <div className="hd-eventcard__image" aria-hidden="true" />
      )}

      <div className="hd-eventcard__body">
        <div className="hd-eventcard__badges">
          <Badge status="new">{category}</Badge>
          <Badge status="instock">{price}</Badge>
        </div>

        <h3 className="hd-eventcard__title">{title}</h3>
        <p className="hd-eventcard__description">{description}</p>

        <dl className="hd-eventcard__meta">
          <div className="hd-eventcard__meta-row">
            <dt className="hd-eventcard__meta-icon">
              <CalendarIcon size={16} />
              <span className="visually-hidden">Date</span>
            </dt>
            <dd>{date}</dd>
          </div>
          <div className="hd-eventcard__meta-row">
            <dt className="hd-eventcard__meta-icon">
              <LocationIcon size={16} />
              <span className="visually-hidden">Location</span>
            </dt>
            <dd>{location}</dd>
          </div>
        </dl>

        <Button variant="primary" block onClick={onRegister}>
          Register
        </Button>
      </div>
    </article>
  );
}
