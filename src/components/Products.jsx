import React, { useState } from 'react';
import { Play, Star, Plus, Check, Heart, Film, Tv, ExternalLink } from 'lucide-react';

const PRODUCTS = [
  {
    id: 'cyber-chronicles',
    title: 'Cyber Chronicles',
    type: 'series',
    category: 'sci-fi',
    tab: 'premium',
    rating: 4.8,
    duration: '10 Episodes',
    age: '16+',
    quality: '4K',
    tags: ['Cyberpunk', 'Dystopian', 'Mystery'],
    image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=600&auto=format&fit=crop',
    description: 'A street kid struggles to survive in a technology and body modification-obsessed city of the future.'
  },
  {
    id: 'eldoria',
    title: 'Eldoria: The Lost Kingdom',
    type: 'movie',
    category: 'sci-fi',
    tab: 'trending',
    rating: 4.9,
    duration: '2h 14m',
    age: 'PG-13',
    quality: 'HDR',
    tags: ['Fantasy', 'Adventure', 'Action'],
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop',
    description: 'In an ancient fantasy realm, a princess seeks the legendary lost relics to defend against dark sorcerers.'
  },
  {
    id: 'infinite-horizons',
    title: 'Infinite Horizons',
    type: 'movie',
    category: 'sci-fi',
    tab: 'new',
    rating: 4.7,
    duration: '1h 58m',
    age: 'PG',
    quality: 'UHD',
    tags: ['Sci-Fi', 'Space', 'Drama'],
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop',
    description: 'Astronauts traverse a newly formed wormhole to contact a colony ship gone dark.'
  },
  {
    id: 'standup-special',
    title: 'Laugh Out Loud: Live',
    type: 'movie',
    category: 'comedy',
    tab: 'new',
    rating: 4.5,
    duration: '1h 12m',
    age: '18+',
    quality: 'HD',
    tags: ['Stand-up', 'Comedy'],
    image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd6a?q=80&w=600&auto=format&fit=crop',
    description: 'Award-winning comedians take the stage for a night of filter-free laughter and hilarious stories.'
  },
  {
    id: 'whisperer-woods',
    title: 'The Whisperer in the Woods',
    type: 'series',
    category: 'horror',
    tab: 'premium',
    rating: 4.6,
    duration: '6 Episodes',
    age: '18+',
    quality: '4K',
    tags: ['Horror', 'Mystery', 'Thriller'],
    image: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=600&auto=format&fit=crop',
    description: 'A detective uncovers a string of disappearances linked to a cult lurking in a foggy forest.'
  },
  {
    id: 'rhythms-heart',
    title: 'Rhythms of the Heart',
    type: 'movie',
    category: 'romance',
    tab: 'trending',
    rating: 4.4,
    duration: '2h 05m',
    age: 'PG-13',
    quality: 'UHD',
    tags: ['Romance', 'Music', 'Drama'],
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=600&auto=format&fit=crop',
    description: 'Two struggling classical musicians find love and harmony under the sparkling lights of Paris.'
  },
  {
    id: 'undersea-depths',
    title: 'Undersea Depths: Unexplored',
    type: 'movie',
    category: 'documentaries',
    tab: 'new',
    rating: 4.8,
    duration: '1h 32m',
    age: 'G',
    quality: '4K HDR',
    tags: ['Nature', 'Documentary', 'Science'],
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=600&auto=format&fit=crop',
    description: 'An advanced submarine exploration crew dives deep to discover bioluminescent life forms.'
  },
  {
    id: 'cyber-drift',
    title: 'Cyber City: Neon Drift',
    type: 'movie',
    category: 'action',
    tab: 'trending',
    rating: 4.6,
    duration: '1h 45m',
    age: '16+',
    quality: 'UHD',
    tags: ['Action', 'Sci-Fi', 'Racing'],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop',
    description: 'Street racers in a retro-future landscape bet their lives in a high-stakes championship.'
  },
  {
    id: 'feudal-blades',
    title: 'Feudal Blades',
    type: 'series',
    category: 'award-winners',
    tab: 'premium',
    rating: 4.9,
    duration: '8 Episodes',
    age: '18+',
    quality: '4K',
    tags: ['Action', 'Martial Arts', 'Drama'],
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=600&auto=format&fit=crop',
    description: 'An legendary samurai embarks on an epic journey across Japan to recover an emperor\'s stolen sword.'
  },
  {
    id: 'love-beyond-time',
    title: 'A Love Beyond Time',
    type: 'movie',
    category: 'romance',
    tab: 'trending',
    rating: 4.3,
    duration: '2h 10m',
    age: 'PG',
    quality: 'HD',
    tags: ['Romance', 'Time Travel', 'Drama'],
    image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=600&auto=format&fit=crop',
    description: 'A scientist mistakenly travels back to 1955 and falls in love with an ambitious radio host.'
  }
];

const TABS = [
  { id: 'all', name: 'All Blockbusters' },
  { id: 'trending', name: 'Trending Now' },
  { id: 'premium', name: 'Premium Exclusive' },
  { id: 'new', name: 'New Releases' }
];

