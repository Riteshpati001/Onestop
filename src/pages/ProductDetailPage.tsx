import React, { useState } from 'react';
import { 
  ArrowLeft, 
  MessageSquare, 
  MessageCircle, 
  ShieldCheck, 
  CheckCircle2, 
  Package, 
  Sparkles, 
  Share2, 
  MapPin, 
  Phone, 
  Info,
  Layers,
  Award,
  ChevronRight
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { BUSINESS_INFO } from '../data/business';
import { ProductCard } from '../components/ProductCard';
import { PageRoute, Product } from '../types';

interface ProductDetailPageProps {
  productSlug: string;
  onNavigate: (route: PageRoute) => void;
  onOpenEnquiry: (productSlug?: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  productSlug,
  onNavigate,
  onOpenEnquiry
}) => {
  const product = PRODUCTS.find(p => p.slug === productSlug) || PRODUCTS[0];
  const [selectedImage, setSelectedImage] = useState<string>(product.heroImage);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  // Related products from the same or complementary category
  const relatedProducts = PRODUCTS.filter(
    p => p.id !== product.id && (p.category === product.category || product.bestFor.some(b => p.bestFor.includes(b)))
  ).slice(0, 3);

  // WhatsApp deep link with pre-filled message
  const prefilledWhatsAppUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hi One Stop Bhubaneswar, I'm interested in ${product.name}. Could you please share the current in-store availability and price?`
  )}`;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${product.name} | One Stop Bhubaneswar`,
        text: `Check out ${product.name} at One Stop Camera Store in Bapuji Nagar, Bhubaneswar.`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const isAvailable = product.availability === 'In Stock at Store';

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 animate-in fade-in duration-300">
      
      {/* Breadcrumb & Navigation Back */}
      <div className="flex items-center justify-between gap-4">
        <button
          id="back-to-products-btn"
          onClick={() => onNavigate({ page: 'products', category: product.category })}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-xs text-neutral-300 hover:text-white border border-white/10 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to {product.category.toUpperCase()}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-xs text-neutral-300 hover:text-white border border-white/10 transition-all"
          >
            <Share2 className="w-3.5 h-3.5 text-[#F2C94C]" />
            <span>{copiedLink ? 'Link Copied!' : 'Share'}</span>
          </button>
        </div>
      </div>

      {/* Main Product Showcase Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-6 space-y-4">
          {/* Main Display Image */}
          <div className="relative aspect-[4/3] w-full rounded-2xl bg-[#121212] border border-white/10 overflow-hidden shadow-2xl flex items-center justify-center">
            <img
              src={selectedImage}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-all duration-500"
            />

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              {product.badge && (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#F2C94C] text-[#0A0A0A] shadow-md">
                  {product.badge}
                </span>
              )}
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-black/70 backdrop-blur-md text-white border border-white/10">
                {product.brand}
              </span>
            </div>

            <div className="absolute top-4 right-4">
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 backdrop-blur-md border ${
                  isAvailable
                    ? 'bg-emerald-950/70 text-emerald-300 border-emerald-500/30'
                    : 'bg-amber-950/70 text-amber-300 border-amber-500/30'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${isAvailable ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
                {product.availability}
              </span>
            </div>
          </div>

          {/* Thumbnails */}
          {product.galleryImages && product.galleryImages.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {product.galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                    selectedImage === img ? 'border-[#F2C94C] scale-105' : 'border-white/10 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* In-Store Guarantee Highlight */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center gap-3 text-xs text-neutral-300">
            <ShieldCheck className="w-5 h-5 text-[#F2C94C] shrink-0" />
            <div>
              <p className="font-semibold text-white">Genuine Indian Tax Invoice & Brand Warranty</p>
              <p className="text-[11px] text-neutral-400">Zero grey market risk. 100% official brand service center support across India.</p>
            </div>
          </div>
        </div>

        {/* Right Column: Key Details & Enquiries */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#F2C94C]">
              <span>{product.category}</span>
              <span>•</span>
              <span>{product.experienceLevel} Tier</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#F5F5F0] mt-1">
              {product.name}
            </h1>
            <p className="text-sm text-neutral-300 mt-1 font-medium">
              {product.tagline}
            </p>
          </div>

          {/* Pricing & Stock Card */}
          <div className="p-5 rounded-2xl bg-[#121212] border border-white/10 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] font-mono text-neutral-400 block uppercase tracking-wider">
                  Store Status & Pricing
                </span>
                <span className="text-2xl font-extrabold text-white">
                  {product.priceDisplay}
                </span>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-neutral-400 block">Location</span>
                <span className="text-xs font-medium text-[#F2C94C] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  Bapuji Nagar
                </span>
              </div>
            </div>

            <p className="text-xs text-neutral-400 leading-relaxed border-t border-white/[0.06] pt-3">
              Official camera prices fluctuate with manufacturer bundle deals, cashback schemes, and memory card offers. Connect with One Stop for the guaranteed best daily rate in Odisha.
            </p>

            {/* Dual CTAs: WhatsApp & Custom Quote */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {/* WhatsApp instant CTA */}
              <a
                id="product-whatsapp-enquire-btn"
                href={prefilledWhatsAppUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-900/30 transition-all text-center"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Chat on WhatsApp</span>
              </a>

              {/* Direct Enquiry Form Trigger */}
              <button
                id="product-enquire-now-btn"
                onClick={() => onOpenEnquiry(product.slug)}
                className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#F2C94C] hover:bg-[#FDD835] text-[#0A0A0A] font-bold text-xs shadow-lg shadow-[#F2C94C]/20 active:scale-95 transition-all cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 fill-[#0A0A0A]" />
                <span>Enquire / Request Quote</span>
              </button>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="font-display text-sm font-semibold text-white uppercase tracking-wider">
              Overview & Capabilities
            </h3>
            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Recommended Roles / Best For */}
          <div className="space-y-2">
            <span className="text-xs text-neutral-400 font-medium">Recommended Shooting Profiles:</span>
            <div className="flex flex-wrap gap-2">
              {product.bestFor.map((item, i) => (
                <span
                  key={i}
                  className="text-xs px-3 py-1 rounded-full bg-white/[0.04] text-neutral-200 border border-white/10"
                >
                  ✓ {item}
                </span>
              ))}
            </div>
          </div>

          {/* Highlights checklist */}
          {product.highlights && product.highlights.length > 0 && (
            <div className="space-y-2.5 pt-2">
              <h4 className="font-display text-xs font-semibold text-[#F2C94C] uppercase tracking-wider">
                Key Creator Advantages
              </h4>
              <div className="grid grid-cols-1 gap-2">
                {product.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-neutral-300">
                    <CheckCircle2 className="w-4 h-4 text-[#F2C94C] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Detailed Specifications Grid */}
      <section className="p-8 rounded-3xl bg-[#121212] border border-white/10 space-y-6">
        <div className="flex items-center gap-2 text-white">
          <Info className="w-5 h-5 text-[#F2C94C]" />
          <h2 className="font-display text-xl sm:text-2xl font-bold">
            Technical Specifications
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {product.keySpecs.map((spec, i) => (
            <div
              key={i}
              className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-1"
            >
              <span className="text-[11px] font-mono text-neutral-400 block uppercase">
                {spec.label}
              </span>
              <span className="text-sm font-semibold text-white block">
                {spec.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* In The Box Contents */}
      {product.boxContents && product.boxContents.length > 0 && (
        <section className="p-6 sm:p-8 rounded-3xl bg-[#121212] border border-white/10 space-y-4">
          <div className="flex items-center gap-2 text-white">
            <Package className="w-5 h-5 text-[#F2C94C]" />
            <h3 className="font-display text-lg font-bold">
              What’s In The Box (Official Package)
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {product.boxContents.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-2.5 p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] text-xs text-neutral-300"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[#F2C94C]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related Gear Suggestions */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6 pt-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
              Complementary & Related Gear
            </h3>
            <button
              onClick={() => onNavigate({ page: 'products' })}
              className="text-xs text-[#F2C94C] hover:underline font-semibold cursor-pointer"
            >
              View Full Storefront →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onSelectProduct={(slug) => onNavigate({ page: 'product-detail', productSlug: slug })}
                onQuickEnquire={(prod) => onOpenEnquiry(prod.slug)}
              />
            ))}
          </div>
        </section>
      )}

    </div>
  );
};
