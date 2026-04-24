"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Quote } from '../types';

interface QuoteContextType {
  quotes: Quote[];
  isLoading: boolean;
  dbError: string | null;
  addQuote: (quote: Omit<Quote, 'id' | 'createdAt' | 'isFavorite'>) => Promise<void>;
  deleteQuote: (id: string) => Promise<void>;
  toggleFavorite: (id: string) => Promise<void>;
  clearQuotes: () => Promise<void>;
}

const QuoteContext = createContext<QuoteContextType | undefined>(undefined);

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [dbError, setDbError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/quotes')
      .then(async res => {
        const contentType = res.headers.get('content-type');
        if (contentType && contentType.includes('text/html')) {
          throw new Error('API endpoint returned HTML. The server might be restarting or running in SPA-only mode.');
        }
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error || 'Failed to fetch quotes');
        }
        return res.json();
      })
      .then(data => {
        if (Array.isArray(data)) {
          setQuotes(data);
          setDbError(null);
        }
      })
      .catch(err => {
        console.error(err);
        setDbError(err.message);
      })
      .finally(() => setIsLoading(false));
  }, []);

  const addQuote = async (quoteData: Omit<Quote, 'id' | 'createdAt' | 'isFavorite'>) => {
    try {
      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(quoteData),
      });
      const contentType = res.headers.get('content-type');
      if (contentType && contentType.includes('text/html')) {
        throw new Error('API endpoint returned HTML. The server might be restarting or running in SPA-only mode.');
      }
      if (res.ok) {
        const newQuote = await res.json();
        setQuotes(prev => [newQuote, ...prev]);
        setDbError(null);
      } else {
        const data = await res.json().catch(() => ({}));
        setDbError(data.error || 'Failed to add quote');
      }
    } catch (err: any) {
      console.error(err);
      setDbError(err.message);
    }
  };

  const deleteQuote = async (id: string) => {
    // Optimistic update
    const previousQuotes = [...quotes];
    setQuotes(prev => prev.filter(q => q.id !== id));
    
    try {
      const res = await fetch(`/api/quotes/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        setQuotes(previousQuotes);
        const data = await res.json().catch(() => ({}));
        setDbError(data.error || 'Failed to delete quote');
      } else {
         setDbError(null);
      }
    } catch (err: any) {
      console.error(err);
      setQuotes(previousQuotes);
      setDbError(err.message);
    }
  };

  const toggleFavorite = async (id: string) => {
    // Optimistic update
    const previousQuotes = [...quotes];
    setQuotes(prev => prev.map(q => q.id === id ? { ...q, isFavorite: !q.isFavorite } : q));

    try {
      const res = await fetch(`/api/quotes/${id}/favorite`, { method: 'PATCH' });
      if (!res.ok) {
        setQuotes(previousQuotes);
        const data = await res.json().catch(() => ({}));
        setDbError(data.error || 'Failed to toggle favorite');
      } else {
         setDbError(null);
      }
    } catch (err: any) {
      console.error(err);
      setQuotes(previousQuotes);
      setDbError(err.message);
    }
  };

  const clearQuotes = async () => {
    const previousQuotes = [...quotes];
    setQuotes([]);
    try {
      const res = await fetch('/api/quotes', { method: 'DELETE' });
      if (!res.ok) {
        setQuotes(previousQuotes);
        const data = await res.json().catch(() => ({}));
        setDbError(data.error || 'Failed to clear quotes');
      } else {
        setDbError(null);
      }
    } catch (err: any) {
      console.error(err);
      setQuotes(previousQuotes);
      setDbError(err.message);
    }
  };

  return (
    <QuoteContext.Provider value={{ quotes, isLoading, dbError, addQuote, deleteQuote, toggleFavorite, clearQuotes }}>
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuotes() {
  const context = useContext(QuoteContext);
  if (context === undefined) {
    throw new Error('useQuotes must be used within a QuoteProvider');
  }
  return context;
}
