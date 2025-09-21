import { Users, Shield, AlertTriangle } from "lucide-react";
import InteractiveMap from "@/react-app/components/InteractiveMap";

export default function MapView() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Interactive Map</h1>
          <p className="text-slate-400 mt-1">
            Real-time tourist locations and geo-fence monitoring
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-sm text-slate-400">Safe Zone</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span className="text-sm text-slate-400">Caution Zone</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-sm text-slate-400">Danger Zone</span>
          </div>
        </div>
      </div>

      {/* Map Controls */}
      <div className="flex flex-wrap gap-4">
        <button className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white text-sm transition-colors">
          <Users className="w-4 h-4 mr-2" />
          Show All Tourists
        </button>
        <button className="flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-white text-sm transition-colors">
          <Shield className="w-4 h-4 mr-2" />
          Toggle Geo-fences
        </button>
        <button className="flex items-center px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-white text-sm transition-colors">
          <AlertTriangle className="w-4 h-4 mr-2" />
          Show Alerts Only
        </button>
      </div>

      {/* Map Container */}
      <div className="mb-6">
        <InteractiveMap />
      </div>

      {/* Map Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-blue-500/10 rounded-lg p-4 border border-blue-500/20">
          <div className="text-2xl font-bold text-blue-400">247</div>
          <div className="text-sm text-blue-300">Active Markers</div>
        </div>
        <div className="bg-green-500/10 rounded-lg p-4 border border-green-500/20">
          <div className="text-2xl font-bold text-green-400">8</div>
          <div className="text-sm text-green-300">Safe Zones</div>
        </div>
        <div className="bg-red-500/10 rounded-lg p-4 border border-red-500/20">
          <div className="text-2xl font-bold text-red-400">3</div>
          <div className="text-sm text-red-300">Danger Zones</div>
        </div>
        <div className="bg-yellow-500/10 rounded-lg p-4 border border-yellow-500/20">
          <div className="text-2xl font-bold text-yellow-400">5</div>
          <div className="text-sm text-yellow-300">Active Alerts</div>
        </div>
      </div>
    </div>
  );
}
