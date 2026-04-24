"use client";

import { useState, useMemo } from 'react';
import { useQuotes } from '../context/QuoteContext';
import { Header } from '../components/Header';
import { QuoteCard } from '../components/QuoteCard';
import { AddQuoteModal } from '../components/AddQuoteModal';
import { Hash, Heart, Library } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function QuoteDashboard() {
  const { quotes, isLoading, dbError } = useQuotes();
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string>('all'); // 'all', 'favorites', or category name

  // Extract unique categories
  const categories = useMemo(() => {
    const cats = new Set(quotes.map(q => q.category));
    return Array.from(cats).sort();
  }, [quotes]);

  // Filter and search quotes
  const filteredQuotes = useMemo(() => {
    return quotes.filter(quote => {
      // Apply Search
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = 
        quote.text.toLowerCase().includes(searchLower) ||
        quote.author.toLowerCase().includes(searchLower) ||
        quote.category.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;

      // Apply Filter
      if (activeFilter === 'all') return true;
      if (activeFilter === 'favorites') return quote.isFavorite;
      
      return quote.category === activeFilter;
    });
  }, [quotes, searchQuery, activeFilter]);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#020617] transition-colors duration-300 flex flex-col font-sans relative w-full">
      {/* Background Mesh Decor */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full pointer-events-none z-0"></div>
      <div className="fixed bottom-[10%] right-[-5%] w-[35%] h-[35%] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none z-0"></div>

      <Header 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
        onAddClick={() => setIsAddModalOpen(true)} 
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-10 relative z-10 flex flex-col">
        {dbError && (
          <div className="mb-6 w-full p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-sm font-medium">
            Database Error: {dbError}
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Sidebar / Filters */}
          <aside className="w-full lg:w-64 shrink-0">
          <div className="sticky top-28 space-y-8">
            <div>
              <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-4">Library</h3>
              <nav className="space-y-1">
                <button
                  onClick={() => setActiveFilter('all')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    activeFilter === 'all' 
                      ? 'bg-zinc-900 text-white dark:bg-white/10 dark:text-white' 
                      : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/5'
                  }`}
                >
                  <Library className="w-4 h-4" />
                  All Quotes
                  <span className="ml-auto opacity-70 text-xs">{quotes.length}</span>
                </button>
                <button
                  onClick={() => setActiveFilter('favorites')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    activeFilter === 'favorites' 
                      ? 'bg-rose-500 text-white dark:bg-white/10 dark:text-white' 
                      : 'text-zinc-600 hover:bg-rose-50 hover:text-rose-600 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/5'
                  }`}
                >
                  <Heart className="w-4 h-4" />
                  Favorites
                  <span className="ml-auto opacity-70 text-xs">
                    {quotes.filter(q => q.isFavorite).length}
                  </span>
                </button>
              </nav>
            </div>

            {categories.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-4">Categories</h3>
                <nav className="space-y-1">
                  {categories.map(category => (
                    <button
                      key={category}
                      onClick={() => setActiveFilter(category)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                        activeFilter === category 
                          ? 'bg-zinc-100 text-zinc-900 font-medium dark:bg-white/10 dark:text-white' 
                          : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/5'
                      }`}
                    >
                      <Hash className="w-4 h-4 opacity-50" />
                      {category}
                      <span className="ml-auto opacity-70 text-xs">
                        {quotes.filter(q => q.category === category).length}
                      </span>
                    </button>
                  ))}
                </nav>
              </div>
            )}
          </div>
        </aside>

        {/* Quotes Grid */}
        <section className="flex-1">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-light text-zinc-900 dark:text-white">
                My <span className="font-bold capitalize">{activeFilter === 'all' ? 'Archive' : activeFilter === 'favorites' ? 'Favorites' : activeFilter}</span>
              </h2>
              <p className="text-zinc-500 dark:text-slate-400 text-sm mt-1">
                {searchQuery 
                  ? `Showing results for "${searchQuery}"` 
                  : "Discover the beauty in every word saved."}
              </p>
            </div>
          </div>

          {isLoading ? (
            <div className="text-center py-20 bg-white/50 dark:bg-white/5 backdrop-blur-md rounded-4xl border border-zinc-100 dark:border-white/10">
              <div className="w-8 h-8 rounded-full border-t-2 border-r-2 border-indigo-500 animate-spin mx-auto mb-4"></div>
              <p className="text-zinc-500 dark:text-slate-400">Loading quotes...</p>
            </div>
          ) : filteredQuotes.length > 0 ? (
            <div className="columns-1 md:columns-2 gap-6 space-y-6">
              <AnimatePresence mode="popLayout">
                {filteredQuotes.map((quote, index) => (
                  <div key={quote.id} className="break-inside-avoid">
                    <QuoteCard quote={quote} index={index} />
                  </div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="text-center py-20 bg-white/50 dark:bg-white/5 backdrop-blur-md rounded-4xl border border-zinc-100 dark:border-white/10">
              <p className="text-zinc-500 dark:text-slate-400">
                {searchQuery 
                  ? "No quotes found matching your search." 
                  : "No quotes in this category yet."}
              </p>
            </div>
          )}
        </section>
        </div>
      </main>

      <AddQuoteModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
    </div>
  );
}
