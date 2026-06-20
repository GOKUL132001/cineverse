import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import TVShows from './pages/TVShows';
import Movies from './pages/Movies';
import NewPopular from './pages/NewPopular';
import MyList from './pages/MyList';
import WatchedHistory from './pages/WatchedHistory';

// Watch List Global Provider
import { MyListProvider } from './context/MyListContext';

// Scroll to Top on path transition helper
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <MyListProvider>
      <ScrollToTop />
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-violet-600/35 selection:text-white">
        
        {/* Main Navigation */}
        <Navbar onSearch={setSearchQuery} />

        {/* Main Site Content & Route Switcher */}
        <main className="flex-grow">
          <Routes>
            {/* Redirect root URL to TV Shows */}
            <Route path="/" element={<Navigate to="/tv-shows" replace />} />
            
            {/* TV Shows Routes */}
            <Route path="/tv-shows" element={<TVShows globalSearchQuery={searchQuery} />} />
            <Route path="/TV Shows" element={<TVShows globalSearchQuery={searchQuery} />} />
            
            {/* Movies Routes */}
            <Route path="/movies" element={<Movies globalSearchQuery={searchQuery} />} />
            <Route path="/Movies" element={<Movies globalSearchQuery={searchQuery} />} />
            
            {/* New & Popular Routes */}
            <Route path="/new-and-popular" element={<NewPopular />} />
            <Route path="/New & Popular" element={<NewPopular />} />
            
            {/* My List Routes */}
            <Route path="/my-list" element={<MyList />} />
            <Route path="/My List" element={<MyList />} />

            {/* Watched History Routes */}
            <Route path="/watched-history" element={<WatchedHistory globalSearchQuery={searchQuery} />} />
            <Route path="/watched history" element={<WatchedHistory globalSearchQuery={searchQuery} />} />
            <Route path="/watched%20history" element={<WatchedHistory globalSearchQuery={searchQuery} />} />

            {/* Fallback to /tv-shows for any other unmatched path */}
            <Route path="*" element={<Navigate to="/tv-shows" replace />} />
          </Routes>
        </main>

        {/* Footer Navigation Map & Info */}
        <Footer />
      </div>
    </MyListProvider>
  );
}

export default App;
