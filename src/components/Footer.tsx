import React from 'react';
import { siteConfig } from '../data/content';
import { Sparkles, Phone, Mail, MapPin, ShieldAlert, MessageSquare, Heart } from 'lucide-react';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenModels: () => void;
  onFilterCategory: (cat: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking, onOpenModels, onFilterCategory }) => {
  return (
    <footer id="contact" className="relative bg-[var(--bg-canvas)] border-t border-[var(--border-subtle)] pt-14 sm:pt-16 pb-12 text-[var(--text-secondary)] transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Top Brand Section matching video (00:45) */}
        <div className="text-center border-b border-[var(--border-subtle)] pb-10 sm:pb-12">
          <div className="inline-flex items-center justify-center gap-2 mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-600 text-white shadow-sm">
              <Sparkles className="h-4 w-4" />
            </div>
            <span className="font-cinzel text-2xl sm:text-3xl font-black uppercase tracking-wider text-[var(--text-primary)]">
              VIP Karachi <span className="text-rose-600 dark:text-rose-500">Escorts</span>
            </span>
          </div>

          <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
            VIP Karachi Escorts | No 1 Call Girls Karachi
          </p>

          <p className="mt-2 text-xs text-rose-600/90 dark:text-rose-400/80 tracking-wide font-medium">
            Privacy Awareness • Respectful Communication • Consenting Adults Only • 25 Popular Karachi Areas
          </p>
        </div>

        {/* 4-Column Footer Grid */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          
          {/* Col 1: About & Trust */}
          <div>
            <h4 className="font-cinzel text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">
              About VIP Karachi Escorts
            </h4>
            <p className="mt-4 text-xs leading-relaxed text-[var(--text-secondary)]">
              An organized online platform introducing adult companionship listings, nightlife, hospitality destinations, and 25 popular Karachi neighborhoods—emphasizing privacy, clear expectations, and respectful communication between consenting adults.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
              <ShieldAlert className="h-3.5 w-3.5 text-rose-600 dark:text-rose-500" />
              <span>Strictly 18+ Consenting Adults</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="font-cinzel text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs font-medium">
              <li>
                <a href="#" className="hover:text-rose-600 dark:hover:text-rose-400 transition-colors">Home</a>
              </li>
              <li>
                <a href="#models" className="hover:text-rose-600 dark:hover:text-rose-400 transition-colors">Explore Adult Profiles</a>
              </li>
              <li>
                <a href="#services" className="hover:text-rose-600 dark:hover:text-rose-400 transition-colors">Nightlife &amp; Hospitality</a>
              </li>
              <li>
                <a href="#locations" className="hover:text-rose-600 dark:hover:text-rose-400 transition-colors">25 Popular Karachi Areas</a>
              </li>
              <li>
                <a href="#how-to-book" className="hover:text-rose-600 dark:hover:text-rose-400 transition-colors">How to Inquire</a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-rose-600 dark:hover:text-rose-400 transition-colors">Why Explore Us</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-rose-600 dark:hover:text-rose-400 transition-colors">Frequently Asked Questions</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Useful Links (Exact SEO internal anchor links from video at 00:46) */}
          <div>
            <h4 className="font-cinzel text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">
              Useful Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs font-medium">
              <li>
                <button
                  onClick={() => onFilterCategory('Call Girls')}
                  className="flex items-center gap-1.5 hover:text-rose-600 dark:hover:text-rose-400 transition-colors text-left cursor-pointer"
                >
                  <span>🔥</span>
                  <span>Karachi Call Girls</span>
                </button>
              </li>
              <li>
                <a href="#services" className="flex items-center gap-1.5 hover:text-rose-600 dark:hover:text-rose-400 transition-colors">
                  <span>🔥</span>
                  <span>Escorts In Karachi</span>
                </a>
              </li>
              <li>
                <button
                  onClick={() => onFilterCategory('VIP')}
                  className="flex items-center gap-1.5 hover:text-rose-600 dark:hover:text-rose-400 transition-colors text-left cursor-pointer"
                >
                  <span>🔥</span>
                  <span>VIP Escorts Karachi</span>
                </button>
              </li>
              <li>
                <a href="#how-to-book" className="flex items-center gap-1.5 hover:text-rose-600 dark:hover:text-rose-400 transition-colors">
                  <span>🔥</span>
                  <span>How To Book Karachi Escort</span>
                </a>
              </li>
              <li>
                <button
                  onClick={() => onFilterCategory('Independent')}
                  className="flex items-center gap-1.5 hover:text-rose-600 dark:hover:text-rose-400 transition-colors text-left cursor-pointer"
                >
                  <span>🔥</span>
                  <span>Independent Escorts In Karachi</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Info matching video (00:46 - 00:47) */}
          <div>
            <h4 className="font-cinzel text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">
              Contact Info
            </h4>
            <p className="mt-2 text-[11px] text-rose-600 dark:text-rose-400 font-semibold">
              Instant Discreet Booking 18+ Only • 100% Privacy
            </p>

            <div className="mt-4 space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-rose-600 dark:text-rose-500 mt-0.5 flex-shrink-0" />
                <span>{siteConfig.address}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-rose-600 dark:text-rose-500 flex-shrink-0" />
                <a href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`} className="hover:text-rose-600 dark:hover:text-white font-medium">
                  {siteConfig.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-rose-600 dark:text-rose-500 flex-shrink-0" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-rose-600 dark:hover:text-white">
                  {siteConfig.email}
                </a>
              </div>

              <div className="pt-2">
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs font-bold text-white shadow-sm transition-all"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>WhatsApp Concierge</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Domain */}
        <div className="mt-10 sm:mt-12 border-t border-[var(--border-subtle)] pt-8 text-center text-xs text-[var(--text-muted)]">
          <p>© 2026 VIP Karachi Escorts | No 1 Call Girls Karachi • All Rights Reserved</p>
          <p className="mt-1">
            <a
              href="https://karachiescortvip.site/"
              className="font-mono text-[11px] text-rose-600/90 dark:text-rose-400/80 hover:underline"
            >
              karachiescortvip.site
            </a>
          </p>
        </div>

      </div>
    </footer>
  );
};
