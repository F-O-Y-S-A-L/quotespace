"use client";

import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import React, { useState } from 'react';
import { useQuotes } from '../context/QuoteContext';

interface AddQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddQuoteModal({ isOpen, onClose }: AddQuoteModalProps) {
  const { addQuote } = useQuotes();
  const [text, setText] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || !author.trim() || !category.trim()) return;
    
    setIsSubmitting(true);
    await addQuote({ text, author, category });
    setIsSubmitting(false);

    setText('');
    setAuthor('');
    setCategory('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg z-50 p-4"
          >
            <div className="bg-white dark:bg-[#020617]/95 dark:backdrop-blur-3xl rounded-4xl shadow-2xl border border-zinc-200 dark:border-white/10 p-6 md:p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-light text-zinc-900 dark:text-white">Add a New <span className="font-bold">Quote</span></h2>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-white/10 text-zinc-500 dark:text-slate-400 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="text" className="block text-sm font-medium text-zinc-700 dark:text-slate-300 mb-1">
                    Quote Text
                  </label>
                  <textarea
                    id="text"
                    required
                    rows={4}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Enter the quote here..."
                    className="w-full px-4 py-3 bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-xl focus:ring-2 focus:ring-indigo-500/50 dark:focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none text-zinc-900 dark:text-slate-200 dark:placeholder-slate-500"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="author" className="block text-sm font-medium text-zinc-700 dark:text-slate-300 mb-1">
                      Author
                    </label>
                    <input
                      id="author"
                      type="text"
                      required
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      placeholder="e.g. Maya Angelou"
                      className="w-full px-4 py-3 bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-xl focus:ring-2 focus:ring-indigo-500/50 dark:focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-zinc-900 dark:text-slate-200 dark:placeholder-slate-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="category" className="block text-sm font-medium text-zinc-700 dark:text-slate-300 mb-1">
                      Category
                    </label>
                    <input
                      id="category"
                      type="text"
                      required
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      placeholder="e.g. Inspiration"
                      className="w-full px-4 py-3 bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-xl focus:ring-2 focus:ring-indigo-500/50 dark:focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-zinc-900 dark:text-slate-200 dark:placeholder-slate-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-4 bg-zinc-900 dark:bg-indigo-600 hover:bg-zinc-800 dark:hover:bg-indigo-500 text-white font-semibold rounded-full dark:shadow-lg dark:shadow-indigo-600/20 transition-all mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Saving...' : 'Save Quote'}
                </button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
