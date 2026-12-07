'use client';

import { useState } from 'react';

interface BookingCardProps {
  price: number;
}

export default function BookingCard({ price }: BookingCardProps) {
  const [guests, setGuests] = useState(1);
  const nights = 7;
  const totalPrice = price * nights;

  const handleGuestsChange = (value: number) => {
    if (value >= 1 && value <= 16) {
      setGuests(value);
    }
  };

  return (
    <div className="border border-gray-300 rounded-lg p-6 shadow-sm sticky top-20">
      <div className="mb-6">
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-2xl font-bold text-gray-900">${price}</span>
          <span className="text-sm text-gray-600">por noche</span>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Huéspedes
          </label>
          <div className="flex items-center gap-4">
            <button
              onClick={() => handleGuestsChange(guests - 1)}
              className="w-8 h-8 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-100 disabled:opacity-50"
              disabled={guests === 1}
            >
              −
            </button>
            <span className="text-lg font-medium w-8 text-center">{guests}</span>
            <button
              onClick={() => handleGuestsChange(guests + 1)}
              className="w-8 h-8 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-100 disabled:opacity-50"
              disabled={guests === 16}
            >
              +
            </button>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">${price} × {nights} noches</span>
            <span className="font-medium">${price * nights}</span>
          </div>
        </div>

        <div className="flex justify-between font-semibold text-gray-900 pt-2 border-t border-gray-200">
          <span>Total</span>
          <span>${totalPrice}</span>
        </div>
      </div>

      <button className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-lg transition-colors">
        Elige una habitación
      </button>
    </div>
  );
}
