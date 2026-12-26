import React from 'react';
import { whyExplorePoints } from '../data/content';
import { ArrowRight, ShieldCheck } from 'lucide-react';

interface WhyChooseUsProps {
  onOpenBooking: () => void;
  onOpenAgencyInfo: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onOpenBooking, onOpenAgencyInfo }) => {
  return (
    <section id="why-us" className="relative bg-[var(--bg-canvas)] py-14 sm:py-16 lg:py-24 border-t border-[var(--border-subtle)] transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Main Section Header */}
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-rose)] bg-[var(--rose-badge-bg)] px-3 py-1 text-xs font-semibold text-[var(--rose-badge-text)] shadow-sm">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Privacy, Respect &amp; Organized Browsing</span>
          </div>

          <h2 className="mt-4 font-cinzel text-2xl font-extrabold uppercase tracking-wide text-[var(--text-primary)] sm:text-3xl md:text-4xl">
            Why Explore <span className="text-rose-600 dark:text-rose-500">VIP Karachi Escorts?</span>
          </h2>
          <p className="mt-3 text-xs sm:text-sm md:text-base text-[var(--text-secondary)] max-w-3xl mx-auto leading-relaxed">
            VIP Karachi Escorts provides an organized online platform for visitors interested in adult companionship information, profile categories, and Karachi’s popular locations. From DHA and Clifton to Gulshan-e-Iqbal, PECHS, Bahadurabad, and North Nazimabad, explore the city’s neighborhoods and hospitality destinations with clarity and privacy awareness.
          </p>
        </div>

        {/* 12 Numbered Reasons Grid */}
        <div className="mt-10 sm:mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyExplorePoints.map((point) => (
            <div
              key={point.number}
              className="group relative rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-5 sm:p-6 shadow-[var(--shadow-card)] transition-all duration-300 hover:border-rose-500/50 hover:bg-[var(--bg-card-hover)]"
            >
              <div className="flex items-start gap-3.5">
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl border border-[var(--border-rose)] bg-[var(--rose-badge-bg)] font-cinzel text-xs font-bold text-rose-600 dark:text-rose-400 transition-colors group-hover:bg-rose-600 group-hover:text-white">
                  {point.number}
                </span>
                <h3 className="mt-0.5 font-cinzel text-sm sm:text-base font-bold text-[var(--text-primary)] group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                  {point.title}
                </h3>
              </div>

              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                {point.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-3.5">
          <button
            onClick={onOpenAgencyInfo}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-rose-600 px-8 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-md shadow-rose-900/20 hover:bg-rose-500 transition-all cursor-pointer"
          >
            <span>About VIP Karachi Escorts</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            onClick={onOpenBooking}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-[var(--text-primary)] hover:border-rose-500/50 hover:bg-[var(--bg-card-hover)] transition-all cursor-pointer"
          >
            <span>Make an Inquiry</span>
          </button>
        </div>

      </div>
    </section>
  );
};
