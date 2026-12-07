'use client';

interface Amenity {
  icon: string;
  name: string;
}

interface AmenitiesGridProps {
  amenities: Amenity[];
}

export default function AmenitiesGrid({ amenities }: AmenitiesGridProps) {
  return (
    <div className="border-b border-gray-200 py-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Comodidades</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {amenities.map((amenity, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <span className="text-2xl">{amenity.icon}</span>
            <span className="text-gray-700 text-sm">{amenity.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
