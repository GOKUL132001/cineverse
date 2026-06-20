import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Send, Globe, Check } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [lang, setLang] = useState('English');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer 
      id="main-footer"
      className="bg-slate-950/80 border-t border-slate-900/60 pt-16 pb-8 relative z-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper Newsletter Block */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12 border-b border-slate-900/60 items-center">
          <div className="lg:col-span-2 space-y-2 text-center lg:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-white">Subscribe to CineVerse News</h3>
            <p className="text-slate-400 text-sm">Get notified about exclusive premieres, new releases, and annual plan discounts.</p>
          </div>
          
          <form 
            id="newsletter-form"
            onSubmit={handleSubscribe} 
            className="flex items-center gap-2 max-w-md mx-auto lg:mx-0 w-full"
          >
            <div className="relative w-full">
              <input
                id="newsletter-email-input"
                type="email"
                required
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-sm text-slate-300 focus:outline-none focus:border-violet-500 placeholder-slate-500"
              />
            </div>
            <button
              id="newsletter-submit-btn"
              type="submit"
              className="p-3 bg-gradient-to-r from-violet-600 to-pink-600 rounded-xl hover:scale-105 transition-all duration-300 text-white flex-shrink-0"
            >
              {subscribed ? <Check size={18} className="text-white" /> : <Send size={18} />}
            </button>
          </form>
        </div>

        {/* Middle Maps & Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12">
          
          {/* Brand Info */}
          <div className="col-span-2 md:col-span-1 space-y-4">
            <span className="text-xl font-black tracking-wider bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              CINE<span className="text-cyan-400">VERSE</span>
            </span>
            <p className="text-xs text-slate-500 leading-relaxed">
              CineVerse is a next-generation OTT streaming platform delivering high-definition blockbusters, series, and live streaming directly to your cinema at home.
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { 
                  name: 'Facebook', 
                  href: '#facebook', 
                  svg: (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.8z" />
                    </svg>
                  )
                },
                { 
                  name: 'Twitter', 
                  href: '#twitter', 
                  svg: (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                    </svg>
                  )
                },
                { 
                  name: 'Instagram', 
                  href: '#instagram', 
                  svg: (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.668-.072-4.948-.2-4.358-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  )
                },
                { 
                  name: 'Youtube', 
                  href: '#youtube', 
                  svg: (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.507a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.871.507 9.388.507 9.388.507s7.517 0 9.388-.507a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  )
                }
              ].map((social, idx) => {
                return (
                  <a
                    key={idx}
                    href={social.href}
                    title={social.name}
                    className="p-2.5 rounded-xl glass-card border border-slate-900 text-slate-400 hover:text-white hover:border-violet-500/50 hover:scale-110 transition-all duration-300"
                  >
                    {social.svg}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Links Column 1 */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase font-extrabold tracking-widest text-slate-300 border-b border-slate-900 pb-2">Browse</h4>
            <div className="flex flex-col space-y-2 text-sm text-slate-400">
              <Link to="/tv-shows" className="hover:text-white transition-colors">TV Shows</Link>
              <Link to="/movies" className="hover:text-white transition-colors">Movies</Link>
              <Link to="/new-and-popular" className="hover:text-white transition-colors">New & Popular</Link>
              <Link to="/my-list" className="hover:text-white transition-colors">My List</Link>
              <Link to="/watched-history" className="hover:text-white transition-colors">Watched History</Link>
            </div>
          </div>

          {/* Links Column 2 */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase font-extrabold tracking-widest text-slate-300 border-b border-slate-900 pb-2">Resources</h4>
            <div className="flex flex-col space-y-2 text-sm text-slate-400">
              <a href="#help" className="hover:text-white transition-colors">Help Center</a>
              <a href="#account" className="hover:text-white transition-colors">Account Details</a>
              <a href="#gift" className="hover:text-white transition-colors">Redeem Gift Cards</a>
              <a href="#media" className="hover:text-white transition-colors">Media Center</a>
              <a href="#jobs" className="hover:text-white transition-colors">Careers</a>
            </div>
          </div>

          {/* Links Column 3 */}
          <div className="space-y-3 col-span-2 md:col-span-1">
            <h4 className="text-xs uppercase font-extrabold tracking-widest text-slate-300 border-b border-slate-900 pb-2">Legal & Settings</h4>
            <div className="flex flex-col space-y-2 text-sm text-slate-400">
              <a href="#terms" className="hover:text-white transition-colors">Terms of Use</a>
              <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#cookies" className="hover:text-white transition-colors">Cookie Preferences</a>
              
              {/* Language Selector */}
              <div className="pt-2">
                <div className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300">
                  <Globe size={12} />
                  <select
                    id="footer-lang-selector"
                    value={lang}
                    onChange={(e) => setLang(e.target.value)}
                    className="bg-transparent border-none focus:outline-none focus:ring-0 text-slate-300 cursor-pointer"
                  >
                    <option value="English" className="bg-slate-950">English</option>
                    <option value="Spanish" className="bg-slate-950">Español</option>
                    <option value="French" className="bg-slate-950">Français</option>
                    <option value="German" className="bg-slate-950">Deutsch</option>
                  </select>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Lower copyright row */}
        <div className="border-t border-slate-900/60 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} CineVerse Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#corporate" className="hover:underline">Corporate Information</a>
            <a href="#contact" className="hover:underline">Contact Support</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
