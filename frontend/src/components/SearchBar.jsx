import React from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({ searchQuery, setSearchQuery, onSearch }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch();
  };

  const handleClear = () => {
    setSearchQuery('');
    onSearch('');
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur opacity-25 group-focus-within:opacity-40 transition-opacity" />
        <div className="relative flex items-center bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden focus-within:border-indigo-500/50 transition-all duration-300">
          <Search className="w-5 h-5 text-slate-400 ml-4 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search study materials by subject (e.g. Physics, Data Structures)..."
            className="w-full bg-transparent border-0 py-4 px-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-0 text-sm md:text-base"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={handleClear}
              className="p-1 mr-2 text-slate-400 hover:text-slate-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
          <button
            type="submit"
            className="mr-2 px-5 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-sm font-semibold rounded-xl transition-all shadow-md active:scale-95"
          >
            Search
          </button>
        </div>
      </div>
    </form>
  );
}
