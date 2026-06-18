import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Brands from './components/Brands';
import Categories from './components/Categories';
import Products from './components/Products';
import Reviews from './components/Reviews';
import OfferBanner from './components/OfferBanner';
import Footer from './components/Footer';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-violet-600/35 selection:text-white">
      {/* Top Banner (Optional Alert/Info badge) */}
      <div className="absolute top-0 w-full z-50 pointer-events-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2">
          {/* Subtle decoration if needed */}
        </div>
      </div>

      {/* Main Navigation */}
      <Navbar onSearch={setSearchQuery} />

      {/* Main Site Content */}
      <main className="flex-grow">
        {/* 1. Immersive Showcase Hero */}
        <Hero />

        {/* 2. Studios Hub Navigation */}
        <Brands />

        {/* 3. Browse Category Genres */}
        <Categories 
          activeCategory={activeCategory} 
          onCategoryChange={setActiveCategory} 
        />

        {/* 4. Filterable Movie Catalog Grid (Products) */}
        <Products 
          activeCategory={activeCategory} 
          searchQuery={searchQuery} 
        />

        {/* 5. User Reviews Testimonial Carousel */}
        <Reviews />

        {/* 6. Glowing Call-To-Action Offers block */}
        <OfferBanner />
      </main>

      {/* Footer Navigation Map & Info */}
      <Footer />
    </div>
  );
}

export default App;
