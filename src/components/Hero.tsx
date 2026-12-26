import React from 'react';
import { MessageSquare, Users, ShieldCheck, Clock, Award, Star } from 'lucide-react';
import { siteConfig } from '../data/content';
import { ModelCardImage } from './ModelCardImage';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenModels: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onOpenModels }) => {
  return (
    <section className="relative overflow-hidden bg-[var(--bg-canvas)] pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-20 lg:pb-28 transition-colors duration-200">
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-96 w-[700px] rounded-full bg-rose-500/10 dark:bg-rose-900/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-rose-600/5 dark:bg-rose-600/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          
          {/* Left Column: Hero Text Content matching video */}
          <div className="lg:col-span-7 text-center lg:text-left">
            
            {/* VIP Status Tag */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-rose)] bg-[var(--rose-badge-bg)] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--rose-badge-text)] backdrop-blur-sm shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-600"></span>
              </span>
              <span>VIP Karachi Escorts • No 1 Call Girls Karachi</span>
            </div>

            {/* Main H1 Heading */}
            <h1 className="mt-6 font-cinzel text-2xl font-extrabold tracking-tight text-[var(--text-primary)] uppercase sm:text-4xl md:text-5xl lg:text-[2.6rem] lg:leading-[1.18]">
              Discover VIP Escorts in Karachi –{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-rose-500 to-pink-500">
                Premium Companionship &amp; Exclusive Experiences
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base md:text-lg max-w-2xl mx-auto lg:mx-0">
              Explore VIP escorts in Karachi and discover adult companionship listings covering DHA, Clifton, Gulshan-e-Iqbal, PECHS, Bahadurabad, and other popular areas. Browse detailed adult profiles, explore different companionship preferences, and find information about Karachi&apos;s popular nightlife and hospitality destinations. Enjoy a discreet browsing experience with an emphasis on privacy, respectful communication, and arrangements between consenting adults.
            </p>

            {/* Dual Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 lg:justify-start">
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-center gap-2.5 rounded-xl bg-rose-600 px-7 py-3 text-xs sm:text-sm font-bold tracking-wider text-white uppercase shadow-lg shadow-rose-900/30 transition-all hover:bg-rose-500 hover:shadow-rose-600/40"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Book Karachi Escorts</span>
              </a>

              <a
                href="#models"
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-7 py-3 text-xs sm:text-sm font-bold tracking-wider text-[var(--text-primary)] uppercase shadow-sm transition-all hover:border-rose-500/50 hover:bg-[var(--bg-card-hover)] cursor-pointer"
              >
                <Users className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                <span>Browse Profiles</span>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4 border-t border-[var(--border-subtle)] pt-7 text-left">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-[var(--rose-badge-bg)] p-2.5 text-rose-600 dark:text-rose-400 border border-[var(--border-rose)]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-wider">Privacy Focused</div>
                  <div className="text-[11px] text-[var(--text-muted)]">Discreet Browsing</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-[var(--rose-badge-bg)] p-2.5 text-rose-600 dark:text-rose-400 border border-[var(--border-rose)]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-wider">25 Karachi Areas</div>
                  <div className="text-[11px] text-[var(--text-muted)]">DHA to Bahadurabad</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-[var(--rose-badge-bg)] p-2.5 text-rose-600 dark:text-rose-400 border border-[var(--border-rose)]">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-wider">Consenting Adults</div>
                  <div className="text-[11px] text-[var(--text-muted)]">Respectful Etiquette</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Model Portrait with Glowing Frame */}
          <div className="lg:col-span-5 relative flex justify-center mt-4 lg:mt-0">
            <div className="relative w-full max-w-md">
              
              {/* Outer decorative ring and glow */}
              <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-tr from-rose-600 to-pink-600 opacity-30 dark:opacity-40 blur-lg transition duration-1000 group-hover:opacity-60" />
              
              {/* Main Model Showcase Card */}
              <div className="relative overflow-hidden rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-2 shadow-[var(--shadow-card)]">
                <div className="relative aspect-[3/4] sm:aspect-[4/5] min-h-[350px] sm:min-h-[450px] w-full overflow-hidden rounded-xl bg-zinc-900">
                  <ModelCardImage
                    modelId="zoya-khan"
                    modelName="Zoya K."
                    category="VIP"
                    className="h-full w-full object-cover object-top sm:object-center transition-transform duration-700 hover:scale-105"
                  />
                  
                  {/* Subtle gradient vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Overlay Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600/95 px-3 py-1 text-xs font-bold text-white shadow-md backdrop-blur-md">
                      <Star className="h-3.5 w-3.5 fill-current" />
                      VIP Elite Model
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400 backdrop-blur-md border border-emerald-500/40">
                      ● Available Now
                    </span>
                  </div>

                  {/* Bottom Portrait Info */}
                  <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/15 bg-black/80 p-3.5 sm:p-4 backdrop-blur-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-cinzel text-base sm:text-lg font-bold text-white">Zoya K.</h3>
                        <p className="text-xs text-rose-300">DHA Phase 6 & Clifton In-Call</p>
                      </div>
                      <button
                        onClick={onOpenBooking}
                        className="rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-rose-500 transition-colors cursor-pointer shadow"
                      >
                        Book Now
                      </button>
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
