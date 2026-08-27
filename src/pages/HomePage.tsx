import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  MapPin, 
  Phone, 
  Camera, 
  Layers, 
  CheckCircle2, 
  Award, 
  Clock, 
  Star,
  ChevronRight,
  Compass,
  FileText,
  Eye,
  Sliders,
  Zap,
  Check
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { REVIEWS, STORE_STATS } from '../data/reviews';
import { BUSINESS_INFO } from '../data/business';
import { ProductCard } from '../components/ProductCard';
import { ViewfinderHUD } from '../components/ViewfinderHUD';
import { ThreeDCameraHero } from '../components/ThreeDCameraHero';
import { TiltCard3D } from '../components/TiltCard3D';
import { AnimatedText } from '../components/AnimatedText';
import { PageRoute, CategoryId } from '../types';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEnquiry: (productSlug?: string) => void;
}

// Stagger container for side-sliding hero elements
const heroSideContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.05,
    },
  },
};

const slideFromLeftVariant = {
  hidden: { opacity: 0, x: -50, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenEnquiry }) => {
  const featuredProducts = PRODUCTS.filter(p => p.isFeatured).slice(0, 6);

  return (
    <div className="space-y-24 pb-20 overflow-x-hidden">
      
      {/* ========================================================================= */}
      {/* 3D INTERACTIVE HERO SECTION WITH THREE.JS WEBGL LENS & MOTION */}
      {/* ========================================================================= */}
      <section className="relative min-h-[95vh] flex flex-col justify-center pt-24 sm:pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        
        {/* Background Cinematic Camera Ambient Backdrop */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div 
            className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[600px] rounded-full opacity-25 blur-[150px]"
            style={{ background: 'radial-gradient(circle, #F2C94C 0%, #B8860B 35%, transparent 70%)' }}
          />
          <div 
            className="absolute bottom-10 right-10 w-[500px] h-[400px] rounded-full opacity-15 blur-[130px]"
            style={{ background: 'radial-gradient(circle, #38bdf8 0%, transparent 70%)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-transparent to-[#0A0A0A]" />
        </div>

        {/* Viewfinder HUD Overlays with 3D Depth */}
        <ViewfinderHUD className="hidden md:block z-10" />

        {/* Hero Main Content Grid */}
        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Sequential Letter & Side Sliding Headline, Value Props & CTAs */}
          <motion.div
            variants={heroSideContainerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 space-y-6 text-center lg:text-left"
          >
            {/* Location & Authenticity Pill sliding from left */}
            <motion.div variants={slideFromLeftVariant}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.05] border border-white/12 backdrop-blur-xl text-xs text-[#F2C94C] font-medium shadow-lg shadow-black/40">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>One Stop • Bapuji Nagar, Bhubaneswar</span>
                <span className="text-neutral-500">•</span>
                <span className="text-neutral-300 font-normal">Official Brand Warranty</span>
              </div>
            </motion.div>

            {/* Headline with sequential letter-by-letter side animation */}
            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-6xl lg:text-6xl font-extrabold text-[#F5F5F0] tracking-tight leading-[1.08]">
                <AnimatedText
                  text="Precision Optics."
                  direction="left"
                  delay={0.15}
                  staggerDuration={0.03}
                  type="letters"
                  className="block text-[#F5F5F0]"
                />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#FDF3D0] to-[#F2C94C] block mt-1">
                  <AnimatedText
                    text="Boundless Vision."
                    direction="left"
                    delay={0.45}
                    staggerDuration={0.035}
                    type="letters"
                  />
                </span>
              </h1>

              {/* Subtitle with sequential word glide */}
              <div className="text-base sm:text-lg text-neutral-300 font-normal max-w-xl mx-auto lg:mx-0 leading-relaxed">
                <AnimatedText
                  text="Authorized dealership in Bhubaneswar for Sony, Canon, Nikon, Fujifilm, and DJI. Test professional camera bodies, prime glass, and lighting rigs in our private demo room."
                  direction="left"
                  delay={0.7}
                  staggerDuration={0.02}
                  type="words"
                  el="p"
                />
              </div>
            </div>

            {/* CTAs sliding in from left */}
            <motion.div variants={slideFromLeftVariant} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <motion.button
                whileHover={{ scale: 1.03, x: 2 }}
                whileTap={{ scale: 0.97 }}
                id="hero-explore-gear-btn"
                onClick={() => onNavigate({ page: 'products' })}
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#F2C94C] hover:bg-[#FDD835] text-[#0A0A0A] font-bold text-sm tracking-wide transition-all shadow-xl shadow-[#F2C94C]/25 cursor-pointer"
              >
                <span>Explore Inventory</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03, x: 2 }}
                whileTap={{ scale: 0.97 }}
                id="hero-gear-finder-btn"
                onClick={() => onNavigate({ page: 'gear-finder' })}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-[#F5F5F0] font-semibold text-sm border border-white/15 backdrop-blur-md transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#F2C94C]" />
                <span>Gear Advisor</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03, x: 2 }}
                whileTap={{ scale: 0.97 }}
                id="hero-get-quote-btn"
                onClick={() => onNavigate({ page: 'quote' })}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-neutral-300 hover:text-white font-medium text-sm border border-white/10 transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4 text-neutral-400" />
                <span>Get a Quote</span>
              </motion.button>
            </motion.div>

            {/* Quick trust metrics row with staggered side slide */}
            <motion.div variants={slideFromLeftVariant} className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl border-t border-white/[0.08] text-left">
              <motion.div whileHover={{ y: -2 }} className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                <p className="font-display text-sm font-bold text-white">Sony • Canon</p>
                <p className="text-[11px] text-neutral-400">Nikon • Fuji • DJI</p>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                <p className="font-display text-sm font-bold text-[#F2C94C]">{STORE_STATS.ratingScore} ★ Google</p>
                <p className="text-[11px] text-neutral-400">Verified Local Ratings</p>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                <p className="font-display text-sm font-bold text-white">In-Store Demo</p>
                <p className="text-[11px] text-neutral-400">Hands-on testing</p>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                <p className="font-display text-sm font-bold text-white">Bapuji Nagar</p>
                <p className="text-[11px] text-neutral-400">Heart of Bhubaneswar</p>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Column: Real-time 3D WebGL Interactive Camera Lens Rig sliding in from right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 50, rotateY: -15 }}
            animate={{ opacity: 1, scale: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            <div className="relative w-full rounded-3xl bg-gradient-to-b from-[#161616]/90 via-[#101010]/80 to-[#0A0A0A] border border-white/15 p-2 sm:p-4 shadow-2xl shadow-black/80 overflow-hidden backdrop-blur-2xl">
              
              {/* Background ambient lens flare */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-[#F2C94C]/10 blur-[80px] pointer-events-none" />

              {/* 3D Three.js Interactive Component */}
              <ThreeDCameraHero />
            </div>
          </motion.div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3D PRODUCT CATEGORIES WITH PERSPECTIVE TILT CARDS */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7 }}
        id="categories-section"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 text-[#F2C94C] text-xs font-mono font-medium tracking-wider uppercase mb-1">
              <Layers className="w-3.5 h-3.5" />
              <span>3D Equipment Collections</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-white">
              <AnimatedText
                text="Curated for Every Creator"
                direction="left"
                delay={0.1}
                staggerDuration={0.025}
                type="letters"
              />
            </h2>
          </div>

          <div className="text-sm text-neutral-400 max-w-md">
            <AnimatedText
              text="From cinema bodies and high-speed prime lenses to studio lighting, broadcast audio, and gimbal stabilizers."
              direction="right"
              delay={0.2}
              staggerDuration={0.02}
              type="words"
              el="p"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((category) => (
            <TiltCard3D
              key={category.id}
              id={`category-card-${category.id}`}
              onClick={() => onNavigate({ page: 'products', category: category.id as CategoryId })}
              className="bg-[#121212] border border-white/[0.08] hover:border-[#F2C94C]/50 transition-colors shadow-xl"
              maxTilt={8}
              glareIntensity={0.2}
            >
              <div className="group cursor-pointer">
                {/* Category Image with dark overlay */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#181818]">
                  <img
                    src={category.image}
                    alt={category.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-90"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/40 to-transparent" />
                  
                  {/* Count badge */}
                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-medium bg-black/60 backdrop-blur-md text-white border border-white/10">
                      {category.itemCount} items
                    </span>
                  </div>
                </div>

                {/* Text content */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-bold text-[#F5F5F0] group-hover:text-[#F2C94C] transition-colors">
                      {category.name}
                    </h3>
                    <div className="w-8 h-8 rounded-full bg-white/[0.05] group-hover:bg-[#F2C94C] flex items-center justify-center transition-colors">
                      <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-[#0A0A0A] transition-colors" />
                    </div>
                  </div>

                  <p className="text-xs text-[#F2C94C] font-medium">
                    {category.tagline}
                  </p>

                  <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                    {category.description}
                  </p>

                  {/* Specs chips */}
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/[0.06]">
                    {category.featuredSpecs.map((spec, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-white/[0.04] text-neutral-400 border border-white/[0.05]">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </TiltCard3D>
          ))}
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* FEATURED GEAR SHOWCASE WITH 3D INTERACTIVITY */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7 }}
        id="featured-products-section"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 text-[#F2C94C] text-xs font-mono font-medium tracking-wider uppercase mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Flagship In-Store Showcase</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-white">
              <AnimatedText
                text="Featured Equipment"
                direction="left"
                delay={0.1}
                staggerDuration={0.03}
                type="letters"
              />
            </h2>
          </div>

          <button
            id="view-all-products-btn"
            onClick={() => onNavigate({ page: 'products' })}
            className="flex items-center gap-2 text-xs font-bold text-[#F2C94C] hover:text-white transition-colors group cursor-pointer"
          >
            <span>View Full Catalogue ({PRODUCTS.length} models)</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <TiltCard3D
              key={product.id}
              maxTilt={6}
              glareIntensity={0.18}
            >
              <ProductCard
                product={product}
                onSelectProduct={(slug) => onNavigate({ page: 'product-detail', productSlug: slug })}
                onQuickEnquire={(p) => onOpenEnquiry(p.slug)}
              />
            </TiltCard3D>
          ))}
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* SIGNATURE "FIND YOUR GEAR" ADVISOR TEASER WITH 3D MOTION CARD */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="relative rounded-3xl bg-gradient-to-br from-[#1A1A1A] via-[#141414] to-[#0A0A0A] border border-white/12 p-8 sm:p-12 overflow-hidden shadow-2xl">
          {/* Ambient Amber Glow */}
          <div 
            className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-25 blur-[110px] pointer-events-none"
            style={{ background: 'radial-gradient(circle, #F2C94C 0%, transparent 70%)' }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2C94C]/15 border border-[#F2C94C]/30 text-xs font-mono text-[#F2C94C]">
                <Compass className="w-3.5 h-3.5" />
                <span>SIGNATURE GEAR ADVISOR</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#F5F5F0] leading-tight">
                <AnimatedText
                  text="Not sure which camera or lens is right for your shoot?"
                  direction="left"
                  delay={0.1}
                  staggerDuration={0.02}
                  type="letters"
                />
              </h2>

              <div className="text-neutral-300 text-sm leading-relaxed max-w-xl">
                <AnimatedText
                  text="Instead of drowning in technical sensor specs, our interactive 3-step advisor matches your exact purpose (Weddings, YouTube, Travel, Cinema), skill level, and budget to verified camera setups available at One Stop Bhubaneswar."
                  direction="left"
                  delay={0.3}
                  staggerDuration={0.015}
                  type="words"
                  el="p"
                />
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2 max-w-lg">
                <motion.div whileHover={{ y: -3 }} className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-center">
                  <span className="text-lg block mb-1">💍</span>
                  <span className="text-xs text-neutral-300 font-medium">Weddings</span>
                </motion.div>
                <motion.div whileHover={{ y: -3 }} className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-center">
                  <span className="text-lg block mb-1">🎥</span>
                  <span className="text-xs text-neutral-300 font-medium">YouTube</span>
                </motion.div>
                <motion.div whileHover={{ y: -3 }} className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-center">
                  <span className="text-lg block mb-1">🎬</span>
                  <span className="text-xs text-neutral-300 font-medium">Cinema</span>
                </motion.div>
              </div>

              <div className="pt-2">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  id="cta-start-gear-finder"
                  onClick={() => onNavigate({ page: 'gear-finder' })}
                  className="flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#F2C94C] hover:bg-[#FDD835] text-[#0A0A0A] font-bold text-sm transition-all shadow-xl shadow-[#F2C94C]/25 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Launch Gear Finder Advisor</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </motion.button>
              </div>
            </div>

            {/* Visual 3D Tilt Preview Card */}
            <div className="lg:col-span-5 relative">
              <TiltCard3D maxTilt={10} glareIntensity={0.3}>
                <div className="p-6 rounded-2xl bg-[#0A0A0A]/90 border border-white/20 backdrop-blur-xl shadow-2xl space-y-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="text-xs font-mono text-[#F2C94C]">RECOMMENDATION PREVIEW</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      Rule-Based Matching
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <img
                      src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=200&q=80"
                      alt="Sample Match"
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-xl object-cover border border-white/10"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-white">Sony Alpha 7 IV + 24-70mm GM II</h4>
                      <p className="text-xs text-[#F2C94C]">Matched for Wedding & Commercial Stills</p>
                      <p className="text-[11px] text-neutral-400">Includes Godox Strobe + CFexpress</p>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-white/[0.03] text-xs text-neutral-300 space-y-1">
                    <p className="flex items-center gap-1.5 text-[11px]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>33MP resolution for high-detail bridal crops</span>
                    </p>
                    <p className="flex items-center gap-1.5 text-[11px]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>In-store test demo available before purchase</span>
                    </p>
                  </div>

                  <button
                    onClick={() => onNavigate({ page: 'gear-finder' })}
                    className="w-full py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-all text-center cursor-pointer"
                  >
                    Try Advisor for Your Shoot →
                  </button>
                </div>
              </TiltCard3D>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* WHY ONE STOP (BHUBANESWAR LOCAL STORE) */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-mono text-[#F2C94C] tracking-widest uppercase">
            WHY CHOOSE ONE STOP
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Your Local Photography Destination
          </h2>
          <p className="text-neutral-400 text-sm">
            Located in Bapuji Nagar, One Stop is founded on transparent pricing, genuine brand warranty, and personal consultation for filmmakers across Odisha.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <TiltCard3D maxTilt={7} glareIntensity={0.15}>
            <div className="p-6 rounded-2xl bg-[#121212] border border-white/[0.08] space-y-3 h-full">
              <div className="w-12 h-12 rounded-xl bg-[#F2C94C]/10 border border-[#F2C94C]/20 flex items-center justify-center text-[#F2C94C]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-white">100% Genuine & Brand Warranty</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Every camera, lens, and accessory comes with official Indian tax invoices and manufacturer warranties directly backed by Sony, Canon, Nikon, and Fujifilm.
              </p>
            </div>
          </TiltCard3D>

          <TiltCard3D maxTilt={7} glareIntensity={0.15}>
            <div className="p-6 rounded-2xl bg-[#121212] border border-white/[0.08] space-y-3 h-full">
              <div className="w-12 h-12 rounded-xl bg-[#F2C94C]/10 border border-[#F2C94C]/20 flex items-center justify-center text-[#F2C94C]">
                <Camera className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-white">Hands-On In-Store Demos</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Test mirrorless autofocus, compare lens weights, and balance gimbals right inside our Bapuji Nagar showroom before making any purchasing decision.
              </p>
            </div>
          </TiltCard3D>

          <TiltCard3D maxTilt={7} glareIntensity={0.15}>
            <div className="p-6 rounded-2xl bg-[#121212] border border-white/[0.08] space-y-3 h-full">
              <div className="w-12 h-12 rounded-xl bg-[#F2C94C]/10 border border-[#F2C94C]/20 flex items-center justify-center text-[#F2C94C]">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-white">Expert Guidance & Fair Pricing</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Led by manager Sandeep Bajpyee, our team provides honest advice based on your real shooting requirements, not upselling unnecessary equipment.
              </p>
            </div>
          </TiltCard3D>
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* VERIFIED LOCAL REVIEWS HIGHLIGHT */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 text-[#F2C94C] text-xs font-mono font-medium tracking-wider uppercase mb-1">
              <Star className="w-3.5 h-3.5 fill-[#F2C94C]" />
              <span>Verified Creator Testimonials</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-white">
              Trusted by Odisha's Creators
            </h2>
          </div>

          <button
            id="view-all-reviews-btn"
            onClick={() => onNavigate({ page: 'reviews' })}
            className="flex items-center gap-2 text-xs font-bold text-[#F2C94C] hover:text-white transition-colors cursor-pointer"
          >
            <span>Read All Verified Reviews ({STORE_STATS.totalReviews})</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.slice(0, 3).map((review) => (
            <TiltCard3D key={review.id} maxTilt={6} glareIntensity={0.12}>
              <div className="p-6 rounded-2xl bg-[#121212] border border-white/[0.08] flex flex-col justify-between space-y-4 h-full">
                <div className="space-y-3">
                  {/* Rating stars */}
                  <div className="flex items-center gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#F2C94C] text-[#F2C94C]" />
                    ))}
                    <span className="text-xs text-neutral-400 font-mono ml-2">{review.date}</span>
                  </div>

                  <p className="text-xs text-neutral-300 leading-relaxed italic">
                    "{review.comment}"
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-white">{review.author}</h4>
                    <p className="text-[11px] text-[#F2C94C]">{review.role}</p>
                  </div>
                  {review.gearMentioned && (
                    <span className="text-[10px] px-2 py-0.5 rounded bg-white/[0.04] text-neutral-400 border border-white/[0.05] hidden sm:inline-block">
                      {review.gearMentioned}
                    </span>
                  )}
                </div>
              </div>
            </TiltCard3D>
          ))}
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* VISIT THE STORE / LOCATION & MAP */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="rounded-3xl bg-[#121212] border border-white/10 p-8 sm:p-10 shadow-2xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2C94C]/10 text-xs font-mono text-[#F2C94C] border border-[#F2C94C]/20">
              <MapPin className="w-3.5 h-3.5" />
              <span>VISIT ONE STOP BHUBANESWAR</span>
            </div>

            <h2 className="font-display text-3xl font-bold text-white">
              Experience the gear in person at Bapuji Nagar.
            </h2>

            <div className="space-y-3 text-sm text-neutral-300">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-[#F2C94C] shrink-0 mt-0.5" />
                <span>
                  {BUSINESS_INFO.address.line1}, {BUSINESS_INFO.address.line2}, {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state} — {BUSINESS_INFO.address.pincode}
                </span>
              </p>

              <p className="flex items-center gap-2.5">
                <Phone className="w-5 h-5 text-[#F2C94C] shrink-0" />
                <span>
                  Phone: <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="text-white hover:underline font-mono">{BUSINESS_INFO.phone}</a>
                </span>
              </p>

              <p className="flex items-center gap-2.5">
                <Clock className="w-5 h-5 text-[#F2C94C] shrink-0" />
                <span>Mon – Sat: 10:00 AM – 8:30 PM | Sun: 11:00 AM – 6:00 PM</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                id="home-visit-directions-btn"
                href={BUSINESS_INFO.address.googleMapsDirectUrl}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-xl bg-[#F2C94C] hover:bg-[#FDD835] text-[#0A0A0A] font-bold text-xs flex items-center gap-2 shadow-lg shadow-[#F2C94C]/20 transition-all cursor-pointer"
              >
                <MapPin className="w-4 h-4" />
                <span>Get Directions on Google Maps</span>
              </motion.a>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                id="home-contact-page-btn"
                onClick={() => onNavigate({ page: 'contact' })}
                className="px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/10 text-white text-xs font-semibold border border-white/10 transition-all cursor-pointer"
              >
                View Store Details
              </motion.button>
            </div>
          </div>

          {/* Store interactive map container with 3D tilt */}
          <TiltCard3D maxTilt={5} glareIntensity={0.1}>
            <div className="rounded-2xl overflow-hidden border border-white/10 h-72 lg:h-80 bg-[#181818] relative">
              <iframe
                title="One Stop Camera Store Bhubaneswar Location Map"
                src={BUSINESS_INFO.address.googleMapsEmbedUrl}
                className="w-full h-full border-0 grayscale contrast-125 opacity-80 hover:opacity-100 transition-opacity"
                loading="lazy"
              />
              <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-[#0A0A0A]/90 backdrop-blur-md border border-white/10 flex items-center justify-between text-xs">
                <span className="font-medium text-white">One Stop, Bapuji Nagar</span>
                <a
                  href={BUSINESS_INFO.address.googleMapsDirectUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#F2C94C] hover:underline font-bold text-[11px]"
                >
                  Open in Maps ↗
                </a>
              </div>
            </div>
          </TiltCard3D>
        </div>
      </motion.section>

    </div>
  );
};
