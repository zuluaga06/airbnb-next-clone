'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import GalleryCarousel from '@/components/GalleryCarousel';
import HostInfo from '@/components/HostInfo';
import AmenitiesGrid from '@/components/AmenitiesGrid';
import BookingCard from '@/components/BookingCard';
import { mockProperties } from '@/lib/data';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function RoomDetailPage({ params }: PageProps) {
  const [property, setProperty] = useState<typeof mockProperties[0] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [id, setId] = useState<string | null>(null);

  useEffect(() => {
    params.then((resolvedParams) => {
      setId(resolvedParams.id);
    });
  }, [params]);

  useEffect(() => {
    if (!id) return;

    const timer = setTimeout(() => {
      const found = mockProperties.find((p) => p.id === id);
      if (found) {
        setProperty(found);
      } else {
        setNotFound(true);
      }
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <div className="animate-pulse">
            <div className="h-96 bg-gray-200 rounded-lg mb-6" />
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-4" />
            <div className="h-4 bg-gray-200 rounded w-1/4" />
          </div>
        </div>
      </div>
    );
  }

  if (notFound || !property) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Alojamiento no encontrado
          </h1>
          <p className="text-gray-600 mb-6">
            Lo sentimos, el alojamiento que buscas no existe.
          </p>
          <Link
            href="/"
            className="inline-block bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  const galleryImages = [
    property.image,
    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1512917774080-9b274b90c5c0?w=800&h=600&fit=crop',
  ];

  const amenities = [
    { icon: '🏊', name: 'Piscina' },
    { icon: '📶', name: 'WiFi gratis' },
    { icon: '🍳', name: 'Cocina completa' },
    { icon: '🌳', name: 'Jardín' },
    { icon: '🚗', name: 'Estacionamiento' },
    { icon: '❄️', name: 'Aire acondicionado' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Link href="/" className="text-red-500 hover:text-red-600 text-sm mb-4 inline-block">
          ← Volver
        </Link>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <GalleryCarousel images={galleryImages} />

            <div className="mt-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {property.title}
              </h1>
              <div className="flex items-center gap-4 text-gray-600 mb-6">
                <span>{property.location}</span>
                <div className="flex items-center gap-1">
                  <span className="text-yellow-400">★</span>
                  <span className="font-medium">{property.rating}</span>
                  <span>({property.reviews} reseñas)</span>
                </div>
              </div>

              <div className="border-b border-gray-200 py-6">
                <p className="text-gray-700 leading-relaxed">
                  Disfruta de esta magnífica propiedad en {property.location}.
                  Ubicada en la zona residencial, está cerca de los lugares de
                  interés. Ofrece comodidades modernas y un ambiente acogedor para
                  tus vacaciones.
                </p>
              </div>

              <HostInfo hostName="María García" yearsHosting={3} />
              <AmenitiesGrid amenities={amenities} />
            </div>
          </div>

          <div className="lg:col-span-1">
            <BookingCard price={property.price} />
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200 mt-12 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-600 text-sm">
          <p>Esta es una demostración. Los pagos no están implementados.</p>
        </div>
      </div>
    </div>
  );
}
