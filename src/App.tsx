import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { QuickBookingBanner } from './components/QuickBookingBanner';
import { OnPageModelsGallery } from './components/OnPageModelsGallery';
import { IntroOverview } from './components/IntroOverview';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ServiceCategories } from './components/ServiceCategories';
import { LocationsCoverage } from './components/LocationsCoverage';
import { HowToBook } from './components/HowToBook';
import { ClientReviews } from './components/ClientReviews';
import { FaqSection } from './components/FaqSection';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { BookingModal } from './components/BookingModal';
import { ModelsGalleryModal } from './components/ModelsGalleryModal';
import { AgencyInfoModal } from './components/AgencyInfoModal';
import { ImageUploadModal } from './components/ImageUploadModal';
import { ThemeProvider } from './context/ThemeContext';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isModelsOpen, setIsModelsOpen] = useState(false);
  const [isAgencyOpen, setIsAgencyOpen] = useState(false);
  const [isImageUploadOpen, setIsImageUploadOpen] = useState(false);
  const [imageUploadModelId, setImageUploadModelId] = useState<string | undefined>();
  
  const [selectedCategory, setSelectedCategory] = useState('VIP & Elite Escorts');
  const [selectedModel, setSelectedModel] = useState('');
  const [modelFilter, setModelFilter] = useState('All');

  const handleOpenBooking = (category?: string, model?: string) => {
    if (category) setSelectedCategory(category);
    if (model) setSelectedModel(model);
    setIsBookingOpen(true);
  };

  const handleOpenCategory = (catName: string) => {
    // Map category name to filter
    if (catName.toLowerCase().includes('vip')) {
      setModelFilter('VIP');
      setSelectedCategory('VIP & Elite Escorts');
    } else if (catName.toLowerCase().includes('independent')) {
      setModelFilter('Independent');
      setSelectedCategory('Independent Escorts');
    } else if (catName.toLowerCase().includes('russian') || catName.toLowerCase().includes('international')) {
      setModelFilter('Russian / International');
      setSelectedCategory('Russian & International Escorts');
    } else if (catName.toLowerCase().includes('call girl')) {
      setModelFilter('Call Girls');
      setSelectedCategory('Premium Call Girls');
    } else {
      setModelFilter('All');
    }
    
    // Smooth scroll to the on-page models directory
    const modelsEl = document.getElementById('models');
    if (modelsEl) {
      modelsEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      setIsModelsOpen(true);
    }
  };

  const handleSelectModelForBooking = (modelName: string, category: string) => {
    setSelectedModel(modelName);
    setSelectedCategory(category);
    setIsBookingOpen(true);
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] antialiased selection:bg-rose-600 selection:text-white transition-colors duration-200 pb-16 sm:pb-0">
        
        {/* 1. Header / Navbar */}
        <Navbar
          onOpenBooking={() => handleOpenBooking()}
          onOpenModels={() => {
            const el = document.getElementById('models');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
            else setIsModelsOpen(true);
          }}
          onOpenImageUploader={() => {
            setImageUploadModelId(undefined);
            setIsImageUploadOpen(true);
          }}
        />

        <main>
          {/* 2. Hero Section with Top H1 & Call-to-Actions */}
          <Hero
            onOpenBooking={() => handleOpenBooking()}
            onOpenModels={() => {
              const el = document.getElementById('models');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
              else setIsModelsOpen(true);
            }}
          />

          {/* 3. Fast Action Banner */}
          <QuickBookingBanner
            onOpenBooking={() => handleOpenBooking()}
          />

          {/* 4. PRIMARY SECTION: On-Page Verified Models Directory (Crucial for 1-Page SEO & UX) */}
          <OnPageModelsGallery
            onSelectModelForBooking={handleSelectModelForBooking}
            onOpenImageUploader={(modelId) => {
              setImageUploadModelId(modelId);
              setIsImageUploadOpen(true);
            }}
          />

          {/* 5. Value Proposition & Editorial Intro */}
          <IntroOverview
            onOpenBooking={() => handleOpenBooking()}
            onOpenModels={() => {
              const el = document.getElementById('models');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          />

          {/* 6. Why Choose Us Section */}
          <WhyChooseUs
            onOpenBooking={() => handleOpenBooking()}
            onOpenAgencyInfo={() => setIsAgencyOpen(true)}
          />

          {/* 7. Service Categories */}
          <ServiceCategories
            onSelectCategory={handleOpenCategory}
            onOpenBooking={() => handleOpenBooking()}
          />

          {/* 8. Karachi Locations & 5-Star Hotel Coverage (Local SEO Anchor) */}
          <LocationsCoverage
            onOpenBooking={() => handleOpenBooking()}
          />

          {/* 9. Simple 3-Step Booking Process */}
          <HowToBook
            onOpenBooking={() => handleOpenBooking()}
            onOpenModels={() => {
              const el = document.getElementById('models');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          />

          {/* 10. Client Reviews & Testimonials */}
          <ClientReviews />

          {/* 12. Frequently Asked Questions (FAQ) */}
          <FaqSection />

          {/* 13. Final Ready to Book CTA Banner */}
          <FinalCta
            onOpenBooking={() => handleOpenBooking()}
          />
        </main>

        {/* 18. Comprehensive 1-Page Footer */}
        <Footer
          onOpenBooking={() => handleOpenBooking()}
          onOpenModels={() => {
            const el = document.getElementById('models');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onFilterCategory={(cat) => handleOpenCategory(cat)}
        />

        {/* 19. Persistent Floating WhatsApp & Mobile Bottom Bar */}
        <FloatingWhatsApp />

        {/* 20. Booking Modal */}
        <BookingModal
          isOpen={isBookingOpen}
          onClose={() => setIsBookingOpen(false)}
          preselectedCategory={selectedCategory}
          preselectedModel={selectedModel}
        />

        {/* 21. Models Gallery Modal (Optional Auxiliary View) */}
        <ModelsGalleryModal
          isOpen={isModelsOpen}
          onClose={() => setIsModelsOpen(false)}
          onSelectModelForBooking={handleSelectModelForBooking}
          initialFilter={modelFilter}
          onOpenImageUploader={(modelId) => {
            setImageUploadModelId(modelId);
            setIsImageUploadOpen(true);
          }}
        />

        {/* 22. Agency Information Modal */}
        <AgencyInfoModal
          isOpen={isAgencyOpen}
          onClose={() => setIsAgencyOpen(false)}
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* 23. Custom Photo & Image Upload Manager Modal */}
        <ImageUploadModal
          isOpen={isImageUploadOpen}
          onClose={() => {
            setIsImageUploadOpen(false);
            setImageUploadModelId(undefined);
          }}
          preselectedModelId={imageUploadModelId}
        />
      </div>
    </ThemeProvider>
  );
}
