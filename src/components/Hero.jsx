import React, { useState, useEffect } from 'react';
import { Play, Plus, Info, Volume2, VolumeX, Star, Check } from 'lucide-react';

const HERO_SHOWS = [
  {
    id: 1,
    title: "The Cosmic Odyssey",
    tag: "CineVerse Original",
    description: "In the year 2381, a lone exploration cruiser discovers a dormant artificial planetoid that begins to rewrite the laws of gravity. A crew must sacrifice everything to navigate the galaxy's edge.",
    backdrop: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=1600&auto=format&fit=crop",
    year: "2026",
    rating: "9.3",
    seasons: "3 Seasons",
    tags: ["Sci-Fi", "Space Exploration", "Adventure"],
    quality: "4K Ultra HD",
    audio: "Dolby Atmos"
  },
  {
    id: 2,
    title: "Neon Shadows",
    tag: "Trending Series",
    description: "Deep within the mega-slums of Neo-Tokyo, a cybernetically enhanced investigator uncovers a syndicate conspiracy that controls the minds of the elite through digital dreams.",
    backdrop: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1600&auto=format&fit=crop",
    year: "2025",
    rating: "8.9",
    seasons: "1 Season",
    tags: ["Cyberpunk", "Action Thriller", "Mystery"],
    quality: "HDR10+",
    audio: "5.1 Surround"
  },
  {
    id: 3,
    title: "Shadow of the Samurai",
    tag: "Critically Acclaimed",
    description: "An exiled warrior returns to feudal Japan to seek vengeance against the warlord who slaughtered his clan. A masterpiece of combat, honor, and visual storytelling.",
    backdrop: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1600&auto=format&fit=crop",
    year: "2026",
    rating: "9.1",
    seasons: "Movie",
    tags: ["Historical Fiction", "Martial Arts", "Drama"],
    quality: "4K Dolby Vision",
    audio: "Spatial Sound"
  }
];

const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [inMyList, setInMyList] = useState(false);

  const activeShow = HERO_SHOWS[activeIndex];

  // Auto-switch featured show every 12 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % HERO_SHOWS.length);
    }, 12000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section 
      id="home"
      className="relative w-full h-[95vh] md:h-screen flex items-center justify-start overflow-hidden bg-slate-950"
    >
      {/* Background Image with Gradients */}
      <div className="absolute inset-0 z-0">
        <img 
          src={activeShow.backdrop} 
          alt={activeShow.title} 
          className="w-full h-full object-cover object-center scale-105 animate-pulse-glow transition-all duration-1000 ease-in-out"
          style={{ animationDuration: '10s' }}
        />
        
        {/* Cinematic Vignette Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-slate-950/30"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/20 to-transparent"></div>
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-slate-950 to-transparent"></div>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28">
        <div className="max-w-2xl space-y-6 animate-slide-up">
          
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-violet-500/30 text-xs font-semibold uppercase tracking-wider text-violet-300">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-ping"></span>
            {activeShow.tag}
          </div>

          {/* Big Title */}
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-none">
            <span className="bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text">
              {activeShow.title}
            </span>
          </h1>

          {/* Metadata Row */}
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-300">
            <div className="flex items-center gap-1 text-amber-400 font-bold bg-amber-400/10 px-2 py-0.5 rounded-md border border-amber-400/20">
              <Star size={14} fill="currentColor" />
              {activeShow.rating}
            </div>
            <span className="w-1 h-1 rounded-full bg-slate-600"></span>
            <span>{activeShow.year}</span>
            <span className="w-1 h-1 rounded-full bg-slate-600"></span>
            <span>{activeShow.seasons}</span>
            <span className="w-1 h-1 rounded-full bg-slate-600"></span>
            <span className="px-1.5 py-0.5 rounded border border-slate-700 bg-slate-900/40 text-[10px] uppercase font-bold tracking-wide">
              {activeShow.quality}
            </span>
            <span className="px-1.5 py-0.5 rounded border border-slate-700 bg-slate-900/40 text-[10px] uppercase font-bold tracking-wide">
              {activeShow.audio}
            </span>
          </div>

          {/* Description */}
          <p className="text-base sm:text-lg text-slate-300/95 leading-relaxed line-clamp-3 md:line-clamp-none">
            {activeShow.description}
          </p>

          {/* Genres Badges */}
          <div className="flex flex-wrap gap-2 pt-2">
            {activeShow.tags.map((genre) => (
              <span key={genre} className="text-xs font-medium text-slate-400 bg-slate-900/50 px-2.5 py-1 rounded-md border border-slate-800">
                {genre}
              </span>
            ))}
          </div>

          {/* CTA Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button 
              id="hero-play-btn"
              className="flex items-center gap-2 px-8 py-4 rounded-xl font-bold bg-gradient-to-r from-violet-600 via-pink-600 to-pink-500 text-white shadow-[0_4px_20px_rgba(236,72,153,0.4)] hover:shadow-[0_4px_30px_rgba(236,72,153,0.6)] hover:scale-105 transition-all duration-300 focus:outline-none"
            >
              <Play size={20} fill="currentColor" /> Play Now
            </button>
            <button 
              id="hero-mylist-btn"
              onClick={() => setInMyList(!inMyList)}
              className="flex items-center gap-2 px-6 py-4 rounded-xl font-bold glass-card text-white hover:bg-white/10 hover:scale-105 transition-all duration-300 focus:outline-none"
            >
              {inMyList ? <Check size={20} className="text-cyan-400 animate-pulse-glow" /> : <Plus size={20} />} 
              {inMyList ? 'Added to List' : 'My List'}
            </button>
          </div>

        </div>
      </div>

      {/* Floating Bottom Row Controls (Mute button & Thumbnails indicator) */}
      <div className="absolute bottom-8 right-4 sm:right-12 z-20 flex items-center gap-4">
        
        {/* Audio Mute toggle */}
        <button
          id="hero-mute-btn"
          onClick={() => setIsMuted(!isMuted)}
          className="p-3 rounded-full glass-panel border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-900/60 hover:scale-110 transition-all duration-300"
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>

        {/* Small Slider Indicators */}
        <div className="flex items-center gap-2 bg-slate-950/60 backdrop-blur-md px-3 py-2 rounded-2xl border border-slate-900/50">
          {HERO_SHOWS.map((show, index) => (
            <button
              key={show.id}
              onClick={() => setActiveIndex(index)}
              className={`group relative w-12 h-8 rounded-lg overflow-hidden border transition-all duration-500 ${
                index === activeIndex 
                  ? 'border-violet-500 ring-2 ring-violet-500/20 scale-110' 
                  : 'border-slate-800 opacity-60 hover:opacity-100'
              }`}
            >
              <img src={show.backdrop} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-slate-950/40"></div>
            </button>
          ))}
        </div>

      </div>

      {/* Bottom Glow Separation */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none"></div>
    </section>
  );
};

export default Hero;
