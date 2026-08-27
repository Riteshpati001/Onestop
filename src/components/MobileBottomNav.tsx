import React from 'react';
import { Home, Grid, Sparkles, FileText, MapPin, MessageSquare } from 'lucide-react';
import { PageRoute } from '../types';

interface MobileBottomNavProps {
  currentRoute?: PageRoute;
  currentPage?: string;
  onNavigate: (route: PageRoute) => void;
  onOpenEnquiry: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentRoute,
  currentPage,
  onNavigate,
  onOpenEnquiry,
}) => {
  const items = [
    { id: 'home', label: 'Home', icon: Home, route: { page: 'home' } as PageRoute },
    { id: 'products', label: 'Products', icon: Grid, route: { page: 'products' } as PageRoute },
    { id: 'gear-finder', label: 'Advisor', icon: Sparkles, route: { page: 'gear-finder' } as PageRoute, isSpecial: true },
    { id: 'quote', label: 'Quote', icon: FileText, route: { page: 'quote' } as PageRoute },
    { id: 'contact', label: 'Store', icon: MapPin, route: { page: 'contact' } as PageRoute }
  ];

  const activePage = currentRoute?.page || currentPage || 'home';

  return (
    <>
      {/* Floating Enquire Quick-Action Button on Mobile */}
      <div className="lg:hidden fixed bottom-20 right-4 z-40">
        <button
          id="mobile-floating-enquire-btn"
          onClick={() => onOpenEnquiry()}
          className="flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-[#F2C94C] to-[#D4A318] text-[#0A0A0A] font-bold text-xs shadow-2xl shadow-[#F2C94C]/30 border border-[#FDE080] active:scale-95 transition-all"
        >
          <MessageSquare className="w-4 h-4 fill-[#0A0A0A]" />
          <span>Quick Enquire</span>
        </button>
      </div>

      {/* Persistent Bottom Bar for Mobile */}
      <div 
        id="mobile-bottom-nav-bar"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-2xl border-t border-white/10 px-2 py-1.5 shadow-[0_-10px_30px_rgba(0,0,0,0.8)]"
      >
        <div className="grid grid-cols-5 gap-1 items-center max-w-md mx-auto">
          {items.map((item) => {
            const isActive = activePage === item.route.page;
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                id={`mobile-tab-${item.id}`}
                onClick={() => onNavigate(item.route)}
                className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition-all ${
                  isActive
                    ? 'text-[#F2C94C]'
                    : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                <div className="relative">
                  <Icon className={`w-5 h-5 transition-transform ${isActive ? 'scale-110' : ''}`} />
                  {item.isSpecial && (
                    <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#F2C94C] animate-ping" />
                  )}
                </div>
                <span className={`text-[10px] tracking-tight mt-1 ${isActive ? 'font-bold text-[#F2C94C]' : 'font-normal'}`}>
                  {item.label}
                </span>
                {isActive && (
                  <div className="w-3 h-0.5 rounded-full bg-[#F2C94C] mt-0.5" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};
