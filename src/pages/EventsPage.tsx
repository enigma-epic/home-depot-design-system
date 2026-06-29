/**
 * EventsPage — the "Events — Desktop" frame:
 * Header → Hero → Upcoming workshops (filter chips + 3-column grid of
 * EventCards) → orange CTA band → Footer. Constrained to the 1280px frame.
 */
import { useMemo, useState } from "react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { EventCard } from "../components/EventCard";
import { FilterChip } from "../components/FilterChip";
import { Button } from "../components/Button";
import { EVENTS, EVENT_FILTERS } from "../data/events";
import "./EventsPage.css";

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
      <Header />

      <main>
        {/* Hero */}
        <section className="hd-hero">
          <div className="hd-hero__content">
            <h1 className="hd-hero__title">Events</h1>
            <p className="hd-hero__subtitle">
              Free in-store workshops for every skill level — from kids’ crafts
              to pro power tools. Learn, build, and take it home.
            </p>
            <Button variant="primary">Find a workshop near you</Button>
          </div>
        </section>

        {/* Upcoming workshops */}
        <section className="hd-workshops" aria-labelledby="upcoming-heading">
          <h2 id="upcoming-heading" className="hd-workshops__heading">
            Upcoming workshops
          </h2>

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
                />
              ))}
            </div>
          ) : (
            <p className="hd-empty">
              No workshops in this category yet — check back soon.
            </p>
          )}
        </section>

        {/* CTA band */}
        <section className="hd-cta">
          <h2 className="hd-cta__title">Never miss a workshop</h2>
          <p className="hd-cta__subtitle">
            Get event updates and reminders for workshops at your local store.
          </p>
          <Button variant="secondary">Sign up for updates</Button>
        </section>
      </main>

      <Footer />
    </div>
  );
}
