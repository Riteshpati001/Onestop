import React from 'react';
import { Camera, MapPin, Phone, Mail, Clock, ShieldCheck, Sparkles, ArrowUpRight, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, AUTHORIZED_BRANDS } from '../data/business';
import { CATEGORIES } from '../data/categories';
import { PageRoute, CategoryId } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEnquiry: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenEnquiry }) => {
  return (
    <footer id="main-footer" className="relative bg-[#070707] border-t border-white/[0.08] pt-16 pb-24 lg:pb-12 text-neutral-400 overflow-hidden">
      {/* Ambient background glow */}
      <div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] rounded-full opacity-10 blur-[140px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #F2C94C 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/[0.08]">
          
          {/* Brand & Store summary */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F2C94C] to-[#C9981E] p-[1px]">
                <div className="w-full h-full bg-[#121212] rounded-[11px] flex items-center justify-center">
                  <Camera className="w-5 h-5 text-[#F2C94C]" />
                </div>
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-[#F5F5F0] tracking-wide">
                  ONE STOP
                </h3>
                <p className="text-xs text-[#F2C94C] font-medium">
                  Camera & Photography Equipment Store
                </p>
              </div>
            </div>

            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              Bhubaneswar’s premier destination for cinema cameras, professional lenses, creator audio, studio lighting, and genuine equipment with authorized brand warranty.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-xs text-neutral-300">
                <ShieldCheck className="w-3.5 h-3.5 text-[#F2C94C]" />
                Authorized Brand Warranty
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-xs text-neutral-300">
                <Sparkles className="w-3.5 h-3.5 text-[#F2C94C]" />
                Hands-On Studio Demos
              </span>
            </div>

            <div className="pt-2">
              <p className="text-xs text-neutral-500">
                Store Manager: <span className="text-neutral-300 font-medium">{BUSINESS_INFO.manager}</span>
              </p>
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-3">
            <h4 className="font-display text-sm font-semibold text-white tracking-wider uppercase">
              Product Categories
            </h4>
            <ul className="space-y-2 text-xs">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    id={`footer-category-link-${cat.id}`}
                    onClick={() => onNavigate({ page: 'products', category: cat.id as CategoryId })}
                    className="hover:text-[#F2C94C] transition-colors flex items-center justify-between w-full text-left group"
                  >
                    <span>{cat.name}</span>
                    <span className="text-[10px] text-neutral-600 group-hover:text-[#F2C94C]/70 font-mono">
                      {cat.itemCount} items
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-3">
            <h4 className="font-display text-sm font-semibold text-white tracking-wider uppercase">
              Explore Store
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  id="footer-nav-home"
                  onClick={() => onNavigate({ page: 'home' })}
                  className="hover:text-[#F2C94C] transition-colors"
                >
                  Home Storefront
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-gear-finder"
                  onClick={() => onNavigate({ page: 'gear-finder' })}
                  className="hover:text-[#F2C94C] text-[#F2C94C]/90 font-medium transition-colors flex items-center gap-1.5"
                >
                  <Sparkles className="w-3 h-3 text-[#F2C94C]" />
                  Find Your Gear (Advisor)
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-quote"
                  onClick={() => onNavigate({ page: 'quote' })}
                  className="hover:text-[#F2C94C] transition-colors"
                >
                  Request a Quotation
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-about"
                  onClick={() => onNavigate({ page: 'about' })}
                  className="hover:text-[#F2C94C] transition-colors"
                >
                  About One Stop
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-reviews"
                  onClick={() => onNavigate({ page: 'reviews' })}
                  className="hover:text-[#F2C94C] transition-colors"
                >
                  Customer Reviews
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-contact"
                  onClick={() => onNavigate({ page: 'contact' })}
                  className="hover:text-[#F2C94C] transition-colors"
                >
                  Store Location & Map
                </button>
              </li>
            </ul>
          </div>

          {/* Location & Store Contact */}
          <div className="space-y-3">
            <h4 className="font-display text-sm font-semibold text-white tracking-wider uppercase">
              Store Visit
            </h4>
            <div className="space-y-2.5 text-xs text-neutral-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#F2C94C] shrink-0 mt-0.5" />
                <span>
                  {BUSINESS_INFO.address.line1}, {BUSINESS_INFO.address.line2}, {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state} — {BUSINESS_INFO.address.pincode}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#F2C94C] shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="hover:text-white font-mono">
                  {BUSINESS_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#F2C94C] shrink-0" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-white truncate">
                  {BUSINESS_INFO.email}
                </a>
              </div>
              <div className="flex items-start gap-2 pt-1 text-neutral-400">
                <Clock className="w-4 h-4 text-[#F2C94C] shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-medium">Mon – Sat: 10:00 AM – 8:30 PM</p>
                  <p className="text-[11px] text-neutral-500">Sun: 11:00 AM – 6:00 PM</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                id="footer-google-maps-btn"
                href={BUSINESS_INFO.address.googleMapsDirectUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/10 text-xs text-white hover:bg-white/10 transition-all group"
              >
                <span>Get Google Maps Directions</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#F2C94C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

        </div>

        {/* Brand ribbons */}
        <div className="py-6 border-b border-white/[0.06] flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-400">
          <span className="font-mono text-[11px] text-neutral-500">OFFICIAL BRANDS AT STORE:</span>
          <div className="flex flex-wrap items-center gap-4">
            {AUTHORIZED_BRANDS.slice(0, 8).map((b, i) => (
              <span key={i} className="text-xs font-semibold text-neutral-400 hover:text-[#F2C94C] transition-colors cursor-default">
                {b.name}
              </span>
            ))}
          </div>
        </div>

        {/* Copyright & Disclaimer */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} One Stop, Bhubaneswar. All rights reserved.</p>
          <p className="text-[11px]">
            Demo Storefront Prototype • Verified Local Business in Bapuji Nagar, Odisha
          </p>
        </div>
      </div>
    </footer>
  );
};
