import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Bell, Menu, X, ChevronDown, User, Settings, LogOut, HelpCircle, Film, Tv } from 'lucide-react';
import { useMyList } from '../context/MyListContext';

const LINK_PATHS = {
  'TV Shows': '/tv-shows',
  'Movies': '/movies',
  'New & Popular': '/new-and-popular',
  'My List': '/my-list',
  'Watched History': '/watched-history'
};

const Navbar = ({ onSearch }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { myListIds } = useMyList();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [searchVal, setSearchVal] = useState('');

  // Notifications Mock Data
  const notifications = [
    { id: 1, title: 'New Release: Cosmic Odyssey Season 2', time: '2 mins ago', unread: true },
    { id: 2, title: 'Trending: Cyber Chronicles is now streaming', time: '1 hour ago', unread: true },
    { id: 3, title: 'Recommended for you: Neon Shadows', time: '1 day ago', unread: false }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchChange = (e) => {
    setSearchVal(e.target.value);
    if (onSearch) {
      onSearch(e.target.value);
    }
  };

  const clearSearch = () => {
    setSearchVal('');
    if (onSearch) onSearch('');
    setSearchExpanded(false);
  };

  return (
    <nav 
      id="main-navbar"
      className={`fixed top-0 w-full z-50 transition-all duration-500 ease-in-out ${
        isScrolled 
          ? 'bg-slate-950/85 backdrop-blur-md border-b border-slate-900/50 shadow-[0_4px_30px_rgba(0,0,0,0.8)]' 
          : 'bg-gradient-to-b from-slate-950 via-slate-950/40 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Navigation */}
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 group">
              <span className="text-2xl font-extrabold tracking-wider bg-gradient-to-r from-violet-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
                CINE<span className="text-cyan-400">VERSE</span>
              </span>
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse-glow"></div>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center space-x-6">
              {['TV Shows', 'Movies', 'New & Popular', 'My List', 'Watched History'].map((link) => {
                const path = LINK_PATHS[link];
                const isActive = location.pathname === path;
                return (
                  <Link
                    key={link}
                    to={path}
                    className={`text-sm font-medium transition-all duration-300 relative group py-2 flex items-center ${
                      isActive ? 'text-white scale-105 font-semibold' : 'text-slate-300 hover:text-white hover:scale-105'
                    }`}
                  >
                    {link}
                    {link === 'My List' && myListIds.length > 0 && (
                      <span className="ml-1.5 px-1.5 py-0.5 text-[9px] font-black bg-pink-500 text-white rounded-full leading-none shadow-md">
                        {myListIds.length}
                      </span>
                    )}
                    <span className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-violet-500 to-pink-500 transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}></span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right Actions (Search, Notification, Profile) */}
          <div className="hidden md:flex items-center space-x-6">
            
            {/* Search Bar */}
            <div 
              id="desktop-search-container"
              className={`flex items-center gap-2 bg-slate-900/60 border border-slate-800 rounded-full px-3 py-1.5 transition-all duration-300 ${
                searchExpanded ? 'w-64 border-violet-500/50 ring-1 ring-violet-500/30' : 'w-10 overflow-hidden'
              }`}
            >
              <button 
                id="search-toggle-btn"
                onClick={() => setSearchExpanded(!searchExpanded)} 
                className="text-slate-400 hover:text-white focus:outline-none"
              >
                <Search size={18} />
              </button>
              <input
                id="navbar-search-input"
                type="text"
                placeholder="Search movies, shows..."
                value={searchVal}
                onChange={handleSearchChange}
                className="bg-transparent border-none text-sm text-slate-200 focus:outline-none focus:ring-0 w-full placeholder-slate-500"
              />
              {searchExpanded && searchVal && (
                <button id="search-clear-btn" onClick={clearSearch} className="text-slate-500 hover:text-slate-300">
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Notifications Bell */}
            <div className="relative">
              <button
                id="notification-bell-btn"
                onClick={() => {
                  setIsNotificationsOpen(!isNotificationsOpen);
                  setIsProfileOpen(false);
                }}
                className="p-2 text-slate-300 hover:text-white rounded-full hover:bg-slate-900/60 transition-colors relative"
              >
                <Bell size={20} />
                <span className="absolute top-1 right-1 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
                </span>
              </button>

              {/* Notifications Dropdown */}
              {isNotificationsOpen && (
                <div 
                  id="notification-dropdown"
                  className="absolute right-0 mt-3 w-80 rounded-2xl glass-panel shadow-[0_10px_40px_rgba(0,0,0,0.8)] border border-slate-800 p-4"
                >
                  <div className="flex justify-between items-center mb-3 pb-2 border-b border-slate-900">
                    <h4 className="text-sm font-semibold text-slate-200">Notifications</h4>
                    <button id="mark-all-read-btn" className="text-xs text-violet-400 hover:text-violet-300">Mark all read</button>
                  </div>
                  <div className="space-y-3">
                    {notifications.map((n) => (
                      <div 
                        key={n.id} 
                        className={`p-2 rounded-xl transition-colors ${n.unread ? 'bg-violet-950/20 border-l-2 border-violet-500' : 'hover:bg-slate-900/40'}`}
                      >
                        <p className="text-xs text-slate-300 font-medium">{n.title}</p>
                        <span className="text-[10px] text-slate-500">{n.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                id="profile-dropdown-btn"
                onClick={() => {
                  setIsProfileOpen(!isProfileOpen);
                  setIsNotificationsOpen(false);
                }}
                className="flex items-center gap-2 focus:outline-none group"
              >
                <div className="relative w-9 h-9 rounded-xl overflow-hidden border border-violet-500/30 group-hover:border-violet-500 transition-colors">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop"
                    alt="User Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
                <ChevronDown size={14} className={`text-slate-400 group-hover:text-white transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
              </button>

              {isProfileOpen && (
                <div 
                  id="profile-dropdown"
                  className="absolute right-0 mt-3 w-56 rounded-2xl glass-panel shadow-[0_10px_40px_rgba(0,0,0,0.8)] border border-slate-800 overflow-hidden"
                >
                  <div className="px-4 py-3 border-b border-slate-900 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg overflow-hidden border border-slate-700">
                      <img
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop"
                        alt="User Profile"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-200">Sophia Carter</h4>
                      <span className="text-[10px] text-violet-400 font-semibold uppercase tracking-wider">VIP Member</span>
                    </div>
                  </div>
                  <div className="p-2 space-y-1">
                    <a href="#profile" className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-slate-300 hover:bg-slate-900/60 hover:text-white transition-colors">
                      <User size={16} /> Profile & Settings
                    </a>
                    <a href="#billing" className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-slate-300 hover:bg-slate-900/60 hover:text-white transition-colors">
                      <Settings size={16} /> Subscription Details
                    </a>
                    <a href="#help" className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-slate-300 hover:bg-slate-900/60 hover:text-white transition-colors">
                      <HelpCircle size={16} /> Help Center
                    </a>
                    <hr className="border-slate-900 my-1" />
                    <button className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-pink-400 hover:bg-pink-950/20 transition-colors text-left">
                      <LogOut size={16} /> Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button
              id="mobile-search-btn"
              onClick={() => setSearchExpanded(!searchExpanded)}
              className="p-2 text-slate-300 hover:text-white"
            >
              <Search size={20} />
            </button>
            <button
              id="mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-300 hover:text-white focus:outline-none"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Search Overlay */}
      {searchExpanded && (
        <div id="mobile-search-overlay" className="md:hidden bg-slate-950 px-4 py-3 border-b border-slate-900 flex items-center gap-2">
          <Search size={18} className="text-slate-400" />
          <input
            id="mobile-search-input"
            type="text"
            placeholder="Search movies, shows..."
            value={searchVal}
            onChange={handleSearchChange}
            className="bg-transparent border-none text-sm text-slate-200 focus:outline-none w-full placeholder-slate-500"
          />
          <button id="mobile-search-clear-btn" onClick={clearSearch} className="text-slate-400">
            <X size={18} />
          </button>
        </div>
      )}

      {/* Mobile Drawer menu */}
      {isMobileMenuOpen && (
        <div id="mobile-drawer-menu" className="md:hidden bg-slate-950/95 backdrop-blur-lg border-b border-slate-900 py-6 px-4 space-y-4 shadow-2xl animate-fade-in">
          <div className="flex flex-col space-y-3">
            {['TV Shows', 'Movies', 'New & Popular', 'My List', 'Watched History'].map((link) => {
              const path = LINK_PATHS[link];
              const isActive = location.pathname === path;
              return (
                <Link
                  key={link}
                  to={path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-base font-semibold px-3 py-2 rounded-xl transition-colors flex items-center justify-between ${
                    isActive 
                      ? 'bg-gradient-to-r from-violet-600/20 to-pink-600/20 text-white border-l-2 border-violet-500' 
                      : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
                  }`}
                >
                  <span>{link}</span>
                  {link === 'My List' && myListIds.length > 0 && (
                    <span className="px-2 py-0.5 text-xs font-black bg-pink-500 text-white rounded-full leading-none">
                      {myListIds.length}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
          <hr className="border-slate-900" />
          <div className="flex items-center gap-3 px-3 py-2">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop"
              alt="User Profile"
              className="w-10 h-10 rounded-xl object-cover border border-violet-500"
            />
            <div>
              <p className="text-sm font-semibold text-slate-200">Sophia Carter</p>
              <p className="text-[10px] text-violet-400 font-semibold">VIP Member</p>
            </div>
          </div>
          <div className="flex flex-col space-y-1">
            <a href="#profile" className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-slate-400 hover:bg-slate-900 hover:text-white transition-colors">
              <User size={16} /> Profile & Settings
            </a>
            <a href="#billing" className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-slate-400 hover:bg-slate-900 hover:text-white transition-colors">
              <Settings size={16} /> Subscription Details
            </a>
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-pink-400 hover:bg-pink-950/20 transition-colors text-left">
              <LogOut size={16} /> Sign Out
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
