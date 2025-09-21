import { useState, useEffect } from "react";
import { Phone, Clock, MapPin, User, AlertTriangle, Plus } from "lucide-react";
import { EmergencyCase } from "@/shared/types";

const caseTypeLabels = {
  medical: "Medical Emergency",
  missing_person: "Missing Person",
  accident: "Accident",
  crime: "Crime",
  natural_disaster: "Natural Disaster",
};

const priorityColors = {
  low: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  medium: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  high: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  critical: "bg-red-500/10 text-red-400 border-red-500/20",
};

const statusColors = {
  active: "bg-red-500/10 text-red-400 border-red-500/20",
  dispatched: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  resolved: "bg-green-500/10 text-green-400 border-green-500/20",
};

export default function EmergencyCases() {
  const [cases, setCases] = useState<(EmergencyCase & { tourist_name?: string })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCases();
  }, []);

  const fetchCases = async () => {
    try {
      const response = await fetch("/api/emergency-cases");
      if (response.ok) {
        const data = await response.json();
        setCases(data);
      }
    } catch (error) {
      console.error("Error fetching emergency cases:", error);
    } finally {
      setLoading(false);
    }
  };

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return "Just now";
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-white">Emergency Cases</h1>
        <div className="animate-pulse space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-32 bg-slate-800 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Emergency Cases</h1>
          <p className="text-slate-400 mt-1">
            Active emergency situations requiring immediate attention
          </p>
        </div>
        <button className="flex items-center px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-white font-medium transition-colors">
          <Plus className="w-4 h-4 mr-2" />
          Create Case
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-red-500/10 rounded-lg p-4 border border-red-500/20">
          <div className="text-2xl font-bold text-red-400">
            {cases.filter(c => c.status === 'active').length}
          </div>
          <div className="text-sm text-red-300">Active Cases</div>
        </div>
        <div className="bg-yellow-500/10 rounded-lg p-4 border border-yellow-500/20">
          <div className="text-2xl font-bold text-yellow-400">
            {cases.filter(c => c.status === 'dispatched').length}
          </div>
          <div className="text-sm text-yellow-300">Dispatched</div>
        </div>
        <div className="bg-red-500/10 rounded-lg p-4 border border-red-500/20">
          <div className="text-2xl font-bold text-red-400">
            {cases.filter(c => c.priority === 'critical').length}
          </div>
          <div className="text-sm text-red-300">Critical Priority</div>
        </div>
        <div className="bg-green-500/10 rounded-lg p-4 border border-green-500/20">
          <div className="text-2xl font-bold text-green-400">
            {cases.filter(c => c.status === 'resolved').length}
          </div>
          <div className="text-sm text-green-300">Resolved Today</div>
        </div>
      </div>

      {/* Emergency Cases */}
      <div className="space-y-4">
        {cases.length === 0 ? (
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-12 text-center">
            <AlertTriangle className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400 text-lg">No active emergency cases</p>
            <p className="text-slate-500 text-sm mt-2">
              All tourists are currently safe
            </p>
          </div>
        ) : (
          cases.map((emergencyCase) => (
            <div
              key={emergencyCase.id}
              className="bg-slate-800 rounded-xl border border-slate-700 p-6 hover:bg-slate-700/30 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-lg ${priorityColors[emergencyCase.priority]}`}>
                    <AlertTriangle className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-3 mb-3">
                      <h3 className="text-lg font-semibold text-white">
                        {caseTypeLabels[emergencyCase.case_type as keyof typeof caseTypeLabels]}
                      </h3>
                      <span className={`px-2 py-1 text-xs rounded-full border ${priorityColors[emergencyCase.priority]}`}>
                        {emergencyCase.priority.toUpperCase()} PRIORITY
                      </span>
                      <span className={`px-2 py-1 text-xs rounded-full border ${statusColors[emergencyCase.status as keyof typeof statusColors]}`}>
                        {emergencyCase.status.toUpperCase()}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        {emergencyCase.tourist_name && (
                          <div className="flex items-center text-sm text-slate-300">
                            <User className="w-4 h-4 mr-2 text-slate-400" />
                            Tourist: {emergencyCase.tourist_name}
                          </div>
                        )}
                        
                        {emergencyCase.last_known_location_address && (
                          <div className="flex items-center text-sm text-slate-300">
                            <MapPin className="w-4 h-4 mr-2 text-slate-400" />
                            Last known: {emergencyCase.last_known_location_address}
                          </div>
                        )}
                        
                        <div className="flex items-center text-sm text-slate-400">
                          <Clock className="w-4 h-4 mr-2" />
                          Reported {getTimeAgo(emergencyCase.created_at)}
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        {emergencyCase.assigned_officer_id && (
                          <div className="text-sm text-slate-300">
                            <span className="text-slate-400">Assigned Officer:</span> {emergencyCase.assigned_officer_id}
                          </div>
                        )}
                        
                        {emergencyCase.medical_info && (
                          <div className="text-sm text-slate-300">
                            <span className="text-slate-400">Medical Info:</span> {emergencyCase.medical_info}
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {emergencyCase.description && (
                      <div className="mt-3 p-3 bg-slate-700/50 rounded-lg">
                        <p className="text-sm text-slate-300">
                          {emergencyCase.description}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex flex-col space-y-2 ml-4">
                  {emergencyCase.status === 'active' && (
                    <>
                      <button className="flex items-center px-3 py-2 bg-blue-600 hover:bg-blue-700 rounded text-white text-sm transition-colors whitespace-nowrap">
                        <Phone className="w-4 h-4 mr-2" />
                        Dispatch Police
                      </button>
                      <button className="flex items-center px-3 py-2 bg-red-600 hover:bg-red-700 rounded text-white text-sm transition-colors whitespace-nowrap">
                        <AlertTriangle className="w-4 h-4 mr-2" />
                        Notify Hospital
                      </button>
                    </>
                  )}
                  {emergencyCase.status === 'dispatched' && (
                    <button className="px-3 py-2 bg-green-600 hover:bg-green-700 rounded text-white text-sm transition-colors">
                      Mark Resolved
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
