import React from 'react';
import { Flame, Compass, Heart, Smile, Zap, Skull, Globe, Award } from 'lucide-react';

const CATEGORIES = [
  {
    id: 'action',
    name: 'Action & Adventure',
    count: '240+ Movies',
    icon: Flame,
    color: 'from-orange-500 via-rose-500 to-pink-500',
    shadow: 'rgba(244, 63, 94, 0.4)'
  },
  {
    id: 'sci-fi',
    name: 'Sci-Fi & Fantasy',
    count: '180+ Movies',
    icon: Globe,
    color: 'from-violet-500 via-indigo-500 to-cyan-500',
    shadow: 'rgba(99, 102, 241, 0.4)'
  },
  {
    id: 'romance',
    name: 'Romance & Drama',
    count: '150+ Movies',
    icon: Heart,
    color: 'from-pink-500 via-rose-400 to-red-500',
    shadow: 'rgba(244, 114, 182, 0.4)'
  },
  {
    id: 'comedy',
    name: 'Comedy & Family',
    count: '190+ Movies',
    icon: Smile,
    color: 'from-yellow-400 via-amber-500 to-orange-500',
    shadow: 'rgba(245, 158, 11, 0.4)'
  },
  {
    id: 'anime',
    name: 'Anime & Gaming',
    count: '110+ Movies',
    icon: Zap,
    color: 'from-purple-500 via-pink-500 to-rose-400',
    shadow: 'rgba(217, 70, 239, 0.4)'
  },
  {
    id: 'horror',
    name: 'Horror & Thriller',
    count: '130+ Movies',
    icon: Skull,
    color: 'from-red-600 via-slate-800 to-slate-950',
    shadow: 'rgba(220, 38, 38, 0.3)'
  },
  {
    id: 'documentaries',
    name: 'Documentaries',
    count: '95+ Movies',
    icon: Compass,
    color: 'from-teal-400 via-emerald-500 to-cyan-500',
    shadow: 'rgba(16, 185, 129, 0.4)'
  },
  {
    id: 'award-winners',
    name: 'Award Winners',
    count: '80+ Movies',
    icon: Award,
    color: 'from-amber-400 via-yellow-500 to-amber-600',
    shadow: 'rgba(234, 179, 8, 0.4)'
  }
];

const Categories = ({ activeCategory, onCategoryChange }) => {
  return (
    <section 
      id="categories"
      className="py-16 relative overflow-hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 rounded-full bg-violet-600/10 blur-[100px] pointer-events-none"></div>

      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-violet-400">Explore Genres</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
            Browse by <span className="bg-gradient-to-r from-violet-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">Categories</span>
          </h2>
        </div>
        <p className="text-slate-400 text-sm sm:text-base max-w-md">
          Discover curated collection streams classified into immersive categories tailored for your entertainment.
        </p>
      </div>

      {/* Grid of Categories */}
      <div 
        id="categories-grid"
        className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
      >
        {CATEGORIES.map((cat) => {
          const IconComponent = cat.icon;
          const isActive = activeCategory === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => onCategoryChange && onCategoryChange(cat.id === activeCategory ? '' : cat.id)}
              className={`group text-left relative p-6 rounded-2xl border transition-all duration-500 overflow-hidden ${
                isActive 
                  ? 'border-violet-500 scale-105 shadow-[0_8px_30px_rgba(139,92,246,0.3)] bg-slate-900/90' 
                  : 'border-slate-900 bg-slate-950/40 hover:scale-[1.03]'
              }`}
              style={{
                boxShadow: isActive ? `0 10px 30px ${cat.shadow}` : ''
              }}
            >
              {/* Card Gradient Background Hover Glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-[0.06] transition-opacity duration-500`}></div>
              
              {/* Floating Orb Glow */}
              <div className={`absolute -right-6 -bottom-6 w-20 h-20 rounded-full bg-gradient-to-br ${cat.color} blur-2xl opacity-20 group-hover:opacity-40 group-hover:scale-125 transition-all duration-500`}></div>

              {/* Icon Container */}
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${cat.color} shadow-lg p-2.5 mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <IconComponent className="text-white w-full h-full stroke-[2px]" />
              </div>

              {/* Category info */}
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-violet-300 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  {cat.count}
                </p>
              </div>

              {/* Decorative small pointer */}
              <div className="absolute right-4 bottom-4 w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-violet-400 group-hover:scale-125 transition-all duration-300"></div>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default Categories;
