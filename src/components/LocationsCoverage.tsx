import React from 'react';
import { karachiLocations, karachi25Areas, siteConfig } from '../data/content';
import { MapPin, Hotel, CheckCircle2, MessageSquare, Compass } from 'lucide-react';

interface LocationsCoverageProps {
  onOpenBooking: () => void;
}

export const LocationsCoverage: React.FC<LocationsCoverageProps> = ({ onOpenBooking }) => {
  return (
    <section id="locations" className="relative bg-[var(--bg-surface)] py-14 sm:py-16 lg:py-24 border-t border-[var(--border-subtle)] transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-rose)] bg-[var(--rose-badge-bg)] px-3 py-1 text-xs font-semibold text-[var(--rose-badge-text)] shadow-sm">
            <MapPin className="h-3.5 w-3.5" />
            <span>25 Popular Areas of Karachi</span>
          </div>

          <h2 className="mt-4 font-cinzel text-2xl font-extrabold uppercase tracking-wide text-[var(--text-primary)] sm:text-3xl md:text-4xl">
            Explore VIP Escorts in <br className="hidden sm:inline" />
            <span className="text-rose-600 dark:text-rose-500">25 Popular Areas of Karachi</span>
          </h2>

          <p className="mt-3 text-xs sm:text-sm md:text-base text-[var(--text-secondary)] max-w-3xl mx-auto leading-relaxed">
            Karachi is home to numerous residential communities, commercial districts, shopping destinations, and hospitality facilities. Explore our neighborhood guides covering DHA, Clifton, Gulshan-e-Iqbal, Gulistan-e-Johar, PECHS, Bahadurabad, and popular localities across the city.
          </p>
        </div>

        {/* 6 Featured Karachi Neighborhood Cards */}
        <div className="mt-10 sm:mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {karachiLocations.map((loc) => (
            <div
              key={loc.id}
              className="group relative flex flex-col justify-between rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-6 shadow-[var(--shadow-card)] transition-all duration-300 hover:border-rose-500/50 hover:bg-[var(--bg-card-hover)] hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-[var(--rose-badge-bg)] border border-[var(--border-rose)] text-rose-600 dark:text-rose-400">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-cinzel text-base font-bold text-[var(--text-primary)] group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                        {loc.name}
                      </h3>
                      <span className="text-[11px] font-semibold text-rose-600/90 dark:text-rose-400/90 uppercase tracking-wider">
                        {loc.type}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                  {loc.description}
                </p>

                <div className="mt-4 border-t border-[var(--border-subtle)] pt-3.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] block mb-2">
                    Popular Destinations &amp; Landmarks:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {loc.hotspots.map((spot, i) => (
                      <span
                        key={i}
                        className="rounded-md bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                      >
                        {spot}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-[var(--border-subtle)] pt-3.5 flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400 flex items-center gap-1 truncate">
                  <CheckCircle2 className="h-3.5 w-3.5 flex-shrink-0" />
                  <span className="truncate">{loc.popularFor}</span>
                </span>

                <a
                  href={`https://wa.me/923703464100?text=Hi%20VIP%20Karachi%20Escorts%2C%20I%20would%20like%20information%20for%20${encodeURIComponent(loc.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline flex items-center gap-1 whitespace-nowrap"
                >
                  <span>Inquire</span>
                  <span>→</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Complete 25 Popular Areas Directory */}
        <div id="areas-25" className="mt-14 pt-12 border-t border-[var(--border-subtle)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                <Compass className="h-3.5 w-3.5" />
                <span>Complete Karachi Area Guide</span>
              </div>
              <h3 className="mt-1.5 font-cinzel text-xl sm:text-2xl font-bold uppercase text-[var(--text-primary)]">
                All 25 Popular Karachi Neighborhoods
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-md">
              Browse recognized residential and commercial districts across southern, central, eastern, and northern Karachi.
            </p>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {karachi25Areas.map((area) => (
              <div
                key={area.number}
                className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)] p-4 transition-colors hover:border-rose-500/40"
              >
                <div className="flex items-start gap-2.5">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md bg-[var(--rose-badge-bg)] text-[11px] font-bold text-rose-600 dark:text-rose-400 border border-[var(--border-rose)]">
                    {area.number}
                  </span>
                  <div className="min-w-0">
                    <h4 className="font-cinzel text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                      {area.title}
                    </h4>
                    <p className="mt-1 text-[11px] sm:text-xs leading-relaxed text-[var(--text-secondary)]">
                      {area.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Karachi Luxury Hotels & Premium Hospitality Callout */}
        <div className="mt-12 rounded-2xl border border-rose-500/30 bg-gradient-to-r from-rose-950/20 via-[var(--bg-card)] to-rose-950/20 p-6 sm:p-8 shadow-[var(--shadow-elevated)]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-600/10 px-3 py-1 text-xs font-bold text-rose-600 dark:text-rose-400 border border-rose-500/20">
                <Hotel className="h-3.5 w-3.5" />
                <span>Karachi Luxury Hotels &amp; Premium Hospitality</span>
              </div>
              <h3 className="font-cinzel text-lg sm:text-2xl font-bold text-[var(--text-primary)]">
                Explore DHA, Clifton &amp; Shahrah-e-Faisal Hotel Districts
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-2xl leading-relaxed">
                Karachi features hotels and hospitality facilities serving business travelers, tourists, and local visitors from Shahrah-e-Faisal to coastal Clifton. Before making accommodation arrangements, visitors should check current hotel policies, availability, identification requirements, and applicable guest rules directly with the property.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-emerald-500 transition-all"
              >
                <MessageSquare className="h-4 w-4" />
                <span>WhatsApp Inquiry</span>
              </a>

              <button
                onClick={onOpenBooking}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-3 text-xs sm:text-sm font-bold text-[var(--text-primary)] hover:border-rose-500 transition-all cursor-pointer"
              >
                Book Karachi Escorts
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
