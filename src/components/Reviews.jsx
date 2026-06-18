import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const REVIEWS = [
  {
    id: 1,
    name: 'Marcus Vance',
    role: 'Premium VIP Subscriber',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop',
    rating: 5,
    title: 'Outstanding Cinematic Experience!',
    comment: 'CineVerse has completely redefined how I consume movies at home. The Dolby Atmos integration is phenomenal, and the interface is incredibly snappy. Hands down the best OTT platform on the market!'
  },
  {
    id: 2,
    name: 'Elena Rostova',
    role: 'Lead Critic, CineCritics',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&auto=format&fit=crop',
    rating: 5,
    title: 'Breathtaking Originals Library',
    comment: "The original content library of CineVerse is outstanding! 'The Cosmic Odyssey' looks breathtaking in HDR10+. I love the clean design, fluid navigation, and how responsive it feels across my tablet and TV."
  },
  {
    id: 3,
    name: 'Liam Thorne',
    role: 'Tech & Media Journalist',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=256&auto=format&fit=crop',
    rating: 4,
    title: 'Flawless Streaming Quality',
    comment: 'Extremely impressed with the video encoding and streaming speeds. Even on moderate connections, I get zero buffering and crystal clear UHD playback. The UI aesthetic is very modern and premium.'
  }
];

const Reviews = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  const activeReview = REVIEWS[activeIndex];

  return (
    <section 
      id="reviews"
      className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Background radial glow */}
      <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-96 h-96 rounded-full bg-pink-600/5 blur-[120px] pointer-events-none"></div>

      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-pink-400">Reviews & Feedback</span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
          What Our <span className="bg-gradient-to-r from-violet-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">Viewers Say</span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-2">
          Read real testimonials from our critics, subscribers, and tech enthusiasts worldwide.
        </p>
      </div>

      {/* Testimonials Slider */}
      <div 
        id="reviews-container"
        className="max-w-4xl mx-auto relative px-4 sm:px-12"
      >
        
        {/* Quote icon background ornament */}
        <div className="absolute -top-10 left-6 sm:left-14 opacity-5 text-slate-400 pointer-events-none">
          <Quote size={120} />
        </div>

        {/* Display Active Review */}
        <div className="glass-card rounded-3xl p-6 sm:p-10 relative z-10 border border-slate-900 shadow-2xl flex flex-col md:flex-row items-center gap-6 sm:gap-8">
          
          {/* Avatar Container with Glow */}
          <div className="relative flex-shrink-0">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-violet-500/30 shadow-lg">
              <img
                src={activeReview.avatar}
                alt={activeReview.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-violet-600 to-pink-600 w-8 h-8 rounded-xl flex items-center justify-center border border-slate-900 shadow-md">
              <Quote size={12} className="text-white" />
            </div>
          </div>

          {/* Comment Details */}
          <div className="flex-grow space-y-3 text-center md:text-left">
            
            {/* Stars */}
            <div className="flex items-center justify-center md:justify-start gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  fill={i < activeReview.rating ? '#eab308' : 'none'}
                  className={i < activeReview.rating ? 'text-amber-400 animate-pulse-glow' : 'text-slate-700'}
                  style={{ animationDuration: '4s' }}
                />
              ))}
            </div>

            {/* Title */}
            <h3 className="text-lg sm:text-xl font-bold text-white leading-tight">
              "{activeReview.title}"
            </h3>

            {/* Description */}
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed italic">
              {activeReview.comment}
            </p>

            {/* User Meta info */}
            <div className="pt-2 border-t border-slate-900/60">
              <h4 className="font-bold text-white text-base">
                {activeReview.name}
              </h4>
              <span className="text-xs text-violet-400 font-medium">
                {activeReview.role}
              </span>
            </div>

          </div>

        </div>

        {/* Carousel buttons */}
        <div className="flex justify-center md:justify-end gap-3 mt-6">
          <button
            id="review-prev-btn"
            onClick={handlePrev}
            className="p-3 rounded-xl glass-card border border-slate-900 text-slate-300 hover:text-white hover:border-violet-500/50 hover:scale-105 transition-all duration-300"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            id="review-next-btn"
            onClick={handleNext}
            className="p-3 rounded-xl glass-card border border-slate-900 text-slate-300 hover:text-white hover:border-violet-500/50 hover:scale-105 transition-all duration-300"
          >
            <ChevronRight size={20} />
          </button>
        </div>

      </div>
    </section>
  );
};

export default Reviews;
