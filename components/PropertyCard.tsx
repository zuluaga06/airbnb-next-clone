'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Property } from '@/types/property';

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Link href={`/rooms/${property.id}`}>
      <div className="cursor-pointer group">
        <div className="relative overflow-hidden rounded-lg bg-gray-200 aspect-square mb-3">
          <Image
            src={property.image}
            alt={property.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          {property.badge && (
            <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full text-xs font-semibold text-gray-800 shadow-md">
              {property.badge}
            </div>
          )}
        </div>

        <div className="space-y-1">
          <h3 className="font-semibold text-gray-900 truncate">{property.title}</h3>
          <p className="text-sm text-gray-600">{property.location}</p>
          <p className="text-sm font-semibold text-gray-900 mt-2">
            ${property.price}
            <span className="text-xs font-normal text-gray-600"> por noche</span>
          </p>

          <div className="flex items-center gap-1 text-sm">
            <span className="text-yellow-400">★</span>
            <span className="font-medium">{property.rating}</span>
            <span className="text-gray-500">({property.reviews})</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
