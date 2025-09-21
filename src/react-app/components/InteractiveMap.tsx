import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapPin, Users, AlertTriangle } from "lucide-react";

// Fix for default markers in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface Tourist {
  id: number;
  name: string;
  lat: number;
  lng: number;
  status: 'safe' | 'caution' | 'danger';
  riskScore: number;
}

interface GeoFence {
  id: number;
  name: string;
  coordinates: [number, number][];
  type: 'safe' | 'caution' | 'danger';
}

const mockTourists: Tourist[] = [
  { id: 1, name: "John Smith", lat: 40.7128, lng: -74.0060, status: 'safe', riskScore: 2 },
  { id: 2, name: "Maria Garcia", lat: 40.7589, lng: -73.9851, status: 'caution', riskScore: 5 },
  { id: 3, name: "David Chen", lat: 40.7282, lng: -73.7949, status: 'safe', riskScore: 1 },
  { id: 4, name: "Sarah Johnson", lat: 40.6892, lng: -74.0445, status: 'danger', riskScore: 8 },
  { id: 5, name: "Ahmed Hassan", lat: 40.7505, lng: -73.9934, status: 'safe', riskScore: 3 },
];

const mockGeoFences: GeoFence[] = [
  {
    id: 1,
    name: "Safe Zone - Tourist District",
    type: 'safe',
    coordinates: [
      [40.7505, -73.9934],
      [40.7589, -73.9851],
      [40.7614, -73.9776],
      [40.7540, -73.9840],
    ]
  },
  {
    id: 2,
    name: "Caution Zone - Construction Area",
    type: 'caution',
    coordinates: [
      [40.7282, -73.7949],
      [40.7320, -73.7890],
      [40.7350, -73.7920],
      [40.7310, -73.7980],
    ]
  },
];

export default function InteractiveMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Initialize map
    const map = L.map(mapRef.current).setView([40.7128, -74.0060], 11);
    mapInstanceRef.current = map;

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    // Create custom icons
    const safeIcon = L.divIcon({
      className: 'custom-marker safe-marker',
      html: '<div class="w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-lg"></div>',
      iconSize: [16, 16],
      iconAnchor: [8, 8],
    });

    const cautionIcon = L.divIcon({
      className: 'custom-marker caution-marker',
      html: '<div class="w-4 h-4 bg-yellow-500 rounded-full border-2 border-white shadow-lg"></div>',
      iconSize: [16, 16],
      iconAnchor: [8, 8],
    });

    const dangerIcon = L.divIcon({
      className: 'custom-marker danger-marker',
      html: '<div class="w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-lg animate-pulse"></div>',
      iconSize: [16, 16],
      iconAnchor: [8, 8],
    });

    // Add tourist markers
    mockTourists.forEach(tourist => {
      let icon = safeIcon;
      if (tourist.status === 'caution') icon = cautionIcon;
      if (tourist.status === 'danger') icon = dangerIcon;

      L.marker([tourist.lat, tourist.lng], { icon })
        .addTo(map)
        .bindPopup(`
          <div class="p-3 min-w-[200px]">
            <h3 class="font-semibold text-gray-900 mb-2">${tourist.name}</h3>
            <div class="space-y-1 text-sm text-gray-600">
              <p><strong>Status:</strong> <span class="capitalize ${
                tourist.status === 'safe' ? 'text-green-600' :
                tourist.status === 'caution' ? 'text-yellow-600' : 'text-red-600'
              }">${tourist.status}</span></p>
              <p><strong>Risk Score:</strong> ${tourist.riskScore}/10</p>
              <p><strong>Location:</strong> ${tourist.lat.toFixed(4)}, ${tourist.lng.toFixed(4)}</p>
            </div>
            <div class="mt-3 flex space-x-2">
              <button class="px-3 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600">
                View Details
              </button>
              <button class="px-3 py-1 bg-gray-500 text-white text-xs rounded hover:bg-gray-600">
                Contact
              </button>
            </div>
          </div>
        `);
    });

    // Add geo-fences
    mockGeoFences.forEach(fence => {
      let color = '#10B981'; // green
      if (fence.type === 'caution') color = '#F59E0B'; // yellow
      if (fence.type === 'danger') color = '#EF4444'; // red

      L.polygon(fence.coordinates, {
        color: color,
        fillColor: color,
        fillOpacity: 0.2,
        weight: 2,
      }).addTo(map).bindPopup(`
        <div class="p-2">
          <h4 class="font-medium">${fence.name}</h4>
          <p class="text-sm text-gray-600 capitalize">${fence.type} Zone</p>
        </div>
      `);
    });

    // Cleanup function
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Live Tourist Map</h3>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-sm text-slate-400">Safe</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span className="text-sm text-slate-400">Caution</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-sm text-slate-400">Danger</span>
          </div>
        </div>
      </div>
      
      <div 
        ref={mapRef} 
        className="rounded-lg h-96 w-full bg-slate-700"
        style={{ minHeight: '400px' }}
      />
      
      {/* Map Controls */}
      <div className="flex flex-wrap gap-3 mt-4">
        <button className="flex items-center px-3 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white text-sm transition-colors">
          <Users className="w-4 h-4 mr-2" />
          Show All Tourists
        </button>
        <button className="flex items-center px-3 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-white text-sm transition-colors">
          <MapPin className="w-4 h-4 mr-2" />
          Toggle Geo-fences
        </button>
        <button className="flex items-center px-3 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-white text-sm transition-colors">
          <AlertTriangle className="w-4 h-4 mr-2" />
          Alerts Only
        </button>
      </div>
    </div>
  );
}
