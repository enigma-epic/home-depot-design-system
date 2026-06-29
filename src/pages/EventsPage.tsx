/**
 * EventsPage — the "Events — Desktop" frame:
 * Header → Hero → Upcoming workshops (filter chips + 3-col grid of EventCards)
 * → orange CTA band → Footer. Constrained to a 1280px content width.
 */
import { useMemo, useState } from "react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { EventCard } from "../components/EventCard";
import { FilterChip } from "../components/FilterChip";
import { Button } from "../components/Button";
import { EVENTS, EVENT_FILTERS } from "../data/events";
import type { EventCategory } from "../data/events";
import "./EventsPage.css";

/** Maps a category to one of the EventCard banner gradients for visual variety. */
const ACCENT_BY_CATEGORY: Record<EventCategory, number> = {
  "Kids Workshop": 3,
  "DIY Basics": 2,
  "Power Tools": 0,
  Garden: 1,
  Pro: 5,
};

type Filter = (typeof EVENT_FILTERS)[number];

export function EventsPage() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");

  const visibleEvents = useMemo(
    () =>
      activeFilter === "All"
        ? EVENTS
        : EVENTS.filter((event) => event.category === activeFilter),
    [activeFilter],
  );

  return (
    <div className="hd-page">
      <Header cartCount={3} />

      <main>
        {/* Hero */}
        <section className="hd-hero">
          <div className="container hd-hero__inner">
            <h1 className="hd-hero__title text-display">DIY Workshops &amp; Events</h1>
            <p className="hd-hero__subtitle">
              Learn a new skill, tackle your next project, and get hands-on with
              the pros — free and low-cost workshops every week at your local
              store.
            </p>
            <Button variant="primary">Find a workshop near you</Button>
          </div>
        </section>

        {/* Upcoming workshops */}
        <section className="container hd-section" aria-labelledby="upcoming-heading">
          <div className="hd-section__head">
            <h2 id="upcoming-heading" className="text-title">
              Upcoming workshops
            </h2>
            <p className="hd-section__subtitle">
              {visibleEvents.length}{" "}
              {visibleEvents.length === 1 ? "session" : "sessions"} available
            </p>
          </div>

          <div
            className="hd-filters"
            role="group"
            aria-label="Filter workshops by category"
          >
            {EVENT_FILTERS.map((filter) => (
              <FilterChip
                key={filter}
                selected={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </FilterChip>
            ))}
          </div>

          {visibleEvents.length > 0 ? (
            <div className="hd-grid">
              {visibleEvents.map((event) => (
                <EventCard
                  key={event.id}
                  title={event.title}
                  description={event.description}
                  category={event.category}
                  price={event.price}
                  date={event.date}
                  location={event.location}
                  accentIndex={ACCENT_BY_CATEGORY[event.category]}
                />
              ))}
            </div>
          ) : (
            <p className="hd-empty">No workshops in this category yet — check back soon.</p>
          )}
        </section>

        {/* CTA band */}
        <section className="hd-cta">
          <div className="container hd-cta__inner">
            <div className="hd-cta__text">
              <h2 className="hd-cta__title text-title">Never miss a workshop</h2>
              <p className="hd-cta__subtitle">
                Get weekly event updates and project tips delivered to your inbox.
              </p>
            </div>
            <Button variant="secondary">Sign up for updates</Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
