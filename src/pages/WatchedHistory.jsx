import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, RotateCcw, Trash2, Clock, Film, Tv, Star } from 'lucide-react';
import { PRODUCTS } from '../data/mediaData';
import { useMyList } from '../context/MyListContext';

const WatchedHistory = ({ globalSearchQuery }) => {
  const { watchedHistoryIds, removeFromWatchedHistory, clearWatchedHistory, addToWatchedHistory } = useMyList();
  const [searchQuery, setSearchQuery] = useState('');

  // Get matching products in the order they appear in the history
  const watchedItems = watchedHistoryIds
    .map(id => PRODUCTS.find(p => p.id === id))
    .filter(Boolean);

  // Combine Navbar search and local page search
  const query = globalSearchQuery || searchQuery;

  // Filter history based on search query
  const filteredHistory = watchedItems.filter(item => 
    query === '' || 
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))
  );

  // Helper to generate a stable, realistic mock progress percentage based on character codes
  const getWatchProgress = (id) => {
    const sum = id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    // progress between 25% and 95%
    return (sum % 71) + 25;
  };

  const handleResumePlay = (id) => {
    addToWatchedHistory(id); // push to top
    alert(`Resuming playback for "${PRODUCTS.find(p => p.id === id)?.title}"...`);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20 pt-28 relative">
      {/* Background Glows */}
      <div className="absolute right-0 top-1/4 w-80 h-80 rounded-full bg-violet-600/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute left-0 bottom-1/4 w-80 h-80 rounded-full bg-cyan-600/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Page Header */}
        <div className="flex flex-col gap-4 mb-10 border-b border-slate-900 pb-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-violet-400">Activity Log</span>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-5xl font-black text-white">
                Watched <span className="bg-gradient-to-r from-violet-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">History</span>
              </h1>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">
                Your recently watched blockbusters, series, and documentaries.
              </p>
            </div>
            
            {watchedItems.length > 0 && (
              <button 
                onClick={() => {
                  if (window.confirm("Are you sure you want to clear your entire watch history?")) {
                    clearWatchedHistory();
                  }
                }}
                className="inline-flex items-center gap-2 bg-pink-950/20 border border-pink-900/40 text-pink-400 hover:bg-pink-950/40 hover:text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 self-start sm:self-center"
              >
                <Trash2 size={16} /> Clear All History
              </button>
            )}
          </div>
        </div>

        {/* Watched History Content */}
        {filteredHistory.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredHistory.map((item) => {
              const progress = getWatchProgress(item.id);
              
              return (
                <div 
                  key={item.id} 
                  className="group relative rounded-2xl overflow-hidden glass-card flex flex-col h-full hover:scale-105 transition-all duration-300 border border-slate-900/60 hover:border-slate-800"
                >
                  {/* Poster Image */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-90"
                    />
                    
                    {/* Media Type Badge */}
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-md text-[10px] uppercase font-bold tracking-wider glass-panel border border-white/10 text-white flex items-center gap-1">
                      {item.type === 'series' ? <Tv size={10} /> : <Film size={10} />}
                      {item.type === 'series' ? 'Series' : 'Movie'}
                    </span>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-slate-950/85 flex flex-col justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="flex justify-between items-start">
                        <span className="bg-gradient-to-r from-violet-600 to-pink-600 px-2 py-0.5 rounded text-[10px] font-bold text-white tracking-wide uppercase">
                          {item.quality}
                        </span>
                        <button 
                          onClick={() => removeFromWatchedHistory(item.id)}
                          title="Remove from history"
                          className="w-8 h-8 rounded-full bg-slate-900/80 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-pink-400 hover:border-pink-500/50 transition-all"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      {/* Resume / Replay Button */}
                      <div className="flex justify-center">
                        <button 
                          onClick={() => handleResumePlay(item.id)}
                          className="w-12 h-12 rounded-full bg-white text-slate-950 flex items-center justify-center shadow-lg hover:scale-110 hover:bg-violet-500 hover:text-white transition-all duration-300"
                        >
                          <Play size={20} fill="currentColor" className="ml-0.5" />
                        </button>
                      </div>

                      {/* Tag List */}
                      <div className="flex flex-wrap gap-1 text-[10px] text-slate-400">
                        {item.tags.map((tag) => (
                          <span key={tag} className="bg-slate-900/60 px-2 py-0.5 rounded-md border border-slate-800">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Progress Bar (Visible on card poster at the bottom) */}
                    <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-slate-900">
                      <div 
                        className="h-full bg-gradient-to-r from-violet-500 to-pink-500"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Card Info */}
                  <div className="p-4 flex flex-col justify-between flex-grow">
                    <div className="space-y-1">
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="font-bold text-white text-base truncate group-hover:text-violet-300 transition-colors">
                          {item.title}
                        </h3>
                        <div className="flex items-center gap-1 text-amber-400 text-xs font-semibold shrink-0">
                          <Star size={12} fill="currentColor" />
                          <span>{item.rating.toFixed(1)}</span>
                        </div>
                      </div>
                      
                      {/* Watch Progress Text */}
                      <div className="flex justify-between items-center text-[11px] text-slate-400 pt-1">
                        <span className="text-slate-300">{item.duration}</span>
                        <span className="text-violet-400 font-semibold">{progress}% watched</span>
                      </div>
                    </div>

                    {/* Card Footer Actions */}
                    <div className="mt-4 pt-3 border-t border-slate-900/60 flex justify-between items-center text-xs">
                      <button 
                        onClick={() => handleResumePlay(item.id)}
                        className="flex items-center gap-1.5 text-slate-300 hover:text-white font-semibold transition-colors"
                      >
                        <RotateCcw size={12} /> Resume Play
                      </button>
                      <button 
                        onClick={() => removeFromWatchedHistory(item.id)}
                        className="text-slate-500 hover:text-pink-400 transition-colors"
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
          /* Empty History State */
          <div className="max-w-md mx-auto text-center py-16 px-6 rounded-3xl border border-slate-900 bg-slate-950/40 backdrop-blur-md shadow-2xl relative overflow-hidden mt-10">
            {/* Visual ambient glows */}
            <div className="absolute -right-16 -top-16 w-32 h-32 rounded-full bg-violet-600/10 blur-xl"></div>
            <div className="absolute -left-16 -bottom-16 w-32 h-32 rounded-full bg-cyan-600/10 blur-xl"></div>

            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 shadow-xl p-5 mx-auto mb-6 flex items-center justify-center">
              <Clock className="text-white w-full h-full stroke-[1.5] animate-pulse" />
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
              No Streaming History
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              You haven't watched any shows yet on CineVerse. Click the play button on any catalog card to start streaming!
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link 
                to="/tv-shows" 
                className="inline-flex justify-center items-center bg-white text-slate-950 hover:bg-violet-500 hover:text-white px-6 py-3 rounded-xl font-bold transition-all duration-300 shadow-md hover:scale-105"
              >
                Browse TV Shows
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

export default WatchedHistory;
