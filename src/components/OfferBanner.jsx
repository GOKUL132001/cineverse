import React, { useState, useEffect } from 'react';
import { Gift, Zap, Shield, Sparkles, AlertCircle } from 'lucide-react';

const OfferBanner = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 2,
    minutes: 48,
    seconds: 15
  });

  // Countdown timer logic
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          clearInterval(timer);
          return prev;
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Format helper
  const padZero = (num) => String(num).padStart(2, '0');

  return (
    <section 
      id="offer-banner"
      className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative"
    >
      {/* Container with glowing border & premium background */}
      <div className="relative rounded-3xl overflow-hidden border border-violet-500/30 bg-slate-950/80 shadow-[0_15px_50px_rgba(139,92,246,0.25)] p-6 sm:p-12">
        
        {/* Colorful background mesh glows */}
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-violet-600/20 blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-pink-600/15 blur-[90px] pointer-events-none"></div>

        {/* Content Layout */}
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          
          {/* Text Description */}
          <div className="max-w-xl space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/20 text-xs font-bold text-pink-400 uppercase tracking-wider">
              <Gift size={12} /> Limited Time Special
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              Unlock CineVerse VIP <br />
              <span className="bg-gradient-to-r from-violet-400 via-pink-400 to-amber-400 bg-clip-text text-transparent">
                Get 50% Off Annual Plan
              </span>
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Experience movie night like never before with 4K UHD, HDR10+, Dolby Atmos Spatial Sound, and 4 simultaneous streams. No commitments, cancel anytime.
            </p>

            {/* Feature Perks row */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-xs font-medium text-slate-300">
              <span className="flex items-center gap-1.5"><Shield size={14} className="text-cyan-400" /> Ad-Free Streaming</span>
              <span className="flex items-center gap-1.5"><Zap size={14} className="text-violet-400" /> Unlimited Devices</span>
              <span className="flex items-center gap-1.5"><Sparkles size={14} className="text-pink-400" /> Original Premieres</span>
            </div>
          </div>

          {/* Offer Action & Timer Block */}
          <div className="flex flex-col items-center p-6 sm:p-8 rounded-2xl glass-card border border-slate-900 shadow-xl w-full max-w-sm">
            
            {/* Timer countdown visual */}
            <div className="text-center w-full mb-6">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest block mb-2">Offer expires in</span>
              <div className="flex justify-center items-center gap-3 font-mono text-xl sm:text-2xl font-bold text-white">
                <div className="bg-slate-950/80 px-3 py-2 rounded-xl border border-slate-900 min-w-14">{padZero(timeLeft.hours)}<span className="text-[10px] text-slate-500 block font-sans">HRS</span></div>
                <span className="text-pink-500 animate-pulse">:</span>
                <div className="bg-slate-950/80 px-3 py-2 rounded-xl border border-slate-900 min-w-14">{padZero(timeLeft.minutes)}<span className="text-[10px] text-slate-500 block font-sans">MINS</span></div>
                <span className="text-pink-500 animate-pulse">:</span>
                <div className="bg-slate-950/80 px-3 py-2 rounded-xl border border-slate-900 min-w-14">{padZero(timeLeft.seconds)}<span className="text-[10px] text-slate-500 block font-sans">SECS</span></div>
              </div>
            </div>

            {/* Pricing details */}
            <div className="text-center mb-6">
              <span className="text-xs text-slate-400 line-through block">$119.88 / Year</span>
              <div className="flex items-baseline justify-center gap-2 mt-1">
                <span className="text-4xl font-extrabold text-white">$59.90</span>
                <span className="text-slate-400 text-sm">/ first year</span>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider block mt-2 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                You save $59.98
              </span>
            </div>

            {/* Button Actions */}
            <div className="space-y-3 w-full">
              <button 
                id="offer-claim-btn"
                className="w-full py-3.5 px-6 rounded-xl font-bold bg-gradient-to-r from-violet-600 via-pink-600 to-pink-500 text-white shadow-[0_4px_20px_rgba(236,72,153,0.3)] hover:shadow-[0_4px_30px_rgba(236,72,153,0.5)] hover:scale-[1.02] transition-all duration-300 focus:outline-none"
              >
                Claim Offer Now
              </button>
              <button 
                id="offer-explore-btn"
                className="w-full py-3 px-6 rounded-xl font-semibold glass-panel text-slate-200 hover:bg-slate-900/40 hover:text-white transition-all duration-300"
              >
                Explore Plans
              </button>
            </div>

            <div className="flex items-center gap-1.5 justify-center text-[10px] text-slate-500 mt-4">
              <AlertCircle size={10} /> Renews automatically. Terms apply.
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default OfferBanner;
