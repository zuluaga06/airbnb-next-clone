'use client';

import { useState, useEffect, useMemo } from 'react';
import Navbar from '@/components/Navbar';
import SearchBar from '@/components/SearchBar';
import CategoryFilters from '@/components/CategoryFilters';
import PropertyGrid from '@/components/PropertyGrid';
import { mockProperties, mockCategories } from '@/lib/data';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>('all');

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const filteredProperties = useMemo(() => {
    return mockProperties.filter((p) => {
      const matchCategory = !activeCategory || activeCategory === 'all' || p.category === activeCategory;
      const matchSearch =
        !searchQuery.trim() ||
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.location.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <SearchBar onSearch={setSearchQuery} />
      <CategoryFilters
        categories={mockCategories}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />
      <PropertyGrid properties={filteredProperties} isLoading={isLoading} />
    </div>
  );
}
