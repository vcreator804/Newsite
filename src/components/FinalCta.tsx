import React from 'react';
import { MessageSquare, Check } from 'lucide-react';
import { siteConfig } from '../data/content';

interface FinalCtaProps {
  onOpenBooking: () => void;
}

export const FinalCta: React.FC<FinalCtaProps> = ({ onOpenBooking }) => {
  return (
    <section className="relative overflow-hidden bg-[var(--bg-surface)] py-14 sm:py-20 border-t border-[var(--border-subtle)] text-center transition-colors duration-200">

      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-rose-500/10 blur-[140px]" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">

        {/* Main Heading */}
        <h2 className="font-cinzel text-2xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
          Discover VIP Karachi <br />
          <span className="text-rose-600 dark:text-rose-500">Escorts Today</span>
        </h2>

        {/* Subtitle */}
        <p className="mt-4 sm:mt-6 text-xs sm:text-base lg:text-lg leading-relaxed text-[var(--text-secondary)] max-w-2xl mx-auto">
          Whether you are exploring VIP escorts in Karachi, Karachi call girls listings, adult companionship categories, or popular nightlife destinations across DHA, Clifton, Gulshan-e-Iqbal, PECHS, and Bahadurabad, enjoy an organized browsing experience built on privacy and respect.
        </p>

        {/* 4 Feature Points */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-[var(--text-primary)]">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            Clear Profile Information
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            Privacy Awareness
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            Responsible Communication
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            Consenting Adults Only (18+)
          </span>
        </div>

        {/* Privacy & Respect Note */}
        <div className="mt-8 rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-4 sm:p-5 max-w-2xl mx-auto text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
          <strong className="text-[var(--text-primary)]">Privacy, Respect &amp; Responsible Interactions:</strong>{' '}
          Every interaction should be based on informed agreement, mutual consent, and respect. Avoid sharing unnecessary personal details, and ensure all arrangements comply with applicable laws.
        </div>

        {/* Action Buttons */}
        <div className="mt-8 sm:mt-10 flex flex-col items-center justify-center gap-3 sm:gap-4 sm:flex-row">
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-6 sm:px-8 py-3.5 sm:py-4 text-xs sm:text-base font-bold text-white shadow-xl shadow-emerald-950/20 transition-all hover:scale-[1.02]"
          >
            <MessageSquare className="h-5 w-5 fill-current" />
            <span>Book Karachi Escorts via WhatsApp</span>
          </a>

          <button
            onClick={onOpenBooking}
            className="flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[var(--border-rose)] bg-[var(--rose-badge-bg)] px-6 py-3.5 sm:py-4 text-xs sm:text-base font-bold text-rose-700 dark:text-rose-300 hover:bg-rose-600 hover:text-white transition-all cursor-pointer"
          >
            <span>Book Online Form</span>
          </button>
        </div>

        {/* Direct Call Link */}
        <p className="mt-6 text-xs sm:text-sm text-[var(--text-muted)]">
          Or call{' '}
          <a
            href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
            className="font-bold text-rose-600 dark:text-rose-400 hover:underline underline-offset-4"
          >
            {siteConfig.phoneDisplay}
          </a>{' '}
          for discreet assistance
        </p>

      </div>
    </section>
  );
};
