import React, { useState } from 'react';
import { modelsData } from '../data/models';
import { ModelProfile } from '../types';
import { Sparkles, MapPin, CheckCircle2, MessageSquare, Calendar, Eye, Filter, Camera } from 'lucide-react';
import { ModelCardImage } from './ModelCardImage';
import { ImageLightboxModal } from './ImageLightboxModal';

interface OnPageModelsGalleryProps {
  onSelectModelForBooking: (modelName: string, category: string) => void;
  onOpenImageUploader?: (modelId?: string) => void;
}

export const OnPageModelsGallery: React.FC<OnPageModelsGalleryProps> = ({
  onSelectModelForBooking,
  onOpenImageUploader
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeLocation, setActiveLocation] = useState<string>('All');
  const [lightboxImages, setLightboxImages] = useState<string[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxTitle, setLightboxTitle] = useState('');

  const categories = [
    { label: 'All Escorts', value: 'All' },
    { label: 'VIP Escorts', value: 'VIP' },
    { label: 'Independent', value: 'Independent' },
    { label: 'Russian / Foreign', value: 'Russian / International' },
    { label: 'Call Girls', value: 'Call Girls' }
  ];

  const locations = [
    { label: 'All Areas', value: 'All' },
    { label: 'DHA Karachi', value: 'DHA' },
    { label: 'Clifton', value: 'Clifton' },
    { label: '5-Star Hotels', value: 'Hotel' }
  ];

  const filteredModels = modelsData.filter((model) => {
    const matchesCat = activeCategory === 'All' || model.category === activeCategory;
    const matchesLoc = activeLocation === 'All' || 
      (activeLocation === 'DHA' && model.location.toLowerCase().includes('dha')) ||
      (activeLocation === 'Clifton' && model.location.toLowerCase().includes('clifton')) ||
      (activeLocation === 'Hotel' && (model.location.toLowerCase().includes('hotel') || model.location.toLowerCase().includes('marriott') || model.location.toLowerCase().includes('continental')));
    return matchesCat && matchesLoc;
  });

  const handleOpenPhotos = (model: ModelProfile) => {
    const allImgs = model.galleryImages && model.galleryImages.length > 0 
      ? model.galleryImages 
      : [model.image];
    setLightboxImages(allImgs);
    setLightboxIndex(0);
    setLightboxTitle(`${model.name} • Karachi Escorts`);
    setLightboxOpen(true);
  };

  return (
    <section id="models" className="relative bg-[var(--bg-canvas)] py-14 sm:py-16 lg:py-24 border-t border-[var(--border-subtle)] transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with High-Rank SEO Keywords */}
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-rose)] bg-[var(--rose-badge-bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--rose-badge-text)] shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </span>
            <span>Organized Listings • VIP Karachi Escorts</span>
          </div>

          <h2 className="mt-4 font-cinzel text-2xl font-extrabold uppercase tracking-wide text-[var(--text-primary)] sm:text-3xl md:text-4xl lg:text-5xl">
            Explore VIP Escorts in Karachi <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-rose-500 to-pink-500">
              Adult Companionship &amp; Call Girls Listings
            </span>
          </h2>

          <p className="mt-3 text-xs sm:text-sm text-[var(--text-secondary)] sm:text-base max-w-3xl mx-auto">
            Browse available adult profiles and their general descriptions in an organized, easy-to-browse format. All interactions should involve consenting adults, respect personal boundaries, and comply with applicable laws.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="mt-10 sm:mt-12 rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-4 sm:p-5 shadow-[var(--shadow-card)]">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            
            {/* Category Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mr-1 flex items-center gap-1">
                <Filter className="h-3.5 w-3.5" /> Filter:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setActiveCategory(cat.value)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    activeCategory === cat.value
                      ? 'bg-rose-600 text-white shadow-md shadow-rose-900/30'
                      : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-card-hover)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Location Selector & Photo Upload Button */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-[var(--text-muted)] font-medium">Area:</span>
                <div className="flex gap-1.5">
                  {locations.map((loc) => (
                    <button
                      key={loc.value}
                      onClick={() => setActiveLocation(loc.value)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                        activeLocation === loc.value
                          ? 'bg-rose-500/20 text-rose-600 dark:text-rose-400 font-bold border border-rose-500/40'
                          : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)]'
                      }`}
                    >
                      {loc.label}
                    </button>
                  ))}
                </div>
              </div>

              {onOpenImageUploader && (
                <button
                  onClick={() => onOpenImageUploader()}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-rose)] bg-[var(--rose-badge-bg)] px-3 py-1.5 text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-600 hover:text-white transition-all cursor-pointer ml-auto sm:ml-0"
                  title="Upload custom photos"
                >
                  <Camera className="h-3.5 w-3.5" />
                  <span>Upload Photos</span>
                </button>
              )}
            </div>

          </div>

          {/* Active Results Summary */}
          <div className="mt-3.5 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>Showing <strong className="text-[var(--text-primary)]">{filteredModels.length}</strong> verified escorts ready for dispatch</span>
            <span className="hidden sm:inline text-emerald-600 dark:text-emerald-400 font-medium">⚡ Average dispatch: 15–25 mins in DHA &amp; Clifton</span>
          </div>
        </div>

        {/* Models Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredModels.map((model) => {
            const encodedWhatsAppMsg = encodeURIComponent(
              `Hi Karachi Escorts, I would like to book ${model.name} (${model.category} Escort) for an appointment. Please confirm availability.`
            );
            const whatsappLink = `https://wa.me/923703464100?text=${encodedWhatsAppMsg}`;

            return (
              <div
                key={model.id}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] shadow-[var(--shadow-card)] transition-all duration-300 hover:border-rose-500/60 hover:shadow-[var(--shadow-elevated)] hover:-translate-y-1"
              >
                {/* Photo Container */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[var(--bg-surface)]">
                  <ModelCardImage
                    modelId={model.id}
                    defaultSrc={model.image}
                    alt={`Karachi Escort ${model.name} - ${model.category} Companion in Karachi`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-md border border-white/20">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>Available Now</span>
                    </span>

                    <span className="rounded-full bg-rose-600 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-md">
                      {model.category}
                    </span>
                  </div>

                  {/* Quick Photo Preview Button */}
                  <button
                    onClick={() => handleOpenPhotos(model)}
                    className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition-all hover:bg-rose-600 hover:scale-110 cursor-pointer shadow-md"
                    title="View high-resolution photos"
                    aria-label={`View photos of ${model.name}`}
                  >
                    <Eye className="h-4 w-4" />
                  </button>

                  {/* Bottom Image Stats */}
                  <div className="absolute bottom-3 left-3 text-white">
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-cinzel text-lg font-bold tracking-wide drop-shadow-md">
                        {model.name}
                      </h3>
                      {model.verified && (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 fill-emerald-400/20" />
                      )}
                    </div>
                    <p className="text-xs text-zinc-300 drop-shadow">
                      {model.age} yrs • Height: {model.height}
                    </p>
                  </div>
                </div>

                {/* Card Content Details */}
                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    {/* Location Pin */}
                    <div className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)] font-medium">
                      <MapPin className="h-3.5 w-3.5 flex-shrink-0 text-rose-500" />
                      <span className="truncate">{model.location}</span>
                    </div>

                    {/* Bio Snippet */}
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-2">
                      {model.bio}
                    </p>

                    {/* Availability & Confidentiality Info */}
                    <div className="mt-3.5 rounded-xl bg-[var(--bg-surface)] p-2.5 border border-[var(--border-subtle)] text-[11px] space-y-1">
                      <div className="flex items-center justify-between text-[var(--text-secondary)]">
                        <span className="font-medium text-[var(--text-muted)]">Availability:</span>
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">In-Call &amp; Hotel Outcall</span>
                      </div>
                      <div className="flex items-center justify-between text-[var(--text-secondary)] border-t border-[var(--border-subtle)] pt-1">
                        <span className="font-medium text-[var(--text-muted)]">Arrangements:</span>
                        <span className="font-medium text-[var(--text-primary)]">Discreet via WhatsApp</span>
                      </div>
                    </div>

                    {/* Service Tags */}
                    <div className="mt-3 flex flex-wrap gap-1">
                      {model.services.slice(0, 3).map((srv, idx) => (
                        <span
                          key={idx}
                          className="rounded-md bg-[var(--bg-surface)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                        >
                          {srv}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Dual Action CTA Buttons */}
                  <div className="mt-4 pt-3.5 border-t border-[var(--border-subtle)] grid grid-cols-2 gap-2">
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:bg-emerald-500 hover:shadow-emerald-900/30"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      <span>WhatsApp</span>
                    </a>

                    <button
                      onClick={() => onSelectModelForBooking(model.name, model.category)}
                      className="flex items-center justify-center gap-1.5 rounded-xl bg-rose-600 px-3 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:bg-rose-500 hover:shadow-rose-900/30 cursor-pointer"
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      <span>Book Now</span>
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Gallery Privacy & Respect Footnote */}
        <div className="mt-10 rounded-2xl border border-[var(--border-card)] bg-[var(--bg-surface)] p-5 text-center">
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            <strong className="text-[var(--text-primary)]">Privacy, Respect &amp; Responsible Interactions:</strong> Every interaction should be based on informed agreement, mutual consent, and respect. Only consenting adults (18+) should participate, and all arrangements must comply with applicable laws.
          </p>
        </div>

      </div>

      {/* Image Lightbox Modal */}
      <ImageLightboxModal
        isOpen={lightboxOpen}
        images={lightboxImages}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onNext={() => setLightboxIndex((prev) => (prev + 1) % lightboxImages.length)}
        onPrev={() => setLightboxIndex((prev) => (prev - 1 + lightboxImages.length) % lightboxImages.length)}
        title={lightboxTitle}
      />
    </section>
  );
};
