"use client";

import { motion } from "motion/react";
import { Copy, Heart, Trash2, Check } from "lucide-react";
import { Quote } from "../types";
import { useQuotes } from "../context/QuoteContext";
import { useState } from "react";

interface QuoteCardProps {
  quote: Quote;
  index: number;
}

export function QuoteCard({ quote, index }: QuoteCardProps) {
  const { toggleFavorite } = useQuotes();
  const [deleteMessage, setDeleteMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(`"${quote.text}" — ${quote.author}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDeleteClick = () => {
    setDeleteMessage("Only the website owner can delete this post");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group bg-white dark:bg-white/5 rounded-4xl p-8 shadow-[0_2px_20px_-8px_rgba(0,0,0,0.05)] dark:shadow-none border border-zinc-100 dark:border-white/10 dark:backdrop-blur-md hover:border-zinc-300 dark:hover:bg-white/10 dark:hover:border-white/20 transition-all flex flex-col h-full relative overflow-hidden"
    >
      <div className="mb-6 flex items-start justify-between">
        <div className="px-3 py-1 bg-zinc-100 dark:bg-indigo-500/10 text-zinc-600 dark:text-indigo-300 text-[10px] font-bold rounded-full border border-zinc-200 dark:border-indigo-500/20 tracking-wider uppercase italic">
          {quote.category}
        </div>

        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
          <button
            onClick={handleCopy}
            className="text-zinc-500 dark:text-slate-500 hover:text-zinc-900 dark:hover:text-indigo-400 transition-colors"
            title="Copy to clipboard"
          >
            {copied ? (
              <Check className="w-5 h-5 text-emerald-500" />
            ) : (
              <Copy className="w-5 h-5" />
            )}
          </button>
          <button
            onClick={() => toggleFavorite(quote.id)}
            className={`transition-colors ${
              quote.isFavorite
                ? "text-pink-500"
                : "text-zinc-500 dark:text-slate-500 hover:text-pink-500"
            }`}
            title={
              quote.isFavorite ? "Remove from favorites" : "Add to favorites"
            }
          >
            <Heart
              className={`w-5 h-5 ${quote.isFavorite ? "fill-current" : ""}`}
            />
          </button>
        </div>
      </div>

      <blockquote className="flex-1 text-xl md:text-2xl font-medium text-zinc-800 dark:text-slate-100 leading-relaxed mb-6 font-serif italic block">
        "{quote.text}"
      </blockquote>

      <div className="flex items-center justify-between mt-auto pt-2">
        <div className="flex items-center gap-3">
          <div className="w-6 h-px bg-zinc-300 dark:bg-slate-600"></div>
          <span className="text-sm text-zinc-700 dark:text-slate-400 font-semibold">
            {quote.author}
          </span>
        </div>

        <button
          onClick={() => handleDeleteClick()}
          className="p-1 rounded-full text-zinc-400 hover:text-rose-500 dark:text-slate-500 dark:hover:text-rose-500 transition-colors opacity-0 group-hover:opacity-100"
          title="Delete quote"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {deleteMessage && (
        <div className="mt-3 text-xs text-red-500/50 font-semibold">
          {deleteMessage}
        </div>
      )}
    </motion.div>
  );
}
