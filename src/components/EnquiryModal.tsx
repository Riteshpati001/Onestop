import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, MessageCircle, Sparkles, Phone, Mail, User, Wallet, HelpCircle } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { BUSINESS_INFO } from '../data/business';
import { EnquirySubmission } from '../types';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProductSlug?: string;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  initialProductSlug
}) => {
  const [formData, setFormData] = useState<EnquirySubmission>({
    name: '',
    phone: '',
    email: '',
    productOfInterest: '',
    budgetRange: 'Flexible / Standard Store Quote',
    message: '',
    enquiryType: 'pricing'
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialProductSlug) {
      const found = PRODUCTS.find(p => p.slug === initialProductSlug || p.name === initialProductSlug);
      if (found) {
        setFormData(prev => ({
          ...prev,
          productOfInterest: found.name,
          message: `Hi One Stop team, I would like to check the in-store availability, current deal price, and demo slot for ${found.name}.`
        }));
      } else {
        setFormData(prev => ({ ...prev, productOfInterest: initialProductSlug }));
      }
    } else {
      setFormData(prev => ({
        ...prev,
        productOfInterest: '',
        message: 'Hi One Stop, I would like to enquire about equipment availability and store pricing.'
      }));
    }
    setSubmitted(false);
  }, [initialProductSlug, isOpen]);

  if (!isOpen) return null;

  const targetProductName = formData.productOfInterest || 'Photography Equipment';

  // Build prefilled WhatsApp message
  const generateWhatsAppUrl = () => {
    const rawText = `Hi One Stop Bhubaneswar, I'm interested in *${targetProductName}*. Could you please share availability and current store price? My name is ${formData.name || 'a creator'}.`;
    return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(rawText)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate clean local submission with confirmation
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <div 
      id="enquiry-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div 
        id="enquiry-modal-card"
        className="relative w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#121212] border border-white/10 shadow-2xl p-6 sm:p-8 text-[#F5F5F0]"
      >
        {/* Close Button */}
        <button
          id="close-enquiry-modal-btn"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-white/[0.05] hover:bg-white/10 text-neutral-400 hover:text-white transition-all"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-6 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-2xl font-bold text-[#F5F5F0]">
                Enquiry Received!
              </h3>
              <p className="text-neutral-300 text-sm max-w-md mx-auto leading-relaxed">
                Thanks, <span className="text-[#F2C94C] font-semibold">{formData.name || 'Creator'}</span>! Your enquiry regarding <span className="text-white font-medium">{targetProductName}</span> has been received. Sandeep Bajpyee and the One Stop team will get back to you shortly.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs text-neutral-400 max-w-md mx-auto space-y-2">
              <p className="font-medium text-neutral-300">Need an immediate price quote or real-time stock check?</p>
              <a
                id="modal-success-whatsapp-btn"
                href={generateWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-lg shadow-emerald-900/30"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Continue on WhatsApp with Pre-Filled Query</span>
              </a>
            </div>

            <div className="pt-2">
              <button
                id="modal-success-done-btn"
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-all"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 text-[#F2C94C] text-xs font-mono font-medium tracking-wider uppercase mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>One Stop Direct Enquiry</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[#F5F5F0]">
                Product & Quotation Request
              </h3>
              <p className="text-xs text-neutral-400 mt-1">
                Get official Odisha dealership pricing, bundle availability, and hands-on demo slots.
              </p>
            </div>

            {/* Direct WhatsApp Instant Trigger Option */}
            <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/20 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-emerald-300">Fastest Response via WhatsApp</p>
                  <p className="text-[11px] text-emerald-400/80">Direct chat with store manager Sandeep Bajpyee</p>
                </div>
              </div>
              <a
                id="modal-instant-whatsapp-link"
                href={generateWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold whitespace-nowrap text-center transition-all"
              >
                Chat on WhatsApp
              </a>
            </div>

            {/* Traditional Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-neutral-300 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-[#F2C94C]" />
                    <span>Your Name *</span>
                  </label>
                  <input
                    id="enquiry-input-name"
                    required
                    type="text"
                    placeholder="e.g. Rahul Mishra"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-sm focus:outline-none focus:border-[#F2C94C] transition-all placeholder:text-neutral-600"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-neutral-300 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#F2C94C]" />
                    <span>Phone / WhatsApp *</span>
                  </label>
                  <input
                    id="enquiry-input-phone"
                    required
                    type="tel"
                    placeholder="e.g. 98610 XXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-sm focus:outline-none focus:border-[#F2C94C] transition-all placeholder:text-neutral-600 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-neutral-300 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#F2C94C]" />
                    <span>Email Address</span>
                  </label>
                  <input
                    id="enquiry-input-email"
                    type="email"
                    placeholder="rahul@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-sm focus:outline-none focus:border-[#F2C94C] transition-all placeholder:text-neutral-600"
                  />
                </div>

                {/* Budget Range */}
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-neutral-300 flex items-center gap-1.5">
                    <Wallet className="w-3.5 h-3.5 text-[#F2C94C]" />
                    <span>Expected Budget</span>
                  </label>
                  <select
                    id="enquiry-select-budget"
                    value={formData.budgetRange}
                    onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#181818] border border-white/10 text-white text-sm focus:outline-none focus:border-[#F2C94C] transition-all"
                  >
                    <option value="Flexible / Standard Store Quote">Flexible / Best Official Deal</option>
                    <option value="Under ₹80,000">Under ₹80,000 (Starter)</option>
                    <option value="₹80,000 – ₹1,80,000">₹80,000 – ₹1,80,000 (Mid-Tier)</option>
                    <option value="₹1,80,000 – ₹3,50,000">₹1,80,000 – ₹3,50,000 (Pro Hybrid)</option>
                    <option value="₹3,50,000+">₹3,50,000+ (Cinema Rig)</option>
                  </select>
                </div>
              </div>

              {/* Product of interest */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-neutral-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#F2C94C]" />
                  <span>Equipment / Product Name</span>
                </label>
                <input
                  id="enquiry-input-product"
                  type="text"
                  placeholder="e.g. Sony Alpha 7 IV / DJI RS3 Pro / Custom Setup"
                  value={formData.productOfInterest}
                  onChange={(e) => setFormData({ ...formData, productOfInterest: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-sm focus:outline-none focus:border-[#F2C94C] transition-all placeholder:text-neutral-600"
                />
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-neutral-300 flex items-center gap-1.5">
                  <HelpCircle className="w-3.5 h-3.5 text-[#F2C94C]" />
                  <span>Message & Shoot Details</span>
                </label>
                <textarea
                  id="enquiry-textarea-message"
                  rows={3}
                  placeholder="Specify if you need test demo, GST invoice, or bundle lenses..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-sm focus:outline-none focus:border-[#F2C94C] transition-all placeholder:text-neutral-600 resize-none"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  id="submit-enquiry-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#F2C94C] hover:bg-[#FDD835] text-[#0A0A0A] font-bold text-sm transition-all shadow-lg shadow-[#F2C94C]/20 active:scale-[0.98] disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-[#0A0A0A] border-t-transparent rounded-full animate-spin" />
                      <span>Sending Enquiry...</span>
                    </span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Enquiry to One Stop</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-[11px] text-center text-neutral-500">
                🔒 We respect creator privacy. No spam. Official store quotation only.
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
