import React, { useState, useEffect, useRef } from 'react';
import anime from 'animejs';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState('name');
  const barRef = useRef(null);

  // Animation on Load
  useEffect(() => {
    anime({
      targets: barRef.current,
      width: ['0%', '100%'],
      opacity: [0, 1],
      duration: 1000,
      easing: 'easeInOutExpo'
    });
  }, []);

  // REAL-TIME SEARCH LOGIC (Debounce)
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (query.trim()) {
        onSearch(query, searchType);
      }
    }, 600); // Waits 600ms after you stop typing

    return () => clearTimeout(delayDebounceFn);
  }, [query, searchType]);

  return (
    <div 
      ref={barRef} 
      className="w-full max-w-3xl mx-auto relative z-10 opacity-0"
    >
      <div className="flex flex-col sm:flex-row gap-0 shadow-[0_0_25px_rgba(16,185,129,0.2)] rounded-lg overflow-hidden border border-emerald-800 bg-black">
        
        {/* Dropdown */}
        <div className="relative group min-w-[140px]">
            <select 
              value={searchType} 
              onChange={(e) => setSearchType(e.target.value)}
              className="h-full w-full bg-gray-900 text-cyan-400 px-4 py-4 outline-none font-mono tracking-wider border-r border-gray-800 hover:bg-gray-800 transition cursor-pointer appearance-none text-center font-bold"
            >
              <option value="name">NAME</option>
              <option value="ingredient">INGREDIENT</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-emerald-500 text-xs">
                ▼
            </div>
        </div>

        {/* Dynamic Input */}
        <div className="relative flex-grow">
          <input 
            type="text" 
            placeholder={searchType === 'name' ? "Try 'Rice', 'Pasta', 'Steak'..." : "Try 'Chicken', 'Garlic'..."}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-black text-white px-6 py-4 outline-none placeholder-gray-600 font-sans text-lg border-none focus:bg-gray-900/50 transition-colors"
          />
          {/* Animated Scanning Line */}
          <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-50 animate-pulse"></div>
        </div>
      </div>
      
      {/* Helper Text */}
      <div className="text-right mt-2 text-xs font-mono text-emerald-600/60">
        STATUS: {query ? "SCANNING DATABASE..." : "AWAITING INPUT"}
      </div>
    </div>
  );
};

export default SearchBar;