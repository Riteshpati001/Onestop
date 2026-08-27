import React, { useState, useEffect } from 'react';
import { CinematicBackground } from './components/CinematicBackground';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { EnquiryModal } from './components/EnquiryModal';

import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { GearFinderPage } from './pages/GearFinderPage';
import { AboutPage } from './pages/AboutPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ContactPage } from './pages/ContactPage';
import { QuotePage } from './pages/QuotePage';

import { PageRoute } from './types';

export function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>({ page: 'home' });
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [enquiryProductSlug, setEnquiryProductSlug] = useState<string | undefined>(undefined);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentRoute.page, (currentRoute as any).productSlug, (currentRoute as any).category]);

  const handleNavigate = (route: PageRoute) => {
    setCurrentRoute(route);
  };

  const handleOpenEnquiry = (productSlug?: string) => {
    setEnquiryProductSlug(productSlug);
    setIsEnquiryModalOpen(true);
  };

  const handleCloseEnquiry = () => {
    setIsEnquiryModalOpen(false);
    setEnquiryProductSlug(undefined);
  };

  return (
    <div className="relative min-h-screen bg-[#0A0A0A] text-[#F5F5F0] selection:bg-[#F2C94C] selection:text-[#0A0A0A] font-sans antialiased overflow-x-hidden">
      {/* Ambient Cinematic Studio Environment */}
      <CinematicBackground />

      {/* Persistent Navigation Header */}
      <Navbar
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        onOpenEnquiry={() => handleOpenEnquiry()}
      />

      {/* Main Content Area */}
      <main className="relative z-10">
        {currentRoute.page === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenEnquiry={handleOpenEnquiry}
          />
        )}

        {currentRoute.page === 'products' && (
          <ProductsPage
            initialCategory={currentRoute.category}
            initialSearch={(currentRoute as any).search || (currentRoute as any).searchQuery}
            onNavigate={handleNavigate}
            onOpenEnquiry={handleOpenEnquiry}
          />
        )}

        {currentRoute.page === 'product-detail' && (
          <ProductDetailPage
            productSlug={currentRoute.productSlug}
            onNavigate={handleNavigate}
            onOpenEnquiry={handleOpenEnquiry}
          />
        )}

        {currentRoute.page === 'gear-finder' && (
          <GearFinderPage
            onNavigate={handleNavigate}
            onOpenEnquiry={handleOpenEnquiry}
          />
        )}

        {currentRoute.page === 'about' && (
          <AboutPage
            onNavigate={handleNavigate}
            onOpenEnquiry={() => handleOpenEnquiry()}
          />
        )}

        {currentRoute.page === 'reviews' && (
          <ReviewsPage
            onNavigate={handleNavigate}
            onOpenEnquiry={() => handleOpenEnquiry()}
          />
        )}

        {currentRoute.page === 'contact' && (
          <ContactPage
            onNavigate={handleNavigate}
          />
        )}

        {currentRoute.page === 'quote' && (
          <QuotePage
            initialProductSlug={currentRoute.initialProductSlug}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      {/* Footer */}
      <Footer 
        onNavigate={handleNavigate} 
        onOpenEnquiry={() => handleOpenEnquiry()} 
      />

      {/* Mobile Sticky Bottom Navigation */}
      <MobileBottomNav
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        onOpenEnquiry={() => handleOpenEnquiry()}
      />

      {/* Universal Enquiry / Quotation Modal */}
      <EnquiryModal
        isOpen={isEnquiryModalOpen}
        initialProductSlug={enquiryProductSlug}
        onClose={handleCloseEnquiry}
      />
    </div>
  );
}

export default App;
