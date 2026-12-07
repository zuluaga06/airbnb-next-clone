'use client';

export default function MapPlaceholder() {
  return (
    <div className="bg-gray-200 rounded-lg overflow-hidden">
      <svg
        className="w-full h-full"
        viewBox="0 0 400 500"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect fill="#e5e7eb" width="400" height="500" />

        <circle cx="100" cy="150" r="4" fill="#ef4444" />
        <circle cx="200" cy="200" r="4" fill="#ef4444" />
        <circle cx="300" cy="280" r="4" fill="#ef4444" />
        <circle cx="150" cy="350" r="4" fill="#ef4444" />

        <text x="10" y="30" fontSize="14" fontWeight="bold" fill="#1f2937">
          Mapa de ubicaciones
        </text>

        <text x="100" y="165" fontSize="11" fill="#374151">
          € 429
        </text>
        <text x="195" y="215" fontSize="11" fill="#374151">
          € 344
        </text>
        <text x="295" y="295" fontSize="11" fill="#374151">
          € 220
        </text>
        <text x="145" y="365" fontSize="11" fill="#374151">
          € 159
        </text>

        <line x1="20" y1="460" x2="380" y2="460" stroke="#d1d5db" strokeWidth="1" />
        <text x="20" y="485" fontSize="12" fill="#6b7280">
          Mapa simulado - Sin integración real
        </text>
      </svg>
    </div>
  );
}
