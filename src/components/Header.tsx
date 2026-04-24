"use client";

import { Moon, Plus, Sun, Search } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onAddClick: () => void;
}

export function Header({ searchQuery, setSearchQuery, onAddClick }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-30 w-full bg-white/80 dark:bg-white/5 backdrop-blur-2xl border-b border-zinc-200/50 dark:border-white/5 transition-colors">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="shrink-0 flex items-center gap-3">
          <div className="w-8 h-8 bg-zinc-900 dark:bg-indigo-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl leading-none">
              Q
            </span>
          </div>
          <span className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white hidden sm:block">
            QuoteSpace
          </span>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-xl mx-auto">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-zinc-400 group-focus-within:text-zinc-600 dark:group-focus-within:text-zinc-300 transition-colors" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search your archive..."
              className="block w-full pl-11 pr-4 py-2.5 bg-zinc-100 dark:bg-white/5 border-transparent dark:border dark:border-white/10 rounded-full text-sm placeholder-zinc-500 dark:placeholder-slate-400 focus:border-zinc-300 dark:focus:border-indigo-500 focus:bg-white dark:focus:bg-white/10 focus:ring-0 transition-all outline-none text-zinc-900 dark:text-slate-200 backdrop-blur-sm"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2.5 text-zinc-500 hover:bg-zinc-100 dark:text-slate-400 dark:hover:bg-white/10 rounded-full transition-colors"
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          
          <button
            onClick={onAddClick}
            className="hidden sm:flex items-center gap-2 px-6 py-2.5 bg-zinc-900 hover:bg-zinc-800 dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white font-semibold rounded-full dark:shadow-lg dark:shadow-indigo-600/20 transition-all text-sm"
          >
            <Plus className="w-4 h-4" />
            Add Quote
          </button>
          
          {/* Mobile add button */}
          <button
            onClick={onAddClick}
            className="sm:hidden p-2.5 bg-zinc-900 hover:bg-zinc-800 dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white rounded-full dark:shadow-lg dark:shadow-indigo-600/20 transition-all"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
