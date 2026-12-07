'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import PropertyGrid from '@/components/PropertyGrid';
import SortSelector from '@/components/SortSelector';
import MapPlaceholder from '@/components/MapPlaceholder';
import { mockProperties } from '@/lib/data';

export default function CatalogPage() {
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const sortedProperties = useMemo(() => {
    const sorted = [...mockProperties];
    if (sortOrder === 'asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else {
      sorted.sort((a, b) => b.price - a.price);
    }
    return sorted;
  }, [sortOrder]);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="bg-white px-4 sm:px-6 lg:px-8 py-6 border-b border-gray-200">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <Link href="/" className="text-red-500 hover:text-red-600 text-sm mb-2 inline-block">
              ← Volver
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">
              Alojamientos en España
            </h1>
            <p className="text-gray-600 mt-1">
              Más de {mockProperties.length} alojamientos disponibles
            </p>
          </div>
          <SortSelector sortOrder={sortOrder} onSortChange={setSortOrder} />
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <PropertyGrid properties={sortedProperties} isLoading={false} />
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-20 h-96">
              <MapPlaceholder />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
