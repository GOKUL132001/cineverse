import React, { useState } from 'react';
import { Play, Star, Plus, Check, Search, Film, Tv, Info, SlidersHorizontal } from 'lucide-react';
import { PRODUCTS } from '../data/mediaData';
import { useMyList } from '../context/MyListContext';

const Movies = ({ globalSearchQuery }) => {
  const { toggleMyList, isInList, addToWatchedHistory } = useMyList();
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('trending'); // trending, rating, name
  
  // Filter for movies
  const moviesList = PRODUCTS.filter(p => p.type === 'movie');

  // Genres present in movies
  const genres = ['all', 'sci-fi', 'action', 'comedy', 'romance', 'documentaries', 'award-winners'];

  // Apply filters
  const query = globalSearchQuery || searchQuery;
  const filteredMovies = moviesList.filter(movie => {
    const genreMatch = selectedGenre === 'all' || movie.category === selectedGenre;
    const searchMatch = query === '' || 
      movie.title.toLowerCase().includes(query.toLowerCase()) ||
      movie.tags.some(t => t.toLowerCase().includes(query.toLowerCase()));
    return genreMatch && searchMatch;
  });

  // Apply sorting
  const sortedMovies = [...filteredMovies].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'name') return a.title.localeCompare(b.title);
    return b.popularity - a.popularity; // default trending
  });

  // Spotlight movie for billboard
  const spotlightMovie = moviesList.find(m => m.id === 'eldoria') || moviesList[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20 pt-20">
      {/* Immersive Cinema Spotlight Billboard */}
      {spotlightMovie && (
        <div className="relative w-full h-[55vh] md:h-[65vh] overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1600&auto=format&fit=crop" 
              alt={spotlightMovie.title} 
              className="w-full h-full object-cover object-center opacity-40 scale-105"
            />
            {/* Cinematic shadows */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/30 to-transparent"></div>
          </div>

          <div className="absolute bottom-10 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
            <div className="max-w-2xl space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-pink-600/35 border border-pink-500/50 text-pink-300">
                <Film size={12} className="animate-pulse" /> BLOCKBUSTER SPOTLIGHT
              </span>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white drop-shadow-md">
                {spotlightMovie.title}
              </h1>
              <div className="flex items-center gap-4 text-sm text-slate-300">
                <span className="flex items-center gap-1 text-amber-400 font-semibold">
                  <Star size={14} fill="currentColor" /> {spotlightMovie.rating}
                </span>
                <span>{spotlightMovie.duration}</span>
                <span className="border border-slate-700 px-1.5 py-0.5 rounded text-xs">{spotlightMovie.quality}</span>
                <span className="border border-slate-700 px-1.5 py-0.5 rounded text-xs">{spotlightMovie.age}</span>
              </div>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed line-clamp-3">
                {spotlightMovie.description}
              </p>
              
              <div className="flex flex-wrap gap-3 pt-2">
                <button 
                  onClick={() => {
                    addToWatchedHistory(spotlightMovie.id);
                    alert(`Streaming "${spotlightMovie.title}"...`);
                  }}
                  className="flex items-center gap-2 bg-white text-slate-950 hover:bg-pink-500 hover:text-white px-6 py-3 rounded-xl font-bold transition-all duration-300 shadow-lg hover:scale-105"
                >
                  <Play size={18} fill="currentColor" className="ml-0.5" /> Play Movie
                </button>
                <button 
                  onClick={() => toggleMyList(spotlightMovie.id)}
                  className="flex items-center gap-2 bg-slate-900/80 border border-slate-800 text-white hover:border-pink-500 px-5 py-3 rounded-xl font-semibold transition-all duration-300 hover:bg-slate-900"
                >
                  {isInList(spotlightMovie.id) ? (
                    <>
                      <Check size={18} className="text-cyan-400" /> In Watchlist
                    </>
                  ) : (
                    <>
                      <Plus size={18} /> Add to List
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Library Filter and Search Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 relative z-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between border-b border-slate-900 pb-6 mb-10">
          {/* Genre Tabs */}
          <div className="flex flex-wrap gap-2 order-2 md:order-1">
            {genres.map((g) => (
              <button
                key={g}
                onClick={() => setSelectedGenre(g)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all duration-300 ${
                  selectedGenre === g
                    ? 'bg-gradient-to-r from-violet-600 to-pink-600 text-white shadow-md'
                    : 'bg-slate-950/40 border border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {g === 'all' ? 'All Genres' : g.replace('-', ' ')}
              </button>
            ))}
          </div>

          {/* Search and Sort Controls */}
          <div className="flex flex-col sm:flex-row items-center gap-3 order-1 md:order-2 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative w-full sm:w-60">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
              <input
                type="text"
                placeholder="Search movies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900/60 border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-sm text-slate-200 focus:outline-none focus:border-violet-500/50 placeholder-slate-500"
              />
            </div>

            {/* Sort Select */}
            <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-300 w-full sm:w-auto">
              <SlidersHorizontal size={14} className="text-slate-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent border-none text-xs font-semibold text-slate-300 focus:outline-none cursor-pointer focus:ring-0"
              >
                <option value="trending" className="bg-slate-950">Trending</option>
                <option value="rating" className="bg-slate-950">Top Rated</option>
                <option value="name" className="bg-slate-950">Alphabetical</option>
              </select>
            </div>
          </div>
        </div>

        {/* Movies Grid */}
        {sortedMovies.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {sortedMovies.map((movie) => {
              const isAdded = isInList(movie.id);
              return (
                <div 
                  key={movie.id} 
                  className="group relative rounded-2xl overflow-hidden glass-card flex flex-col h-full hover:scale-105 transition-all duration-300"
                >
                  {/* Poster Image */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img 
                      src={movie.image} 
                      alt={movie.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-md text-[10px] uppercase font-bold tracking-wider glass-panel border border-white/10 text-white flex items-center gap-1">
                      <Film size={10} /> Movie
                    </span>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-slate-950/80 flex flex-col justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="flex justify-between items-start">
                        <span className="bg-gradient-to-r from-violet-600 to-pink-600 px-2 py-0.5 rounded text-[10px] font-bold text-white tracking-wide uppercase">
                          {movie.quality}
                        </span>
                        <button 
                          onClick={() => toggleMyList(movie.id)}
                          className="w-8 h-8 rounded-full bg-slate-900/80 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white hover:border-violet-500 transition-colors"
                        >
                          {isAdded ? <Check size={16} className="text-cyan-400" /> : <Plus size={16} />}
                        </button>
                      </div>

                      <div className="flex justify-center">
                        <button 
                          onClick={() => {
                            addToWatchedHistory(movie.id);
                            alert(`Streaming "${movie.title}"...`);
                          }}
                          className="w-12 h-12 rounded-full bg-white text-slate-950 flex items-center justify-center shadow-lg hover:scale-110 hover:bg-violet-400 hover:text-white transition-all duration-300"
                        >
                          <Play size={22} fill="currentColor" className="ml-1" />
                        </button>
                      </div>

                      <div className="flex flex-wrap gap-1 text-[10px] text-slate-400">
                        {movie.tags.map((tag) => (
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
                        {movie.title}
                      </h3>
                      
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1 text-slate-400">
                          <span className="text-slate-300">{movie.duration}</span>
                          <span className="w-1 h-1 rounded-full bg-slate-700"></span>
                          <span className="text-slate-400">{movie.age}</span>
                        </div>
                        
                        <div className="flex items-center gap-1 text-amber-400 font-semibold">
                          <Star size={12} fill="currentColor" />
                          <span>{movie.rating.toFixed(1)}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed h-8">
                      {movie.description}
                    </p>

                    <div className="mt-3 pt-3 border-t border-slate-900 flex justify-between items-center text-xs">
                      <span className="text-[10px] font-bold text-violet-400 tracking-widest uppercase">
                        {movie.tab === 'premium' ? 'Premium' : movie.tab === 'trending' ? 'Trending' : 'New'}
                      </span>
                      <button className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors">
                        Details <Info size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20 rounded-3xl border border-dashed border-slate-900 bg-slate-950/20">
            <p className="text-slate-400 text-lg font-semibold">No Movies matched your search.</p>
            <p className="text-slate-600 text-sm mt-1">Try resetting the category filter or searching for another keyword.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Movies;
