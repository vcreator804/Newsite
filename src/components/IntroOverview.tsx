import React from 'react';
import { CheckCircle2, Shield, HeartHandshake, MapPin } from 'lucide-react';
import { siteConfig } from '../data/content';
import { ModelCardImage } from './ModelCardImage';

interface IntroOverviewProps {
  onOpenBooking: () => void;
  onOpenModels: () => void;
}

export const IntroOverview: React.FC<IntroOverviewProps> = ({ onOpenBooking, onOpenModels }) => {
  return (
    <section className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-14 sm:py-16 lg:py-24 transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header matching video */}
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="font-cinzel text-2xl font-extrabold uppercase tracking-wide text-[var(--text-primary)] sm:text-3xl md:text-4xl">
            Welcome to VIP Karachi Escorts – <br className="hidden sm:inline" />
            <span className="text-rose-600 dark:text-rose-500">Your Guide to Exclusive Companionship</span>
          </h2>
          
          <p className="mt-3 text-xs font-semibold tracking-wider text-rose-600 dark:text-rose-400 uppercase sm:text-sm md:text-base">
            Discover Premium Companionship &amp; Karachi Nightlife
          </p>
        </div>

        {/* 2-Column Content Layout: Editorial Copy on Left, Portrait Card on Right */}
        <div className="mt-10 sm:mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          
          {/* Editorial Content Column */}
          <div className="lg:col-span-7 space-y-5 text-[var(--text-secondary)]">
            
            <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              Welcome to <strong className="text-[var(--text-primary)]">VIP Karachi Escorts</strong>, a dedicated online platform introducing visitors to adult companionship listings, popular Karachi locations, nightlife, and hospitality destinations. Karachi is a vibrant metropolitan city with a diverse lifestyle, modern commercial centers, luxury hotels, restaurants, and exciting evening attractions across <span className="text-[var(--text-primary)] font-medium">DHA, Clifton, Gulshan-e-Iqbal, PECHS, and Bahadurabad</span>.
            </p>

            <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              If you are searching for <strong className="text-[var(--text-primary)]">VIP escorts in Karachi</strong>, Karachi escorts, or adult companionship information, our website provides an organized browsing experience featuring profile descriptions, different companionship categories, and popular city locations. We aim to make information accessible while emphasizing respectful communication, personal privacy, clear expectations, and arrangements between consenting adults.
            </p>

            <p className="text-sm sm:text-base leading-relaxed font-medium text-[var(--text-primary)]">
              Whether you are a local resident or visiting Karachi, our platform introduces different aspects of the city’s adult companionship listings and nightlife environment.
            </p>

            {/* Bullet Points with Checkmarks */}
            <ul className="mt-6 space-y-3.5 border-t border-[var(--border-subtle)] pt-6">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-rose-600 dark:text-rose-500" />
                <span className="text-xs sm:text-sm font-medium text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-primary)]">Organized VIP adult profiles</strong> covering different companionship categories and preferences
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-rose-600 dark:text-rose-500" />
                <span className="text-xs sm:text-sm font-medium text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-primary)]">25 popular Karachi locations</strong> including DHA, Clifton, Gulshan-e-Iqbal, PECHS &amp; Bahadurabad
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-rose-600 dark:text-rose-500" />
                <span className="text-xs sm:text-sm font-medium text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-primary)]">Nightlife &amp; hospitality guides</strong> featuring restaurants, cafés, coastal attractions &amp; hotels
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-rose-600 dark:text-rose-500" />
                <span className="text-xs sm:text-sm font-medium text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-primary)]">Privacy &amp; respectful interactions</strong> exclusively between consenting adults following applicable laws
                </span>
              </li>
            </ul>

            {/* Quick Action Links */}
            <div className="flex flex-wrap items-center gap-3.5 pt-4">
              <button
                onClick={onOpenBooking}
                className="min-h-[44px] rounded-xl bg-rose-600 px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-rose-900/20 hover:bg-rose-500 transition-all cursor-pointer"
              >
                Book Karachi Escorts
              </button>
              <button
                onClick={onOpenModels}
                className="min-h-[44px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-6 py-3 text-xs sm:text-sm font-bold text-[var(--text-primary)] shadow-sm hover:border-rose-500/50 hover:bg-[var(--bg-card-hover)] transition-all cursor-pointer"
              >
                Explore Adult Profiles
              </button>
            </div>

          </div>

          {/* Right Column: Model Portrait in Red Dress */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div className="overflow-hidden rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-2 shadow-[var(--shadow-card)]">
                <div className="relative aspect-[3/4] sm:aspect-[4/5] min-h-[350px] sm:min-h-[460px] w-full overflow-hidden rounded-xl bg-zinc-900">
                  <ModelCardImage
                    modelId="alizeh-shah"
                    modelName="Alizeh S."
                    category="Independent"
                    className="h-full w-full object-cover object-top sm:object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                  
                  <div className="absolute top-4 right-4 rounded-full bg-rose-600/90 px-3 py-1 text-xs font-bold text-white shadow backdrop-blur-sm">
                    Verified Roster
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/15 bg-black/80 p-3.5 sm:p-4 backdrop-blur-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-cinzel text-sm sm:text-base font-bold text-white">Alizeh S. (22)</p>
                        <p className="flex items-center gap-1 text-xs text-rose-300">
                          <MapPin className="h-3 w-3" /> DHA Phase 5, Karachi
                        </p>
                      </div>
                      <a
                        href={siteConfig.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg bg-rose-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-rose-500 shadow"
                      >
                        Inquire
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
