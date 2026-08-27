import React, { useState } from 'react';
import { 
  FileText, 
  Sparkles, 
  Send, 
  MessageCircle, 
  CheckCircle2, 
  ShieldCheck, 
  Plus, 
  Trash2, 
  Building2,
  Calendar,
  Wallet
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { BUSINESS_INFO } from '../data/business';
import { PageRoute } from '../types';

interface QuotePageProps {
  initialProductSlug?: string;
  onNavigate: (route: PageRoute) => void;
}

export const QuotePage: React.FC<QuotePageProps> = ({
  initialProductSlug,
  onNavigate
}) => {
  const initialProduct = initialProductSlug 
    ? PRODUCTS.find(p => p.slug === initialProductSlug) 
    : undefined;

  const [selectedItems, setSelectedItems] = useState<string[]>(
    initialProduct ? [initialProduct.name] : [PRODUCTS[0].name]
  );
  const [shootType, setShootType] = useState('Wedding & Event Production');
  const [timeline, setTimeline] = useState('Immediate / This Week');
  const [needGstInvoice, setNeedGstInvoice] = useState(true);
  const [budgetTier, setBudgetTier] = useState('Flexible / Best Store Deal');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleItem = (productName: string) => {
    if (selectedItems.includes(productName)) {
      if (selectedItems.length > 1) {
        setSelectedItems(selectedItems.filter(i => i !== productName));
      }
    } else {
      setSelectedItems([...selectedItems, productName]);
    }
  };

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  // Pre-filled WhatsApp message
  const whatsappQuoteMsg = `Hi One Stop Bhubaneswar, I would like to request an official quotation for the following gear package:
• Shoot Type: ${shootType}
• Selected Gear: ${selectedItems.join(', ')}
• Timeline: ${timeline}
• GST Invoice: ${needGstInvoice ? 'Required' : 'Standard Billing'}
• Name: ${name || 'Creator'} (${phone || 'Contact Number'})

Please share the current in-store quotation and demo availability.`;

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(whatsappQuoteMsg)}`;

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-12 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2C94C]/10 border border-[#F2C94C]/30 text-xs font-mono text-[#F2C94C]">
          <FileText className="w-3.5 h-3.5" />
          <span>OFFICIAL ESTIMATE & BUNDLE PRICING</span>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#F5F5F0]">
          Request a Custom Quotation
        </h1>
        <p className="text-sm text-neutral-400">
          Build your custom production kit from verified inventory at One Stop Bhubaneswar. We provide GST invoices, serial warranty registrations, and package discounts.
        </p>
      </div>

      {submitted ? (
        <div className="p-8 sm:p-12 rounded-3xl bg-[#121212] border border-white/10 text-center space-y-6 shadow-2xl max-w-2xl mx-auto animate-in zoom-in-95">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-2xl font-bold text-white">
              Quotation Request Received!
            </h2>
            <p className="text-sm text-neutral-300 max-w-md mx-auto leading-relaxed">
              Thank you, <span className="text-[#F2C94C] font-semibold">{name || 'Creator'}</span>! One Stop manager Sandeep Bajpyee is reviewing your gear selection ({selectedItems.length} items) and will generate your tailored quotation shortly.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.08] text-xs text-neutral-300 text-left space-y-2">
            <span className="font-mono text-[11px] text-[#F2C94C] block uppercase font-medium">Selected Kit Items:</span>
            <ul className="list-disc list-inside space-y-1 text-neutral-300">
              {selectedItems.map((it, i) => (
                <li key={i}>{it}</li>
              ))}
            </ul>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              id="quote-whatsapp-redirect-btn"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/30 transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Forward Kit to WhatsApp for Faster Response</span>
            </a>

            <button
              onClick={() => onNavigate({ page: 'products' })}
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-all cursor-pointer"
            >
              Explore More Gear
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleQuoteSubmit} className="space-y-8">
          
          {/* Step 1: Select Equipment from Inventory */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#121212] border border-white/10 space-y-5 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                  1. Select Items for Your Quotation
                </h3>
                <p className="text-xs text-neutral-400">
                  Tap to add or remove equipment from your custom package.
                </p>
              </div>
              <span className="text-xs font-mono text-[#F2C94C] bg-[#F2C94C]/10 px-3 py-1 rounded-full border border-[#F2C94C]/20 self-start sm:self-auto">
                {selectedItems.length} items selected
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {PRODUCTS.map((prod) => {
                const isSelected = selectedItems.includes(prod.name);
                return (
                  <button
                    key={prod.id}
                    type="button"
                    onClick={() => toggleItem(prod.name)}
                    className={`p-3.5 rounded-xl border text-left transition-all flex items-center justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? 'bg-[#181818] border-[#F2C94C] shadow-md shadow-[#F2C94C]/10 text-white'
                        : 'bg-white/[0.02] border-white/[0.06] text-neutral-400 hover:border-white/20 hover:text-neutral-200'
                    }`}
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <img
                        src={prod.heroImage}
                        alt={prod.name}
                        className="w-10 h-10 rounded-lg object-cover bg-[#181818] shrink-0"
                      />
                      <div className="overflow-hidden">
                        <p className="text-xs font-bold truncate">{prod.name}</p>
                        <p className="text-[10px] text-neutral-500 uppercase font-mono">{prod.category} • {prod.brand}</p>
                      </div>
                    </div>

                    <div className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-[#F2C94C] border-[#F2C94C] text-[#0A0A0A] font-bold' : 'border-neutral-700'
                    }`}>
                      {isSelected ? '✓' : '+'}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Shoot & Project Details */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#121212] border border-white/10 space-y-5 shadow-xl">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white border-b border-white/10 pb-4">
              2. Shoot & Timeline Requirements
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-neutral-300">Production Type</label>
                <select
                  value={shootType}
                  onChange={(e) => setShootType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#181818] border border-white/10 text-white text-xs focus:outline-none focus:border-[#F2C94C]"
                >
                  <option value="Wedding & Event Production">Wedding & Event Production</option>
                  <option value="YouTube & Creator Studio">YouTube & Creator Studio</option>
                  <option value="Commercial Ad & Cinema Shoot">Commercial Ad & Cinema Shoot</option>
                  <option value="Studio Portraiture & Fashion">Studio Portraiture & Fashion</option>
                  <option value="Wildlife & Travel Documentary">Wildlife & Travel Documentary</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-neutral-300">Estimated Timeline</label>
                <select
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#181818] border border-white/10 text-white text-xs focus:outline-none focus:border-[#F2C94C]"
                >
                  <option value="Immediate / This Week">Immediate / Ready to Purchase</option>
                  <option value="Within 2-3 Weeks">Within 2–3 Weeks</option>
                  <option value="Upcoming Wedding Season">Upcoming Wedding Season</option>
                  <option value="Budget Planning / Consultation">Budget Planning & Consultation</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-neutral-300">Tax Invoice & Billing</label>
                <select
                  value={needGstInvoice ? 'yes' : 'no'}
                  onChange={(e) => setNeedGstInvoice(e.target.value === 'yes')}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#181818] border border-white/10 text-white text-xs focus:outline-none focus:border-[#F2C94C]"
                >
                  <option value="yes">GST Tax Invoice for Input Tax Credit (ITC)</option>
                  <option value="no">Individual Retail Invoice</option>
                </select>
              </div>
            </div>
          </div>

          {/* Step 3: Contact & Notes */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#121212] border border-white/10 space-y-5 shadow-xl">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white border-b border-white/10 pb-4">
              3. Contact & Delivery Preferences
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-neutral-300">Full Name *</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Alok Das"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-[#F2C94C]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-neutral-300">Phone / WhatsApp *</label>
                <input
                  required
                  type="tel"
                  placeholder="e.g. 98610 XXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-[#F2C94C] font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-neutral-300">Email Address</label>
                <input
                  type="email"
                  placeholder="alok@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-[#F2C94C]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-neutral-300">Additional Notes / Custom Lens Needs</label>
              <textarea
                rows={3}
                placeholder="Mention specific mounts (E-mount / RF / Z-mount), extra battery quantities, memory card capacity, or in-store demo preference..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-[#F2C94C] resize-none"
              />
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 py-4 rounded-xl bg-[#F2C94C] hover:bg-[#FDD835] text-[#0A0A0A] font-bold text-sm shadow-xl shadow-[#F2C94C]/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <span>Generating Official Quotation...</span>
                ) : (
                  <>
                    <FileText className="w-4 h-4" />
                    <span>Submit Request for Official One Stop Quotation</span>
                  </>
                )}
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/30 transition-all text-center cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Instant WhatsApp Quote</span>
              </a>
            </div>
          </div>

        </form>
      )}

    </div>
  );
};