const Products = ({ activeCategory, searchQuery }) => {
  const [activeTab, setActiveTab] = useState('all');
  const [hoveredCard, setHoveredCard] = useState(null);
  const [myListIds, setMyListIds] = useState([]);

  // Toggle list utility
  const toggleMyList = (id) => {
    if (myListIds.includes(id)) {
      setMyListIds(myListIds.filter(item => item !== id));
    } else {
      setMyListIds([...myListIds, id]);
    }
  };

  // Filter products based on active tab, selected category, and search query
  const filteredProducts = PRODUCTS.filter((product) => {
    // 1. Tab match
    const tabMatch = activeTab === 'all' || product.tab === activeTab;
    
    // 2. Category match
    const categoryMatch = !activeCategory || product.category === activeCategory;
    
    // 3. Search query match
    const searchMatch = !searchQuery || 
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    return tabMatch && categoryMatch && searchMatch;
  });

  return (
    <section 
      id="movies"
      className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative"
    >
      {/* Decorative Glow */}
      <div className="absolute right-0 top-1/4 w-80 h-80 rounded-full bg-cyan-600/5 blur-[120px] pointer-events-none"></div>

      {/* Header and Filter Tabs */}
      <div className="flex flex-col gap-6 mb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">Stream Library</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
              Popular <span className="bg-gradient-to-r from-violet-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">Movies & Shows</span>
            </h2>
          </div>
          <p className="text-slate-400 text-sm sm:text-base max-w-md">
            Explore premium features, blockbuster releases, and exclusive content streaming anytime, anywhere.
          </p>
        </div>

        {/* Tab Filters */}
        <div 
          id="products-tabs"
          className="flex flex-wrap gap-2 border-b border-slate-900 pb-4"
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-violet-600 to-pink-600 text-white shadow-lg'
                  : 'bg-slate-950/40 border border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div 
          id="movies-grid"
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {filteredProducts.map((p) => {
            const isAdded = myListIds.includes(p.id);

            return (
              <div
                key={p.id}
                onMouseEnter={() => setHoveredCard(p.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group relative rounded-2xl overflow-hidden glass-card flex flex-col h-full hover:scale-105 transition-all duration-300"
              >
                {/* Poster Image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Category overlay label */}
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-md text-[10px] uppercase font-bold tracking-wider glass-panel border border-white/10 text-white">
                    {p.type === 'series' ? <span className="flex items-center gap-1"><Tv size={10} /> Series</span> : <span className="flex items-center gap-1"><Film size={10} /> Movie</span>}
                  </span>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-slate-950/80 flex flex-col justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex justify-between items-start">
                      {/* Quality & Rating */}
                      <span className="bg-gradient-to-r from-violet-600 to-pink-600 px-2 py-0.5 rounded text-[10px] font-bold text-white tracking-wide uppercase">
                        {p.quality}
                      </span>
                      <button 
                        onClick={() => toggleMyList(p.id)}
                        className="w-8 h-8 rounded-full bg-slate-900/80 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white hover:border-violet-500 transition-colors"
                      >
                        {isAdded ? <Check size={16} className="text-cyan-400" /> : <Plus size={16} />}
                      </button>
                    </div>

                    {/* Play Button Overlay */}
                    <div className="flex justify-center">
                      <button className="w-12 h-12 rounded-full bg-white text-slate-950 flex items-center justify-center shadow-lg hover:scale-110 hover:bg-violet-400 hover:text-white transition-all duration-300">
                        <Play size={22} fill="currentColor" className="ml-1" />
                      </button>
                    </div>

                    {/* Genres details */}
                    <div className="flex flex-wrap gap-1 text-[10px] text-slate-400">
                      {p.tags.map((tag) => (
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
                      {p.title}
                    </h3>
                    
                    {/* Stars and rating */}
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1 text-slate-400">
                        <span className="text-slate-300">{p.duration}</span>
                        <span className="w-1 h-1 rounded-full bg-slate-700"></span>
                        <span className="text-slate-400">{p.age}</span>
                      </div>
                      
                      <div className="flex items-center gap-1 text-amber-400 font-semibold">
                        <Star size={12} fill="currentColor" />
                        <span>{p.rating.toFixed(1)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Expand description on hover */}
                  <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed h-8">
                    {p.description}
                  </p>

                  <div className="mt-3 pt-3 border-t border-slate-900 flex justify-between items-center text-xs">
                    <span className="text-[10px] font-bold text-violet-400 tracking-widest uppercase">
                      {p.tab === 'premium' ? 'Premium' : p.tab === 'trending' ? 'Trending' : 'New Release'}
                    </span>
                    <button className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors">
                      Watch <ExternalLink size={12} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div id="no-movies-found" className="text-center py-20 rounded-3xl border border-dashed border-slate-900 bg-slate-950/20">
          <p className="text-slate-400 text-lg font-semibold">No blockbusters match your selection.</p>
          <p className="text-slate-600 text-sm mt-1">Try resetting your category filter or adjusting your search query.</p>
        </div>
      )}
    </section>
  );
};

export default Products;
