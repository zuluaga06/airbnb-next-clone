'use client';

import { Category } from '@/types/property';

interface CategoryFiltersProps {
  categories: Category[];
  activeCategory: string | null;
  onSelectCategory: (categoryId: string) => void;
}

export default function CategoryFilters({
  categories,
  activeCategory,
  onSelectCategory,
}: CategoryFiltersProps) {
  return (
    <div className="bg-white px-4 sm:px-6 lg:px-8 py-4 border-b border-gray-200">
      <div className="max-w-7xl mx-auto">
        <div className="flex gap-6 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onSelectCategory(category.id)}
              className={`flex flex-col items-center gap-2 pb-3 whitespace-nowrap transition-colors ${
                activeCategory === category.id
                  ? 'text-black border-b-2 border-black'
                  : 'text-gray-500 hover:text-black'
              }`}
            >
              <span className="text-2xl">{category.icon}</span>
              <span className="text-xs font-medium">{category.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
