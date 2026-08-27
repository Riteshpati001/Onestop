import React, { useState, useEffect } from 'react';
import { Camera, Compass, Sparkles, MapPin, Phone, MessageSquare, Menu, X, FileText, ChevronRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { PageRoute } from '../types';

interface NavbarProps {
  currentRoute?: PageRoute;
  currentPage?: string;
  onNavigate: (route: PageRoute) => void;
  onOpenEnquiry: (productSlug?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, currentPage, onNavigate, onOpenEnquiry }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', route: { page: 'home' } as PageRoute },
    { label: 'Products', route: { page: 'products' } as PageRoute },
    { label: 'Find Your Gear', route: { page: 'gear-finder' } as PageRoute, isSpecial: true },
    { label: 'About Store', route: { page: 'about' } as PageRoute },
    { label: 'Reviews', route: { page: 'reviews' } as PageRoute },
    { label: 'Visit & Contact', route: { page: 'contact' } as PageRoute }
  ];

  const isCurrentActive = (itemRoute: PageRoute) => {
    const activePage = currentRoute?.page || currentPage || 'home';
    return itemRoute.page === activePage;
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-3 bg-[#0A0A0A]/92 backdrop-blur-xl border-b border-white/[0.08] shadow-2xl shadow-black/70'
          : 'py-5 bg-gradient-to-b from-[#0A0A0A]/90 to-transparent backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          id="nav-logo-btn"
          onClick={() => {
            onNavigate({ page: 'home' });
            setMobileMenuOpen(false);
          }}
          className="flex items-center gap-3 group text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2C94C] rounded-lg p-1"
        >
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-[#F2C94C] to-[#C9981E] p-[1px] shadow-lg shadow-[#F2C94C]/15">
            <div className="w-full h-full bg-[#121212] rounded-[11px] flex items-center justify-center group-hover:bg-[#1A1A1A] transition-colors">
              <Camera className="w-5 h-5 text-[#F2C94C] transition-transform group-hover:scale-110" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#0A0A0A]" title="Store Open in Bhubaneswar" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-extrabold tracking-wider text-xl text-[#F5F5F0] group-hover:text-[#F2C94C] transition-colors">
                ONE STOP
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#F2C94C]/15 text-[#F2C94C] border border-[#F2C94C]/30 font-mono font-medium hidden sm:inline-block">
                BHUBANESWAR
              </span>
            </div>
            <p className="text-[11px] text-neutral-400 font-normal tracking-wide">
              Cameras • Lenses • Cinema Gear
            </p>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-white/[0.03] border border-white/[0.08] p-1.5 rounded-full backdrop-blur-md">
          {navItems.map((item, idx) => {
            const active = isCurrentActive(item.route);
            return (
              <button
                key={idx}
                id={`desktop-nav-link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => onNavigate(item.route)}
                className={`relative px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-200 focus:outline-none ${
                  active
                    ? 'text-[#0A0A0A] bg-[#F2C94C] font-semibold shadow-md shadow-[#F2C94C]/25'
                    : item.isSpecial
                    ? 'text-[#F2C94C] hover:text-white hover:bg-white/[0.06] flex items-center gap-1.5'
                    : 'text-neutral-300 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                {item.isSpecial && !active && <Sparkles className="w-3.5 h-3.5 text-[#F2C94C]" />}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Phone, Quote & WhatsApp */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            id="nav-phone-call"
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-neutral-300 hover:text-white hover:bg-white/[0.06] border border-transparent hover:border-white/10 transition-all"
            title="Call One Stop Store"
          >
            <Phone className="w-3.5 h-3.5 text-[#F2C94C]" />
            <span className="font-mono text-xs">{BUSINESS_INFO.phone}</span>
          </a>

          <button
            id="nav-quote-btn"
            onClick={() => onNavigate({ page: 'quote' })}
            className="relative flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-[#F2C94C] text-[#0A0A0A] hover:bg-[#FDD835] active:scale-95 transition-all shadow-lg shadow-[#F2C94C]/20"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Get a Quote</span>
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            id="nav-quote-mobile-direct"
            onClick={() => onNavigate({ page: 'quote' })}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#F2C94C] text-[#0A0A0A] sm:hidden shadow-md shadow-[#F2C94C]/15"
          >
            Quote
          </button>
          <button
            id="mobile-nav-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-neutral-200 hover:text-white active:scale-95 transition-all"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div 
          id="mobile-drawer-menu"
          className="lg:hidden mt-3 mx-4 p-4 rounded-2xl bg-[#121212]/95 backdrop-blur-2xl border border-white/10 shadow-2xl space-y-3 animate-in fade-in slide-in-from-top-4 duration-200"
        >
          <div className="grid grid-cols-1 gap-1">
            {navItems.map((item, idx) => {
              const active = isCurrentActive(item.route);
              return (
                <button
                  key={idx}
                  id={`mobile-nav-item-${idx}`}
                  onClick={() => {
                    onNavigate(item.route);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center justify-between w-full px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    active
                      ? 'bg-[#F2C94C] text-[#0A0A0A] font-semibold'
                      : 'text-neutral-200 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {item.isSpecial && <Sparkles className={`w-4 h-4 ${active ? 'text-[#0A0A0A]' : 'text-[#F2C94C]'}`} />}
                    <span>{item.label}</span>
                  </div>
                  <ChevronRight className={`w-4 h-4 ${active ? 'text-[#0A0A0A]' : 'text-neutral-500'}`} />
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
            <button
              id="mobile-request-quote-btn"
              onClick={() => {
                onNavigate({ page: 'quote' });
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#F2C94C] text-[#0A0A0A] font-bold text-sm shadow-lg shadow-[#F2C94C]/20"
            >
              <FileText className="w-4 h-4" />
              Request Custom Quotation
            </button>

            <a
              id="mobile-call-store-link"
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-neutral-200 text-xs font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-[#F2C94C]" />
              Call Store ({BUSINESS_INFO.phone})
            </a>
          </div>

          <div className="text-center pt-2">
            <p className="text-[11px] text-neutral-400">
              📍 {BUSINESS_INFO.address.line1}, {BUSINESS_INFO.address.line2}, {BUSINESS_INFO.address.city}
            </p>
          </div>
        </div>
      )}
    </header>
  );
};
