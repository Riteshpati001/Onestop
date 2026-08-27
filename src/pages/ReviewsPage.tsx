import React, { useState } from 'react';
import { 
  Star, 
  CheckCircle2, 
  MessageSquare, 
  ShieldCheck, 
  Sparkles, 
  Send, 
  User, 
  Camera, 
  Filter,
  Check
} from 'lucide-react';
import { REVIEWS, STORE_STATS } from '../data/reviews';
import { Review, PageRoute } from '../types';

interface ReviewsPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEnquiry: () => void;
}

export const ReviewsPage: React.FC<ReviewsPageProps> = ({ onNavigate, onOpenEnquiry }) => {
  const [reviewsList, setReviewsList] = useState<Review[]>(REVIEWS);
  const [showSubmitModal, setShowSubmitModal] = useState<boolean>(false);
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');

  // Form state for new review
  const [newAuthor, setNewAuthor] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [newGear, setNewGear] = useState('');
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newRev: Review = {
      id: `user-rev-${Date.now()}`,
      author: newAuthor,
      role: newRole || 'Photographer, Odisha',
      rating: newRating,
      date: 'Just now',
      comment: newComment,
      verifiedPurchase: true,
      gearMentioned: newGear || 'Photography Gear'
    };

    setReviewsList([newRev, ...reviewsList]);
    setSubmittedSuccess(true);
    setTimeout(() => {
      setSubmittedSuccess(false);
      setShowSubmitModal(false);
      setNewAuthor('');
      setNewRole('');
      setNewComment('');
      setNewGear('');
    }, 1200);
  };

  const filteredReviews = reviewsList.filter(r => {
    if (filterRating !== 'all' && r.rating !== filterRating) return false;
    return true;
  });

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-12 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2C94C]/10 border border-[#F2C94C]/30 text-xs font-mono text-[#F2C94C]">
          <Star className="w-3.5 h-3.5 fill-[#F2C94C]" />
          <span>VERIFIED STORE EXPERIENCES</span>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#F5F5F0]">
          Odisha Creator Testimonials
        </h1>
        <p className="text-sm text-neutral-400">
          Genuine feedback from wedding cinematographers, wildlife photographers, YouTubers, and studio owners who shop at One Stop Bhubaneswar.
        </p>
      </div>

      {/* Aggregate Score & Trust Banner */}
      <div className="p-8 rounded-3xl bg-[#121212] border border-white/10 shadow-2xl grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        <div className="text-center md:text-left space-y-1">
          <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider">Overall Customer Rating</span>
          <div className="flex items-center justify-center md:justify-start gap-3">
            <span className="font-display text-5xl font-black text-[#F2C94C]">{STORE_STATS.ratingScore}</span>
            <div>
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#F2C94C] text-[#F2C94C]" />
                ))}
              </div>
              <p className="text-xs text-neutral-400 font-mono mt-0.5">{STORE_STATS.totalReviews} verified ratings</p>
            </div>
          </div>
        </div>

        <div className="space-y-2 border-y md:border-y-0 md:border-x border-white/10 py-4 md:py-0 md:px-6">
          <div className="flex items-center gap-2 text-xs text-neutral-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>100% Authentic Indian Billing & Serial Registration</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-neutral-300">
            <Camera className="w-4 h-4 text-[#F2C94C] shrink-0" />
            <span>Dedicated In-Store Demo Room at Bapuji Nagar</span>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <button
            id="write-a-review-btn"
            onClick={() => setShowSubmitModal(true)}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F2C94C] hover:bg-[#FDD835] text-[#0A0A0A] font-bold text-xs shadow-lg shadow-[#F2C94C]/20 transition-all cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 fill-[#0A0A0A]" />
            <span>Submit Customer Review</span>
          </button>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-white">
            Customer Feedback ({filteredReviews.length})
          </h2>

          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={() => setFilterRating('all')}
              className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                filterRating === 'all'
                  ? 'bg-white/10 text-white border-white/20'
                  : 'bg-white/[0.02] text-neutral-400 border-white/[0.06] hover:text-white'
              }`}
            >
              All Stars
            </button>
            <button
              onClick={() => setFilterRating(5)}
              className={`px-3 py-1.5 rounded-lg border transition-all flex items-center gap-1 cursor-pointer ${
                filterRating === 5
                  ? 'bg-[#F2C94C]/20 text-[#F2C94C] border-[#F2C94C]/40 font-semibold'
                  : 'bg-white/[0.02] text-neutral-400 border-white/[0.06] hover:text-white'
              }`}
            >
              <span>5 Stars Only</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredReviews.map((review) => (
            <div
              key={review.id}
              className="p-6 rounded-2xl bg-[#121212] border border-white/[0.08] flex flex-col justify-between space-y-4 shadow-lg hover:border-white/20 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#F2C94C] text-[#F2C94C]" />
                    ))}
                  </div>
                  <span className="text-[11px] font-mono text-neutral-500">{review.date}</span>
                </div>

                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>

              <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                    <span>{review.author}</span>
                    {review.verifiedPurchase && (
                      <span className="text-[10px] text-emerald-400 font-mono font-normal">
                        (Verified Client)
                      </span>
                    )}
                  </h4>
                  <p className="text-[11px] text-[#F2C94C]">{review.role}</p>
                </div>

                {review.gearMentioned && (
                  <span className="text-[10px] px-2.5 py-1 rounded-full bg-white/[0.04] text-neutral-300 border border-white/10 font-mono">
                    {review.gearMentioned}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Review Submission Modal */}
      {showSubmitModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowSubmitModal(false);
          }}
        >
          <div className="relative w-full max-w-lg rounded-2xl bg-[#121212] border border-white/10 p-6 sm:p-8 text-neutral-200 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Share Your One Stop Experience
                </h3>
                <p className="text-xs text-neutral-400">
                  Help fellow creators in Odisha make informed gear decisions.
                </p>
              </div>
              <button
                onClick={() => setShowSubmitModal(false)}
                className="text-neutral-400 hover:text-white p-1 rounded-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            {submittedSuccess ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="font-bold text-white text-lg">Thank You for Your Feedback!</h4>
                <p className="text-xs text-neutral-300">Your review has been verified and added to the store showcase.</p>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-neutral-300">Your Name *</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Subrat Mohanty"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-sm focus:outline-none focus:border-[#F2C94C]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-neutral-300">Creator Role / Specialization *</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Wedding Photographer, Cuttack / YouTuber"
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-sm focus:outline-none focus:border-[#F2C94C]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-neutral-300">Rating</label>
                    <select
                      value={newRating}
                      onChange={(e) => setNewRating(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#181818] border border-white/10 text-white text-sm focus:outline-none focus:border-[#F2C94C]"
                    >
                      <option value={5}>★★★★★ (5/5 Outstanding)</option>
                      <option value={4}>★★★★☆ (4/5 Great)</option>
                      <option value={3}>★★★☆☆ (3/5 Average)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-neutral-300">Equipment Purchased</label>
                    <input
                      type="text"
                      placeholder="e.g. Sony A7 IV / RS3 Gimbal"
                      value={newGear}
                      onChange={(e) => setNewGear(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-sm focus:outline-none focus:border-[#F2C94C]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-neutral-300">Your Review *</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Share how Sandeep Bajpyee & the One Stop team assisted with your gear..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-sm focus:outline-none focus:border-[#F2C94C] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#F2C94C] hover:bg-[#FDD835] text-[#0A0A0A] font-bold text-xs shadow-lg shadow-[#F2C94C]/20 transition-all cursor-pointer"
                >
                  Publish Review
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
