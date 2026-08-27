import React from 'react';
import { 
  Camera, 
  MapPin, 
  Phone, 
  Mail, 
  ShieldCheck, 
  Award, 
  Users, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  Clock
} from 'lucide-react';
import { BUSINESS_INFO, AUTHORIZED_BRANDS } from '../data/business';
import { STORE_STATS } from '../data/reviews';
import { PageRoute } from '../types';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEnquiry: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenEnquiry }) => {
  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-16 animate-in fade-in duration-300">
      
      {/* Editorial Hero Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2C94C]/10 border border-[#F2C94C]/30 text-xs font-mono text-[#F2C94C]">
          <Camera className="w-3.5 h-3.5" />
          <span>ABOUT ONE STOP • BHUBANESWAR</span>
        </div>
        <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-[#F5F5F0] tracking-tight">
          Your Local Photography Destination.
        </h1>
        <p className="text-base sm:text-lg text-neutral-300 leading-relaxed font-normal">
          Founded to give Odisha’s photographers, wedding filmmakers, and digital creators an authentic showroom with hands-on gear demos, official manufacturer warranties, and honest expertise.
        </p>
      </div>

      {/* Store Highlights Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-6 rounded-2xl bg-[#121212] border border-white/10 text-center space-y-1">
          <p className="font-display text-3xl font-extrabold text-[#F2C94C]">{STORE_STATS.yearsInBusiness}</p>
          <p className="text-xs text-neutral-400">Years in Bhubaneswar</p>
        </div>
        <div className="p-6 rounded-2xl bg-[#121212] border border-white/10 text-center space-y-1">
          <p className="font-display text-3xl font-extrabold text-white">{STORE_STATS.brandsAuthorized}</p>
          <p className="text-xs text-neutral-400">Official Brand Partners</p>
        </div>
        <div className="p-6 rounded-2xl bg-[#121212] border border-white/10 text-center space-y-1">
          <p className="font-display text-3xl font-extrabold text-white">{STORE_STATS.creatorsServed}</p>
          <p className="text-xs text-neutral-400">Photographers & Filmmakers</p>
        </div>
        <div className="p-6 rounded-2xl bg-[#121212] border border-white/10 text-center space-y-1">
          <p className="font-display text-3xl font-extrabold text-[#F2C94C]">{STORE_STATS.ratingScore} ★</p>
          <p className="text-xs text-neutral-400">Google Customer Rating</p>
        </div>
      </div>

      {/* Story & Philosophy Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-5">
          <span className="text-xs font-mono text-[#F2C94C] tracking-widest uppercase">OUR MISSION</span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Built for Creators Who Care About Craft
          </h2>
          <p className="text-sm text-neutral-300 leading-relaxed">
            Located conveniently on MN Lane in Bapuji Nagar, One Stop is more than a retail counter—it is a central hub for the creative community across Bhubaneswar, Cuttack, Puri, and surrounding regions.
          </p>
          <p className="text-sm text-neutral-400 leading-relaxed">
            Under the leadership of store manager <strong className="text-white">Sandeep Bajpyee</strong>, we believe choosing equipment shouldn’t feel intimidating or transactional. Whether you are stepping up to your first mirrorless camera or building an 8K multi-cam cinema rig, we provide dedicated testing time, lens comparisons, and personalized package quotations with full Indian tax compliance.
          </p>

          <div className="space-y-2 pt-2">
            <div className="flex items-center gap-2.5 text-xs text-neutral-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Official Indian warranties honored at all national brand service centers</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-neutral-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Hands-on demo studio room in Bapuji Nagar</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-neutral-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Transparent prices with GST invoices for production houses</span>
            </div>
          </div>
        </div>

        {/* Visual Storefront Card */}
        <div className="lg:col-span-6">
          <div className="relative rounded-3xl bg-[#121212] border border-white/10 p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-[#181818]">
              <img
                src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80"
                alt="One Stop Photography Store Demo Room"
                className="w-full h-full object-cover brightness-90"
              />
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-lg font-bold text-white">
                One Stop Storefront & Demo Room
              </h3>
              <p className="text-xs text-neutral-400">
                Plot No. 224, Venus, MN Lane, Bapuji Nagar, Bhubaneswar, Odisha 751009
              </p>
            </div>

            <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between">
              <div>
                <span className="text-[10px] text-neutral-500 block">Store Manager</span>
                <span className="text-xs font-semibold text-white">{BUSINESS_INFO.manager}</span>
              </div>
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/10 text-xs font-semibold text-[#F2C94C] border border-white/10 transition-all"
              >
                Call: {BUSINESS_INFO.phone}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Authorized Brands Partner Showcase */}
      <section className="space-y-6">
        <div className="text-center space-y-1">
          <span className="text-xs font-mono text-[#F2C94C] uppercase tracking-wider">OFFICIAL NETWORK</span>
          <h3 className="font-display text-2xl font-bold text-white">
            Authorized Brands at One Stop
          </h3>
          <p className="text-xs text-neutral-400">
            We work directly with manufacturer distribution networks across India.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {AUTHORIZED_BRANDS.map((brand, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-[#121212] border border-white/[0.08] text-center space-y-2 hover:border-[#F2C94C]/30 transition-colors"
            >
              <h4 className="font-display text-base font-bold text-white">{brand.name}</h4>
              <p className="text-[11px] text-neutral-400 leading-tight">{brand.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Action CTA Card */}
      <div className="p-8 rounded-3xl bg-[#121212] border border-[#F2C94C]/30 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center md:text-left">
          <h3 className="font-display text-2xl font-bold text-white">
            Visit Our Store or Request a Quotation
          </h3>
          <p className="text-xs text-neutral-400">
            Our doors in Bapuji Nagar are open 7 days a week. Drop by for a hands-on camera demo.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => onNavigate({ page: 'contact' })}
            className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/15 transition-all cursor-pointer"
          >
            Get Store Directions
          </button>
          <button
            onClick={() => onNavigate({ page: 'quote' })}
            className="px-6 py-3 rounded-xl bg-[#F2C94C] hover:bg-[#FDD835] text-[#0A0A0A] font-bold text-xs shadow-lg shadow-[#F2C94C]/20 transition-all cursor-pointer"
          >
            Request Equipment Quote
          </button>
        </div>
      </div>

    </div>
  );
};
