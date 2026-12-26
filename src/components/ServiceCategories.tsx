import React from 'react';
import { serviceCategories } from '../data/content';
import { Sparkles } from 'lucide-react';

interface ServiceCategoriesProps {
  onSelectCategory: (categoryName: string) => void;
  onOpenBooking: () => void;
}

export const ServiceCategories: React.FC<ServiceCategoriesProps> = ({ onSelectCategory, onOpenBooking }) => {
  return (
    <section id="services" className="relative bg-[var(--bg-surface)] py-14 sm:py-16 lg:py-24 border-t border-[var(--border-subtle)] transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-rose)] bg-[var(--rose-badge-bg)] px-3 py-1 text-xs font-semibold text-[var(--rose-badge-text)] shadow-sm">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Listings, Nightlife &amp; Hospitality</span>
          </div>

          <h2 className="mt-4 font-cinzel text-2xl font-extrabold uppercase tracking-wide text-[var(--text-primary)] sm:text-3xl md:text-4xl">
            Explore Companionship, Nightlife &amp;{' '}
            <span className="text-rose-600 dark:text-rose-500">Karachi Hospitality</span>
          </h2>

          <p className="mt-3 text-xs sm:text-sm md:text-base text-[var(--text-secondary)]">
            Discover organized adult companionship listings, call girls categories, evening dining destinations, and luxury hotel areas across Karachi in one place.
          </p>
        </div>

        {/* 4 Category Cards */}
        <div className="mt-10 sm:mt-14 grid gap-6 sm:gap-8 lg:grid-cols-2">
          {serviceCategories.map((category) => (
            <div
              key={category.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-6 sm:p-8 shadow-[var(--shadow-card)] transition-all duration-300 hover:border-rose-500/50 hover:bg-[var(--bg-card-hover)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-[var(--border-rose)] bg-[var(--rose-badge-bg)] px-3 py-1 text-xs font-bold text-[var(--rose-badge-text)] uppercase tracking-wider">
                    {category.badge}
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">Consenting Adults 18+</span>
                </div>

                <h3 className="mt-4 font-cinzel text-lg sm:text-xl font-bold uppercase tracking-wide text-[var(--text-primary)] group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                  {category.title}
                </h3>

                <h4 className="mt-1 text-xs font-semibold uppercase tracking-wider text-rose-600/90 dark:text-rose-300/80">
                  {category.subtitle}
                </h4>

                <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                  {category.description}
                </p>
              </div>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-5 flex items-center justify-between">
                <button
                  onClick={() => {
                    if (category.id === 'karachi-nightlife' || category.id === 'luxury-hotels') {
                      const el = document.getElementById('locations');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      onSelectCategory(category.title);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-rose-600 dark:text-rose-400 hover:underline uppercase transition-colors cursor-pointer"
                >
                  <span>{category.linkText}</span>
                </button>

                <button
                  onClick={onOpenBooking}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-bold text-[var(--text-primary)] hover:bg-rose-600 hover:text-white hover:border-rose-600 transition-all cursor-pointer shadow-sm"
                >
                  Inquire
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner Tagline */}
        <div className="mt-10 sm:mt-12 rounded-2xl border border-[var(--border-rose)] bg-[var(--bg-card)] p-5 sm:p-6 text-center shadow-[var(--shadow-card)]">
          <p className="font-cinzel text-xs sm:text-sm md:text-base font-bold text-amber-700 dark:text-amber-300 uppercase tracking-wide leading-relaxed">
            “We encourage informed decisions, responsible communication, personal privacy, and respect for consenting adults throughout every interaction.”
          </p>
        </div>

      </div>
    </section>
  );
};
