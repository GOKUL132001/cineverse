import React, { useState } from 'react';
import { Play, Star, Plus, Check, Flame, Calendar, Award, Compass, Film, Tv } from 'lucide-react';
import { PRODUCTS } from '../data/mediaData';
import { useMyList } from '../context/MyListContext';

const NewPopular = () => {
  const { toggleMyList, isInList, addToWatchedHistory } = useMyList();
  const [activeSection, setActiveSection] = useState('trending'); // trending, new, upcoming

  // Sort and filter data
  const trendingList = [...PRODUCTS].sort((a, b) => b.popularity - a.popularity).slice(0, 8);
  const newReleases = PRODUCTS.filter(p => p.tab === 'new' || p.releaseDate?.includes('2026-06'));
  
  // Custom mock data for upcoming movies that aren't out yet
  const upcomingList = [
    {
      id: 'neo-tokyo-2099',
      title: 'Neo-Tokyo 2099',
      type: 'series',
      releaseDate: 'July 15, 2026',
      genre: 'Sci-Fi / Anime',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop',
      description: 'In the neon-drenched streets of a rebuilt Tokyo, a rogue cyborg investigator tracks a virus that hacks human memories.'
    },
    {
      id: 'lost-in-abyss',
      title: 'Lost in the Abyss',
      type: 'movie',
      releaseDate: 'August 03, 2026',
      genre: 'Horror / Thriller',
      image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop',
      description: 'A marine biology team descends into the Mariana Trench and discovers an ancient biosphere inhabited by colossal predators.'
    },
    {
      id: 'melody-of-dust',
      title: 'Melody of the Dust',
      type: 'movie',
      releaseDate: 'September 12, 2026',
      genre: 'Drama / Music',
      image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=600&auto=format&fit=crop',
      description: 'A violinist who lost her hearing travels to a remote desert community to teach children and reconstructs her connection to music.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20 pt-28">
      {/* Decorative Glow Elements */}
      <div className="absolute right-0 top-1/4 w-96 h-96 rounded-full bg-violet-600/10 blur-[150px] pointer-events-none"></div>
      <div className="absolute left-0 bottom-1/4 w-96 h-96 rounded-full bg-cyan-600/10 blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="flex flex-col gap-4 mb-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-pink-500">Live Updates</span>
          <h1 className="text-3xl sm:text-5xl font-black text-white">
            New & <span className="bg-gradient-to-r from-violet-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">Popular</span>
          </h1>
          <p className="text-slate-400 text-sm sm:text-base max-w-lg">
            Stay ahead of the curve. Find the highest-ranking hits, newly arrived blockbusters, and anticipated future releases.
          </p>
        </div>

        {/* Section Navigation Tabs */}
        <div className="flex border-b border-slate-900 mb-12 gap-6">
          {[
            { id: 'trending', name: 'Trending Now', icon: Flame },
            { id: 'new', name: 'New Releases', icon: Compass },
            { id: 'upcoming', name: 'Worth The Wait', icon: Calendar }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id)}
                className={`flex items-center gap-2 pb-4 font-bold text-sm tracking-wide transition-all relative ${
                  activeSection === tab.id
                    ? 'text-white'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                <Icon size={16} />
                {tab.name}
                {activeSection === tab.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-violet-500 via-pink-500 to-cyan-400 rounded-full"></span>
                )}
              </button>
            );
          })}
        </div>

        {/* Trending Section */}
        {activeSection === 'trending' && (
          <div className="space-y-12">
            {/* Top 5 Row with Rank Numbers */}
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-8 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-violet-500 rounded-full"></span> Top 5 Hits Today
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                {trendingList.slice(0, 5).map((show, index) => {
                  const isAdded = isInList(show.id);
                  return (
                    <div key={show.id} className="relative flex items-end pl-8 group h-64 sm:h-56 lg:h-48 xl:h-56 select-none">
                      {/* Big Rank Number */}
                      <span className="absolute left-[-15px] bottom-[-25px] text-[120px] font-black leading-none bg-gradient-to-b from-slate-800 to-slate-950 bg-clip-text text-transparent group-hover:from-violet-600 group-hover:to-pink-600 transition-colors duration-500 select-none pointer-events-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] z-0">
                        {index + 1}
                      </span>
                      
                      {/* Movie Card */}
                      <div className="w-full h-full rounded-2xl overflow-hidden glass-card relative z-10 border border-slate-900 shadow-xl group-hover:scale-105 group-hover:border-violet-500/40 transition-all duration-300">
                        <img 
                          src={show.image} 
                          alt={show.title} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        
                        {/* Gradient Cover & Info */}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent flex flex-col justify-end p-4">
                          <h3 className="font-extrabold text-sm text-white truncate mb-1">
                            {show.title}
                          </h3>
                          <div className="flex justify-between items-center text-[10px]">
                            <span className="text-amber-400 font-semibold flex items-center gap-0.5">
                              <Star size={10} fill="currentColor" /> {show.rating}
                            </span>
                            <span className="text-slate-400 uppercase tracking-widest font-bold">
                              {show.type}
                            </span>
                          </div>
                          
                          {/* Mini Hover Button Trigger */}
                          <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <button 
                              onClick={() => toggleMyList(show.id)}
                              className="w-7 h-7 rounded-full bg-slate-950/80 border border-slate-700 flex items-center justify-center text-white hover:border-violet-500 transition-colors"
                            >
                              {isAdded ? <Check size={14} className="text-cyan-400" /> : <Plus size={14} />}
                            </button>
                            <button 
                              onClick={() => {
                                addToWatchedHistory(show.id);
                                alert(`Streaming "${show.title}"...`);
                              }}
                              className="w-7 h-7 rounded-full bg-white text-slate-950 flex items-center justify-center text-slate-950 hover:bg-violet-500 hover:text-white transition-all"
                            >
                              <Play size={12} fill="currentColor" className="ml-0.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Remaining Trending Grid */}
            <div className="pt-8">
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-6 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-pink-500 rounded-full"></span> Highly Recommended
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {trendingList.slice(5).map((show) => {
                  const isAdded = isInList(show.id);
                  return (
                    <div key={show.id} className="group relative rounded-2xl overflow-hidden glass-card flex flex-col sm:flex-row border border-slate-900 hover:border-slate-800 transition-all duration-300">
                      <div className="relative aspect-[16/10] sm:aspect-square sm:w-36 flex-shrink-0 overflow-hidden">
                        <img src={show.image} alt={show.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded text-[8px] uppercase font-bold bg-slate-950/85 text-white">
                          {show.type}
                        </span>
                      </div>
                      <div className="p-4 flex flex-col justify-between flex-grow">
                        <div className="space-y-1">
                          <h3 className="font-bold text-white text-sm sm:text-base line-clamp-1 group-hover:text-pink-400 transition-colors">
                            {show.title}
                          </h3>
                          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                            {show.description}
                          </p>
                        </div>
                        <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-900">
                          <span className="text-[10px] text-violet-400 font-bold uppercase tracking-widest">
                            {show.popularity}% match
                          </span>
                          <div className="flex gap-2">
                            <button 
                              onClick={() => toggleMyList(show.id)}
                              className="text-slate-400 hover:text-white"
                            >
                              {isAdded ? <Check size={16} className="text-cyan-400" /> : <Plus size={16} />}
                            </button>
                            <button 
                              onClick={() => {
                                addToWatchedHistory(show.id);
                                alert(`Streaming "${show.title}"...`);
                              }}
                              className="text-slate-400 hover:text-white flex items-center gap-1 text-xs"
                            >
                              <Play size={12} fill="currentColor" /> Watch
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* New Releases Section */}
        {activeSection === 'new' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {newReleases.map((p) => {
              const isAdded = isInList(p.id);
              return (
                <div 
                  key={p.id} 
                  className="group relative rounded-2xl overflow-hidden glass-card flex flex-col h-full hover:scale-105 transition-all duration-300"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <span className="absolute top-3 left-3 px-2 py-0.5 rounded text-[8px] uppercase font-black bg-pink-600 text-white tracking-widest">
                      New
                    </span>
                    
                    <div className="absolute inset-0 bg-slate-950/85 opacity-0 group-hover:opacity-100 flex flex-col justify-between p-4 transition-opacity duration-300">
                      <div className="flex justify-between items-start">
                        <span className="bg-slate-900 border border-slate-800 text-violet-400 px-2 py-0.5 rounded text-[10px] font-bold">
                          {p.quality}
                        </span>
                        <button 
                          onClick={() => toggleMyList(p.id)}
                          className="w-7 h-7 rounded-full bg-slate-900/80 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
                        >
                          {isAdded ? <Check size={14} className="text-cyan-400" /> : <Plus size={14} />}
                        </button>
                      </div>
                      <div className="flex justify-center">
                        <button 
                          onClick={() => {
                            addToWatchedHistory(p.id);
                            alert(`Streaming "${p.title}"...`);
                          }}
                          className="w-10 h-10 rounded-full bg-white text-slate-950 flex items-center justify-center shadow-lg hover:scale-110 transition-all"
                        >
                          <Play size={18} fill="currentColor" className="ml-0.5" />
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-1 text-[9px] text-slate-400">
                        {p.tags.map((tag) => (
                          <span key={tag} className="bg-slate-900/60 px-1.5 py-0.5 rounded border border-slate-800">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-4 flex flex-col justify-between flex-grow">
                    <div className="space-y-1">
                      <h3 className="font-bold text-white text-sm truncate group-hover:text-pink-300 transition-colors">
                        {p.title}
                      </h3>
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>{p.duration}</span>
                        <span className="flex items-center gap-0.5 text-amber-400 font-semibold">
                          <Star size={10} fill="currentColor" /> {p.rating}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-500 mt-2 line-clamp-2 h-8 leading-relaxed">
                      {p.description}
                    </p>
                    <div className="mt-3 pt-3 border-t border-slate-900 text-[10px] text-violet-400 font-bold uppercase tracking-widest">
                      Released: {p.releaseDate ? new Date(p.releaseDate).toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'}) : 'Recently'}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Worth the Wait (Upcoming) Section */}
        {activeSection === 'upcoming' && (
          <div className="space-y-8 max-w-4xl mx-auto">
            {upcomingList.map((item, idx) => (
              <div 
                key={item.id} 
                className="group relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-900/80 p-6 flex flex-col md:flex-row gap-6 hover:border-violet-500/30 transition-all duration-500 shadow-lg"
              >
                {/* Visual Accent Line */}
                <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-gradient-to-b from-violet-600 to-pink-600 rounded-r-md"></div>
                
                {/* Poster Display */}
                <div className="relative aspect-[16/10] md:w-64 overflow-hidden rounded-xl flex-shrink-0">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60" />
                  <div className="absolute inset-0 bg-slate-950/20"></div>
                </div>
                
                {/* Details */}
                <div className="flex flex-col justify-between flex-grow space-y-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-violet-950/40 border border-violet-800 text-violet-400">
                        <Calendar size={12} /> {item.releaseDate}
                      </span>
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        {item.genre}
                      </span>
                    </div>
                    
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white group-hover:text-violet-300 transition-colors">
                      {item.title}
                    </h3>
                    
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-4 pt-2">
                    <button className="flex items-center gap-2 bg-slate-900 border border-slate-800 hover:border-violet-500 hover:bg-slate-900/60 text-xs sm:text-sm font-bold text-slate-200 hover:text-white px-5 py-2.5 rounded-xl transition-all duration-300">
                      <Plus size={16} /> Remind Me
                    </button>
                    <span className="text-xs text-slate-600 italic">Pre-add available</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default NewPopular;
