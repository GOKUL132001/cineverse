import React from 'react';

const BRANDS = [
  {
    id: 'marvel',
    name: 'MARVEL',
    color: 'bg-red-600',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(220,38,38,0.5)] hover:border-red-500',
    textStyle: 'font-black tracking-tighter text-white text-3xl italic font-sans',
    border: 'border-red-900/40',
    decorator: <div className="absolute right-0 bottom-0 left-0 h-1 bg-red-400"></div>
  },
  {
    id: 'disney',
    name: 'Disney',
    color: 'bg-gradient-to-r from-blue-700 to-indigo-900',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(30,64,175,0.6)] hover:border-blue-400',
    textStyle: 'font-serif tracking-widest text-white text-3xl font-extrabold italic',
    border: 'border-blue-900/40',
    decorator: <div className="absolute top-1 right-2 w-1.5 h-1.5 rounded-full bg-blue-300 animate-ping"></div>
  },
  {
    id: 'pixar',
    name: 'PIXAR',
    color: 'bg-slate-100',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(248,250,252,0.4)] hover:border-white',
    textStyle: 'font-sans tracking-[0.2em] text-slate-900 text-2xl font-semibold pl-2',
    border: 'border-slate-300/30',
    decorator: <div className="absolute top-2 left-6 w-3 h-3 border-2 border-slate-400 rounded-full"></div>
  },
  {
    id: 'star-wars',
    name: 'STAR WARS',
    color: 'bg-black',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(234,179,8,0.4)] hover:border-yellow-500',
    textStyle: 'font-black tracking-widest text-yellow-500 text-xl font-mono uppercase border-y border-yellow-500 py-1.5 px-3',
    border: 'border-yellow-900/20',
    decorator: null
  },
  {
    id: 'nat-geo',
    name: 'NATIONAL GEOGRAPHIC',
    color: 'bg-zinc-950',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(234,179,8,0.3)] hover:border-zinc-700',
    textStyle: 'text-white text-xs font-bold font-sans tracking-widest text-center flex items-center justify-center gap-2 px-2',
    border: 'border-zinc-800',
    decorator: <div className="w-4 h-6 bg-yellow-500 flex-shrink-0"></div>
  },
  {
    id: 'hbo-max',
    name: 'HBO Max',
    color: 'bg-gradient-to-tr from-purple-900 via-indigo-950 to-purple-800',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] hover:border-purple-400',
    textStyle: 'font-sans tracking-wide text-white text-2xl font-black italic uppercase',
    border: 'border-purple-900/40',
    decorator: <span className="text-[10px] text-cyan-400 ml-1 select-none font-bold">MAX</span>
  }
];

const Brands = () => {
  return (
    <section 
      id="brands"
      className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative"
    >
      {/* Glow effect */}
      <div className="absolute left-0 bottom-0 w-72 h-72 rounded-full bg-violet-600/5 blur-[100px] pointer-events-none"></div>

      <div className="mb-8 text-center md:text-left">
        <span className="text-xs font-semibold uppercase tracking-widest text-violet-400">Our Studio Hubs</span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
          Explore by <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">Studios</span>
        </h2>
      </div>

      {/* Grid Layout */}
      <div 
        id="brands-grid"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6"
      >
        {BRANDS.map((b) => (
          <div
            key={b.id}
            className={`relative h-20 sm:h-24 rounded-2xl border ${b.border} ${b.color} flex items-center justify-center overflow-hidden cursor-pointer hover:scale-105 transition-all duration-300 shadow-lg ${b.hoverGlow}`}
          >
            {/* Glossy Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-white/5 opacity-80 pointer-events-none"></div>

            {/* Custom brand content */}
            <div className="flex items-center justify-center z-10">
              <span className={b.textStyle}>
                {b.name}
              </span>
              {b.id === 'hbo-max' && b.decorator}
              {b.id === 'nat-geo' && b.decorator}
            </div>

            {/* Decorator attachments */}
            {b.id !== 'hbo-max' && b.id !== 'nat-geo' && b.decorator}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Brands;
