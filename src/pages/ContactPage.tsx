import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle, 
  Send, 
  CheckCircle2, 
  ArrowUpRight, 
  Navigation,
  User,
  HelpCircle,
  Sparkles
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { PageRoute } from '../types';

interface ContactPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'Store Visit / Product Demo',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  const whatsappDirectUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hi One Stop Bhubaneswar, I'm planning to visit your Bapuji Nagar store. Could you please let me know if you are open today and if Sandeep Bajpyee is available for a gear consultation?`
  )}`;

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-14 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2C94C]/10 border border-[#F2C94C]/30 text-xs font-mono text-[#F2C94C]">
          <MapPin className="w-3.5 h-3.5" />
          <span>STORE LOCATION & CONTACT</span>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#F5F5F0]">
          Visit One Stop in Bhubaneswar
        </h1>
        <p className="text-sm text-neutral-400">
          Located centrally in Bapuji Nagar. Visit our showroom for hands-on gear testing, camera calibrations, and official quotations.
        </p>
      </div>

      {/* Main Grid: Store Details + Interactive Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Store Details & Quick Actions */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Address Card */}
          <div className="p-6 rounded-2xl bg-[#121212] border border-white/10 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-mono text-[#F2C94C]">STORE LOCATION</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                Open Today
              </span>
            </div>

            <div className="space-y-3 text-sm text-neutral-200">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#F2C94C] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">One Stop Camera Store</p>
                  <p className="text-xs text-neutral-400">{BUSINESS_INFO.address.line1}</p>
                  <p className="text-xs text-neutral-400">{BUSINESS_INFO.address.line2}</p>
                  <p className="text-xs text-neutral-300 font-medium">
                    {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state} — {BUSINESS_INFO.address.pincode}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <Phone className="w-4 h-4 text-[#F2C94C] shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="text-xs hover:text-white font-mono">
                  {BUSINESS_INFO.phone}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#F2C94C] shrink-0" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="text-xs hover:text-white truncate">
                  {BUSINESS_INFO.email}
                </a>
              </div>

              <div className="flex items-start gap-3 pt-2 border-t border-white/[0.06]">
                <Clock className="w-4 h-4 text-[#F2C94C] shrink-0 mt-0.5" />
                <div className="text-xs space-y-0.5">
                  <p className="text-white font-medium">Mon – Sat: 10:00 AM – 08:30 PM</p>
                  <p className="text-neutral-400">Sun: 11:00 AM – 06:00 PM</p>
                  <p className="text-[11px] text-[#F2C94C]">Store Manager: {BUSINESS_INFO.manager}</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                id="contact-directions-btn"
                href={BUSINESS_INFO.address.googleMapsDirectUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#F2C94C] hover:bg-[#FDD835] text-[#0A0A0A] font-bold text-xs shadow-lg shadow-[#F2C94C]/20 transition-all text-center cursor-pointer"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions (Google Maps)</span>
              </a>
            </div>
          </div>

          {/* WhatsApp Direct Banner */}
          <div className="p-5 rounded-2xl bg-emerald-950/30 border border-emerald-500/25 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5 fill-emerald-400/20 text-emerald-400" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-emerald-300">Chat with Sandeep Bajpyee</h4>
                <p className="text-xs text-emerald-400/80">Get real-time stock checks before visiting</p>
              </div>
            </div>
            <a
              id="contact-whatsapp-chat-btn"
              href={whatsappDirectUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all text-center cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white" />
              <span>Start WhatsApp Conversation</span>
            </a>
          </div>

        </div>

        {/* Right Column: Google Maps & Message Form */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Interactive Map Embed */}
          <div className="rounded-2xl bg-[#121212] border border-white/10 overflow-hidden shadow-xl">
            <div className="p-3.5 bg-white/[0.03] border-b border-white/10 flex items-center justify-between text-xs">
              <span className="font-semibold text-white flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#F2C94C]" />
                Interactive Store Map
              </span>
              <a
                href={BUSINESS_INFO.address.googleMapsDirectUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[#F2C94C] hover:underline flex items-center gap-1 font-mono text-[11px]"
              >
                <span>Full Map</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="h-64 sm:h-72 w-full bg-[#181818] relative">
              <iframe
                title="One Stop Camera Store Bhubaneswar"
                src={BUSINESS_INFO.address.googleMapsEmbedUrl}
                className="w-full h-full border-0 grayscale contrast-125 opacity-85 hover:opacity-100 transition-opacity"
                loading="lazy"
              />
            </div>
          </div>

          {/* Quick Contact / Message Form */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#121212] border border-white/10 shadow-xl space-y-4">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                Send a Note to One Stop
              </h3>
              <p className="text-xs text-neutral-400">
                Ask about product demo reservations, brand warranties, or bulk production inquiries.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-center space-y-2 animate-in zoom-in-95">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                <h4 className="font-bold text-white text-sm">Message Sent Successfully!</h4>
                <p className="text-xs text-neutral-300">
                  Thanks for reaching out! One Stop manager Sandeep Bajpyee will contact you promptly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs text-neutral-300">Your Name *</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Manas Jena"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-[#F2C94C]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-neutral-300">Phone Number *</label>
                    <input
                      required
                      type="tel"
                      placeholder="e.g. 98610 XXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-[#F2C94C] font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-neutral-300">Subject / Purpose</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#181818] border border-white/10 text-white text-xs focus:outline-none focus:border-[#F2C94C]"
                  >
                    <option value="Store Visit / Product Demo">Store Visit / Product Hands-On Demo</option>
                    <option value="Price & Availability Query">Current Price & Stock Availability</option>
                    <option value="Wedding Season Gear Package">Wedding Season Gear Package</option>
                    <option value="GST Quotation for Production House">GST Quotation for Production House</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-neutral-300">Message</label>
                  <textarea
                    rows={3}
                    placeholder="Tell us what gear you're interested in testing or buying..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-[#F2C94C] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl bg-[#F2C94C] hover:bg-[#FDD835] text-[#0A0A0A] font-bold text-xs shadow-lg shadow-[#F2C94C]/20 transition-all cursor-pointer"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message to One Stop'}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
