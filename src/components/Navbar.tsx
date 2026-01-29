import { useState, useEffect } from 'react';
import { cn } from '../utils/cn';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-colors duration-300",
        isScrolled ? "bg-zinc-950" : "bg-gradient-to-b from-black/80 to-transparent"
      )}
    >
      <div className="flex items-center justify-between px-4 md:px-12 py-3">
        {/* Left Section */}
        <div className="flex items-center gap-6 md:gap-10">
          {/* Logo */}
          <div className="text-red-600 font-bold text-2xl md:text-3xl tracking-wider">
            NETFLIX
          </div>

          {/* Navigation Links - Hidden on mobile */}
          <div className="hidden md:flex items-center gap-5 text-sm">
            <a href="#" className="text-white font-semibold hover:text-zinc-300 transition-colors">Home</a>
            <a href="#" className="text-zinc-300 hover:text-zinc-100 transition-colors">TV Shows</a>
            <a href="#" className="text-zinc-300 hover:text-zinc-100 transition-colors">Movies</a>
            <a href="#" className="text-zinc-300 hover:text-zinc-100 transition-colors">New & Popular</a>
            <a href="#" className="text-zinc-300 hover:text-zinc-100 transition-colors">My List</a>
            <a href="#" className="text-zinc-300 hover:text-zinc-100 transition-colors">Browse by Languages</a>
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden text-white text-sm flex items-center gap-1">
            Browse
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Search */}
          <button className="text-white hover:text-zinc-300 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
          </button>

          {/* Kids */}
          <span className="hidden md:block text-zinc-300 hover:text-zinc-100 transition-colors cursor-pointer text-sm">
            Kids
          </span>

          {/* Notifications */}
          <button className="text-white hover:text-zinc-300 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </button>

          {/* Profile */}
          <div className="flex items-center gap-1 cursor-pointer group">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-blue-500 to-purple-600" />
            <svg className="w-4 h-4 text-white group-hover:rotate-180 transition-transform" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>
    </nav>
  );
}
