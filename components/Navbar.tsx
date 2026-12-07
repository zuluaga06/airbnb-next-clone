'use client';

import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex-shrink-0">
            <div className="text-2xl font-bold text-red-500">airbnb</div>
          </Link>

          <div className="hidden md:flex flex-1 mx-8 justify-center">
            <div className="text-sm text-gray-700">Anywhere • Any week • Add guests</div>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden md:inline text-sm font-medium text-gray-700 hover:bg-gray-100 px-4 py-2 rounded-full">
              Become a host
            </button>
            <button className="text-gray-700 hover:bg-gray-100 p-2 rounded-full">
              🌐
            </button>
            <button className="border border-gray-300 rounded-full px-4 py-2 text-sm text-gray-700 hover:shadow-md">
              👤 Account
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
