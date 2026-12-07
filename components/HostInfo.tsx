'use client';

interface HostInfoProps {
  hostName: string;
  yearsHosting: number;
}

export default function HostInfo({ hostName, yearsHosting }: HostInfoProps) {
  return (
    <div className="border-b border-gray-200 py-6">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
          {hostName.charAt(0)}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{hostName}</h3>
          <p className="text-sm text-gray-600">
            Anfitrión · {yearsHosting} año{yearsHosting !== 1 ? 's' : ''} alojando
          </p>
        </div>
      </div>
    </div>
  );
}
