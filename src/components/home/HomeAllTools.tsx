'use client';

import { useState, useCallback } from 'react';
import { AllTools } from '@/components/home/AllTools';
import { Hero } from '@/components/home/Hero';

/**
 * Thin client wrapper that owns the search state and passes it down.
 * This way the rest of the homepage stays a Server Component (SSR/SEO-friendly).
 */
export function HomeAllTools() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      const section = document.getElementById('all-tools');
      if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return <AllTools searchQuery={searchQuery} />;
}
