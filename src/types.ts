export type CategoryId = 'cameras' | 'lenses' | 'video' | 'audio' | 'lighting' | 'accessories';

export interface Category {
  id: CategoryId;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  image: string;
  itemCount: number;
  featuredSpecs: string[];
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: CategoryId;
  tagline: string;
  description: string;
  priceDisplay: string; // e.g. "Price on Request" or "₹1,84,990 (MRP approx)"
  isPriceOnRequest: boolean;
  availability: 'In Stock at Store' | 'Available in 24-48h' | 'Special Order / On Request';
  rating: number;
  reviewCount: number;
  heroImage: string;
  galleryImages: string[];
  keySpecs: ProductSpecification[];
  highlights: string[];
  boxContents: string[];
  bestFor: string[]; // e.g. ["Wedding", "Cinematography", "Commercial"]
  experienceLevel: 'Beginner' | 'Intermediate' | 'Professional' | 'All Levels';
  isFeatured?: boolean;
  badge?: string; // e.g. "Flagship", "Best Seller", "Creator Favorite"
}

export interface Review {
  id: string;
  author: string;
  role: string; // e.g. "Wedding Cinematographer, Bhubaneswar", "YouTuber & Wildlife Creator"
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase?: boolean;
  gearMentioned?: string;
  avatarUrl?: string;
}

export interface BusinessInfo {
  name: string;
  tagline: string;
  category: string;
  manager: string;
  phone: string;
  phoneRaw: string;
  email: string;
  whatsappNumber: string;
  address: {
    line1: string;
    line2: string;
    city: string;
    state: string;
    pincode: string;
    googleMapsEmbedUrl: string;
    googleMapsDirectUrl: string;
  };
  openingHours: {
    days: string;
    hours: string;
    statusNote: string;
  }[];
}

export interface GearFinderAnswers {
  purpose: string;
  experience: string;
  budgetTier: string;
  primaryNeed: string;
}

export interface GearPackageRecommendation {
  id: string;
  title: string;
  targetRole: string;
  description: string;
  camera: Product;
  lens?: Product;
  accessory?: Product;
  audioLighting?: Product;
  estimatedBudgetNote: string;
  whyThisSetup: string[];
}

export type PageRoute = 
  | { page: 'home' }
  | { page: 'products'; category?: CategoryId; search?: string }
  | { page: 'product-detail'; productSlug: string }
  | { page: 'gear-finder' }
  | { page: 'about' }
  | { page: 'reviews' }
  | { page: 'contact' }
  | { page: 'quote'; initialProductSlug?: string };

export interface EnquirySubmission {
  name: string;
  phone: string;
  email: string;
  productOfInterest?: string;
  budgetRange?: string;
  message: string;
  enquiryType: 'pricing' | 'availability' | 'hands-on-demo' | 'bulk-quote' | 'gear-advice';
}
