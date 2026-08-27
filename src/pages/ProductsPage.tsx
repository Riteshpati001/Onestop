import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  SlidersHorizontal, 
  Grid3X3, 
  Layers, 
  X, 
  Sparkles, 
  Check, 
  ArrowUpDown,
  ShoppingBag,
  HelpCircle
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { ProductCard } from '../components/ProductCard';
import { CategoryId, PageRoute, Product } from '../types';

interface ProductsPageProps {
  initialCategory?: CategoryId;
  initialSearch?: string;
  onNavigate: (route: PageRoute) => void;
  onOpenEnquiry: (productSlug?: string) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  initialCategory,
  initialSearch = '',
  onNavigate,
  onOpenEnquiry
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>(initialCategory || 'all');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'featured' | 'rating' | 'name'>('featured');

  // Brands list from products
  const brands = useMemo(() => {
    const set = new Set(PRODUCTS.map(p => p.brand));
    return ['all', ...Array.from(set)];
  }, []);

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      // Category match
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }
      // Brand match
      if (selectedBrand !== 'all' && product.brand.toLowerCase() !== selectedBrand.toLowerCase()) {
        return false;
      }
      // Level match
      if (selectedLevel !== 'all' && product.experienceLevel !== selectedLevel && product.experienceLevel !== 'All Levels') {
        return false;
      }
      // Stock filter
      if (inStockOnly && product.availability !== 'In Stock at Store') {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(q);
        const matchesBrand = product.brand.toLowerCase().includes(q);
        const matchesTagline = product.tagline.toLowerCase().includes(q);
        const matchesSpecs = product.keySpecs.some(s => s.value.toLowerCase().includes(q) || s.label.toLowerCase().includes(q));
        const matchesBestFor = product.bestFor.some(b => b.toLowerCase().includes(q));
        if (!matchesName && !matchesBrand && !matchesTagline && !matchesSpecs && !matchesBestFor) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      // Default featured
      if (a.isFeatured && !b.isFeatured) return -1;
      if (!a.isFeatured && b.isFeatured) return 1;
      return 0;
    });
  }, [selectedCategory, selectedBrand, selectedLevel, inStockOnly, searchQuery, sortBy]);

  const activeCategoryMeta = CATEGORIES.find(c => c.id === selectedCategory);

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedBrand('all');
    setSelectedLevel('all');
    setInStockOnly(false);
    setSearchQuery('');
    setSortBy('featured');
  };

  const hasActiveFilters = selectedCategory !== 'all' || selectedBrand !== 'all' || selectedLevel !== 'all' || inStockOnly || searchQuery.length > 0;

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      
      {/* Header & Category Overview */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-[#F2C94C] text-xs font-mono tracking-widest uppercase">
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>One Stop Product Catalogue</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#F5F5F0] mt-1">
              {activeCategoryMeta ? activeCategoryMeta.name : 'Professional Photography Gear'}
            </h1>
          </div>

          <button
            onClick={() => onNavigate({ page: 'gear-finder' })}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/10 text-xs font-medium text-[#F2C94C] transition-all self-start sm:self-auto"
          >
            <Sparkles className="w-4 h-4" />
            <span>Need advice? Use Gear Advisor</span>
          </button>
        </div>

        <p className="text-sm text-neutral-400 max-w-3xl">
          {activeCategoryMeta 
            ? activeCategoryMeta.description 
            : 'Explore genuine camera bodies, fast lenses, professional gimbals, broadcast microphones, and studio lighting available at our Bhubaneswar store.'
          }
        </p>
      </div>

      {/* Category Tabs Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-white/[0.08]">
        <button
          id="cat-tab-all"
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-[#F2C94C] text-[#0A0A0A] shadow-lg shadow-[#F2C94C]/20 font-bold'
              : 'bg-white/[0.04] text-neutral-300 hover:text-white hover:bg-white/[0.08] border border-white/[0.06]'
          }`}
        >
          All Categories ({PRODUCTS.length})
        </button>

        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            id={`cat-tab-${cat.id}`}
            onClick={() => setSelectedCategory(cat.id as CategoryId)}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-[#F2C94C] text-[#0A0A0A] shadow-lg shadow-[#F2C94C]/20 font-bold'
                : 'bg-white/[0.04] text-neutral-300 hover:text-white hover:bg-white/[0.08] border border-white/[0.06]'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Filters & Search Toolbar */}
      <div className="p-4 rounded-2xl bg-[#121212] border border-white/[0.08] space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="product-search-input"
              type="text"
              placeholder="Search Sony, Canon, 4K, 50mm, Gimbal..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs placeholder:text-neutral-500 focus:outline-none focus:border-[#F2C94C] transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Brand Filter */}
          <div className="relative">
            <select
              id="brand-filter-select"
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#181818] border border-white/10 text-white text-xs focus:outline-none focus:border-[#F2C94C] transition-all cursor-pointer"
            >
              <option value="all">All Brands ({brands.length - 1} manufacturers)</option>
              {brands.filter(b => b !== 'all').map((brand) => (
                <option key={brand} value={brand}>{brand}</option>
              ))}
            </select>
          </div>

          {/* Experience Level Filter */}
          <div className="relative">
            <select
              id="level-filter-select"
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#181818] border border-white/10 text-white text-xs focus:outline-none focus:border-[#F2C94C] transition-all cursor-pointer"
            >
              <option value="all">All Skill Levels</option>
              <option value="Beginner">Beginner / First Rig</option>
              <option value="Intermediate">Intermediate Creator</option>
              <option value="Professional">Professional Production</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="relative">
            <select
              id="sort-by-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#181818] border border-white/10 text-white text-xs focus:outline-none focus:border-[#F2C94C] transition-all cursor-pointer"
            >
              <option value="featured">Sort by: Featured First</option>
              <option value="rating">Sort by: Customer Rating</option>
              <option value="name">Sort by: Alphabetical (A-Z)</option>
            </select>
          </div>
        </div>

        {/* Quick Toggles and Active Filter Badges */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/[0.06] text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setInStockOnly(!inStockOnly)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                inStockOnly
                  ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300 font-medium'
                  : 'bg-white/[0.03] border-white/10 text-neutral-400 hover:text-white'
              }`}
            >
              <div className={`w-3.5 h-3.5 rounded flex items-center justify-center border ${inStockOnly ? 'bg-emerald-500 border-emerald-400' : 'border-neutral-500'}`}>
                {inStockOnly && <Check className="w-2.5 h-2.5 text-[#0A0A0A]" />}
              </div>
              <span>Ready in Store (In Stock Only)</span>
            </button>

            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-neutral-400 hover:text-[#F2C94C] text-xs transition-colors"
              >
                <X className="w-3.5 h-3.5" />
                <span>Reset All Filters</span>
              </button>
            )}
          </div>

          <div className="text-neutral-400 font-mono text-xs">
            Showing <strong className="text-white">{filteredProducts.length}</strong> of {PRODUCTS.length} equipment models
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={(slug) => onNavigate({ page: 'product-detail', productSlug: slug })}
              onQuickEnquire={(p) => onOpenEnquiry(p.slug)}
            />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center rounded-2xl bg-[#121212] border border-white/10 p-8 space-y-4">
          <div className="w-14 h-14 rounded-full bg-white/[0.05] flex items-center justify-center text-neutral-400 mx-auto">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="font-display text-xl font-bold text-white">
            No matching gear found
          </h3>
          <p className="text-xs text-neutral-400 max-w-sm mx-auto">
            We couldn’t find products matching your current filters. Try changing search keywords or reset all filters.
          </p>
          <div className="pt-2">
            <button
              onClick={resetFilters}
              className="px-5 py-2.5 rounded-xl bg-[#F2C94C] text-[#0A0A0A] font-bold text-xs shadow-lg shadow-[#F2C94C]/20 cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        </div>
      )}

      {/* Bottom Advisory Callout */}
      <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-left">
          <div className="w-10 h-10 rounded-xl bg-[#F2C94C]/10 border border-[#F2C94C]/20 flex items-center justify-center text-[#F2C94C] shrink-0">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">Looking for a specific model not listed in this catalogue?</h4>
            <p className="text-xs text-neutral-400">One Stop can procure specialized cine glass, drone packages, or broadcast switchers on request.</p>
          </div>
        </div>

        <button
          onClick={() => onOpenEnquiry('Special Order Equipment')}
          className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold whitespace-nowrap transition-all"
        >
          Special Order Enquiry
        </button>
      </div>

    </div>
  );
};
