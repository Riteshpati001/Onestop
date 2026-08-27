import React from 'react';
import { Sparkles, CheckCircle, ArrowRight, MessageSquare, Eye } from 'lucide-react';
import { Product } from '../types';
import { BUSINESS_INFO } from '../data/business';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (slug: string) => void;
  onQuickEnquire: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
  onQuickEnquire
}) => {
  const isAvailable = product.availability === 'In Stock at Store';

  // WhatsApp quick query
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hi One Stop Bhubaneswar, I am interested in ${product.name}. Could you please share the current price and store availability?`
  )}`;

  return (
    <div
      id={`product-card-${product.id}`}
      className="group relative rounded-2xl bg-[#121212]/90 border border-white/[0.08] hover:border-[#F2C94C]/50 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-[#F2C94C]/10 backdrop-blur-md"
    >
      {/* Top Media & Badges */}
      <div>
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#181818] flex items-center justify-center">
          <img
            src={product.heroImage}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />

          {/* Dark gradient overlay for readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-black/30 pointer-events-none" />

          {/* Badges on top */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
            {product.badge && (
              <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#F2C94C] text-[#0A0A0A] shadow-md shadow-black/40">
                {product.badge}
              </span>
            )}
            <span className="px-2 py-1 rounded-full text-[10px] font-medium bg-black/60 backdrop-blur-md text-neutral-300 border border-white/10">
              {product.brand}
            </span>
          </div>

          {/* Stock status badge */}
          <div className="absolute top-3 right-3 z-10">
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-medium flex items-center gap-1 backdrop-blur-md border ${
                isAvailable
                  ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/30'
                  : 'bg-amber-950/60 text-amber-300 border-amber-500/30'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${isAvailable ? 'bg-emerald-400' : 'bg-amber-400'}`} />
              {product.availability}
            </span>
          </div>
        </div>

        {/* Info Body */}
        <div className="p-5 space-y-3">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#F2C94C]">
              {product.category}
            </span>
            <h3 
              onClick={() => onSelectProduct(product.slug)}
              className="font-display text-lg font-bold text-[#F5F5F0] group-hover:text-[#F2C94C] transition-colors cursor-pointer line-clamp-1 mt-0.5"
            >
              {product.name}
            </h3>
            <p className="text-xs text-neutral-400 line-clamp-1 mt-0.5">
              {product.tagline}
            </p>
          </div>

          {/* Key specs pills */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {product.keySpecs.slice(0, 2).map((spec, i) => (
              <span
                key={i}
                className="text-[11px] px-2 py-1 rounded-md bg-white/[0.04] border border-white/[0.07] text-neutral-300 font-mono"
              >
                {spec.label}: <strong className="text-neutral-200 font-normal">{spec.value}</strong>
              </span>
            ))}
          </div>

          {/* Pricing Row */}
          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between">
            <div>
              <span className="text-[10px] text-neutral-500 block uppercase tracking-wider">
                Store Pricing
              </span>
              <span className="text-sm font-semibold text-white">
                {product.priceDisplay}
              </span>
            </div>

            <div className="text-right">
              <span className="text-[10px] text-neutral-500 block">Warranty</span>
              <span className="text-xs font-medium text-neutral-300">
                Official Indian Bill
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="p-5 pt-0 grid grid-cols-2 gap-2">
        <button
          id={`view-details-${product.id}`}
          onClick={() => onSelectProduct(product.slug)}
          className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-white text-xs font-semibold border border-white/10 transition-all cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5 text-neutral-400" />
          <span>View Specs</span>
        </button>

        <button
          id={`enquire-product-${product.id}`}
          onClick={() => onQuickEnquire(product)}
          className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#F2C94C] hover:bg-[#FDD835] text-[#0A0A0A] text-xs font-bold transition-all shadow-md shadow-[#F2C94C]/15 active:scale-95 cursor-pointer"
        >
          <MessageSquare className="w-3.5 h-3.5 fill-[#0A0A0A]" />
          <span>Enquire</span>
        </button>
      </div>
    </div>
  );
};
