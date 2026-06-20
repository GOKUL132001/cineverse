import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Star, Trash2, Heart, Film, Tv, Plus } from 'lucide-react';
import { PRODUCTS } from '../data/mediaData';
import { useMyList } from '../context/MyListContext';

const MyList = () => {
  const { myListIds, toggleMyList, addToWatchedHistory } = useMyList();

  // Filter products that exist in the watch list
  const savedItems = PRODUCTS.filter(p => myListIds.includes(p.id));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20 pt-28 relative">
      {/* Background Glows */}
      <div className="absolute right-0 top-1/4 w-80 h-80 rounded-full bg-pink-600/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute left-0 bottom-1/4 w-80 h-80 rounded-full bg-violet-600/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Page Header */}
        <div className="flex flex-col gap-3 mb-10 border-b border-slate-900 pb-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-violet-400">Personal Space</span>
          <div className="flex items-center justify-between">
            <h1 className="text-3xl sm:text-5xl font-black text-white">
              My <span className="bg-gradient-to-r from-violet-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">Watchlist</span>
            </h1>
            <span className="text-xs sm:text-sm font-bold bg-slate-900 border border-slate-800 text-slate-300 px-3 py-1.5 rounded-xl">
              {savedItems.length} {savedItems.length === 1 ? 'Item' : 'Items'} Saved
            </span>
          </div>
        </div>

        {/* Watchlist Content */}
        {savedItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {savedItems.map((item) => {
              return (
                <div 
                  key={item.id} 
                  className="group relative rounded-2xl overflow-hidden glass-card flex flex-col h-full hover:scale-105 transition-all duration-300"
                >
                  {/* Card Poster Image */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-md text-[10px] uppercase font-bold tracking-wider glass-panel border border-white/10 text-white flex items-center gap-1">
                      {item.type === 'series' ? (
                        <>
                          <Tv size={10} /> Series
                        </>
                      ) : (
                        <>
                          <Film size={10} /> Movie
                        </>
                      )}
                    </span>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-slate-950/80 flex flex-col justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="flex justify-between items-start">
                        <span className="bg-gradient-to-r from-violet-600 to-pink-600 px-2 py-0.5 rounded text-[10px] font-bold text-white tracking-wide uppercase">
                          {item.quality}
                        </span>
                        <button 
                          onClick={() => toggleMyList(item.id)}
                          title="Remove from watchlist"
                          className="w-8 h-8 rounded-full bg-pink-950/30 border border-pink-900/60 flex items-center justify-center text-pink-400 hover:text-pink-300 hover:bg-pink-950/50 hover:border-pink-500 transition-all"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <div className="flex justify-center">
                        <button 
                          onClick={() => {
                            addToWatchedHistory(item.id);
                            alert(`Streaming "${item.title}"...`);
                          }}
                          className="w-12 h-12 rounded-full bg-white text-slate-950 flex items-center justify-center shadow-lg hover:scale-110 hover:bg-violet-500 hover:text-white transition-all"
                        >
                          <Play size={22} fill="currentColor" className="ml-1" />
                        </button>
                      </div>

                      <div className="flex flex-wrap gap-1 text-[10px] text-slate-400">
                        {item.tags.map((tag) => (
                          <span key={tag} className="bg-slate-900/60 px-2 py-0.5 rounded-md border border-slate-800">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Info */}
                  <div className="p-4 flex flex-col justify-between flex-grow">
                    <div className="space-y-1">
                      <h3 className="font-bold text-white text-base truncate group-hover:text-violet-300 transition-colors">
                        {item.title}
                      </h3>
                      
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1 text-slate-400">
                          <span className="text-slate-300">{item.duration}</span>
                          <span className="w-1 h-1 rounded-full bg-slate-700"></span>
                          <span className="text-slate-400">{item.age}</span>
                        </div>
                        
                        <div className="flex items-center gap-1 text-amber-400 font-semibold">
                          <Star size={12} fill="currentColor" />
                          <span>{item.rating.toFixed(1)}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed h-8">
                      {item.description}
                    </p>

                    <div className="mt-3 pt-3 border-t border-slate-900 flex justify-between items-center text-xs">
                      <span className="text-[10px] font-bold text-violet-400 tracking-widest uppercase">
                        {item.tab === 'premium' ? 'Premium' : item.tab === 'trending' ? 'Trending' : 'New Release'}
                      </span>
                      <button 
                        onClick={() => toggleMyList(item.id)}
                        className="text-pink-400 hover:text-pink-300 font-semibold transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Empty Watchlist State */
          <div className="max-w-md mx-auto text-center py-16 px-6 rounded-3xl border border-slate-900 bg-slate-950/40 backdrop-blur-md shadow-2xl relative overflow-hidden mt-10">
            {/* Visual Accent Ambient Orbs */}
            <div className="absolute -right-16 -top-16 w-32 h-32 rounded-full bg-violet-600/10 blur-xl"></div>
            <div className="absolute -left-16 -bottom-16 w-32 h-32 rounded-full bg-pink-600/10 blur-xl"></div>

            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-600 to-pink-600 shadow-xl p-5 mx-auto mb-6 flex items-center justify-center">
              <Heart className="text-white w-full h-full stroke-[1.5]" />
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
              Your Watchlist is Empty
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              Explore the library, add movies or shows that catch your eye, and save them here to stream later!
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link 
                to="/tv-shows" 
                className="inline-flex justify-center items-center bg-white text-slate-950 hover:bg-violet-500 hover:text-white px-6 py-3 rounded-xl font-bold transition-all duration-300 shadow-md hover:scale-105"
              >
                Browse Catalog
              </Link>
              <Link 
                to="/movies" 
                className="inline-flex justify-center items-center bg-slate-900 border border-slate-800 text-slate-300 hover:text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300"
              >
                Explore Movies
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyList;
