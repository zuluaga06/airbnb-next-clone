'use client';

import { useState, useEffect, useMemo } from 'react';
import Navbar from '@/components/Navbar';
import SearchBar from '@/components/SearchBar';
import CategoryFilters from '@/components/CategoryFilters';
import PropertyGrid from '@/components/PropertyGrid';
import { Property, Category } from '@/types/property';

const mockProperties: Property[] = [
  {
    id: '1',
    title: 'Villa en Candeleda',
    location: 'Candeleda, España',
    price: 429,
    rating: 4.77,
    reviews: 24,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
    category: 'entire-home',
    badge: undefined,
  },
  {
    id: '2',
    title: 'Vivienda en Cáceres',
    location: 'Cáceres, España',
    price: 344,
    rating: 5.0,
    reviews: 18,
    image: 'https://images.unsplash.com/photo-1570129477492-45c003cc1955?w=400&h=300&fit=crop',
    category: 'entire-home',
    badge: 'Recomendado',
  },
  {
    id: '3',
    title: 'Casa Rústica con Piscina',
    location: 'Toledo, España',
    price: 350,
    rating: 4.9,
    reviews: 32,
    image: 'https://images.unsplash.com/photo-1512917774080-9b274b90c5c0?w=400&h=300&fit=crop',
    category: 'entire-home',
  },
  {
    id: '4',
    title: 'Apartamento en Madrid',
    location: 'Madrid, España',
    price: 199,
    rating: 4.6,
    reviews: 48,
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop',
    category: 'apartment',
  },
  {
    id: '5',
    title: 'Loft Moderno Barcelona',
    location: 'Barcelona, España',
    price: 275,
    rating: 4.85,
    reviews: 56,
    image: 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=400&h=300&fit=crop',
    category: 'apartment',
  },
  {
    id: '6',
    title: 'Casa en la Montaña',
    location: 'Asturias, España',
    price: 189,
    rating: 4.72,
    reviews: 41,
    image: 'https://images.unsplash.com/photo-1540932239986-310128078ceb?w=400&h=300&fit=crop',
    category: 'entire-home',
  },
  {
    id: '7',
    title: 'Hotel Boutique Sevilla',
    location: 'Sevilla, España',
    price: 220,
    rating: 4.8,
    reviews: 72,
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop',
    category: 'hotel',
    badge: 'Hotel destacado',
  },
  {
    id: '8',
    title: 'Cabaña Eco en la Naturaleza',
    location: 'Granada, España',
    price: 159,
    rating: 4.65,
    reviews: 25,
    image: 'https://images.unsplash.com/photo-1587224633127-7c65e68e1fa7?w=400&h=300&fit=crop',
    category: 'entire-home',
  },
];

const mockCategories: Category[] = [
  { id: 'all', name: 'Todo', icon: '🏠' },
  { id: 'entire-home', name: 'Alojamientos', icon: '🏘️' },
  { id: 'experiences', name: 'Experiencias', icon: '✨' },
];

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
