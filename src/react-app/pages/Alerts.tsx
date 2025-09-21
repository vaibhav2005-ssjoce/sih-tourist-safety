import { useState, useEffect } from "react";
import { AlertTriangle, Clock, MapPin, User, Filter, Search } from "lucide-react";
import { Alert } from "@/shared/types";

const alertTypeLabels = {
  geo_fence_breach: "Geo-fence Breach",
  sos_button: "SOS Button",
  missing_tourist: "Missing Tourist",
  medical_emergency: "Medical Emergency",
};

const severityColors = {
  low: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  medium: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  high: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  critical: "bg-red-500/10 text-red-400 border-red-500/20",
};

const statusColors = {
  open: "bg-red-500/10 text-red-400 border-red-500/20",
  resolved: "bg-green-500/10 text-green-400 border-green-500/20",
  dismissed: "bg-slate-500/10 text-slate-400 border-slate-500/20",
};

export default function Alerts() {
  const [alerts, setAlerts] = useState<(Alert & { tourist_name?: string })[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [severityFilter, setSeverityFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    try {
      const response = await fetch("/api/alerts");
      if (response.ok) {
        const data = await response.json();
        setAlerts(data);
      }
    } catch (error) {
      console.error("Error fetching alerts:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredAlerts = alerts.filter((alert) => {
    const matchesSearch = alert.tourist_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.alert_type.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeverity = severityFilter === "all" || alert.severity === severityFilter;
    const matchesStatus = statusFilter === "all" || alert.status === statusFilter;
    return matchesSearch && matchesSeverity && matchesStatus;
  });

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
        <h1 className="text-2xl font-bold text-white">Geo-fencing Alerts</h1>
        <div className="animate-pulse space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-24 bg-slate-800 rounded-lg"></div>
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
          <h1 className="text-2xl font-bold text-white">Geo-fencing Alerts</h1>
          <p className="text-slate-400 mt-1">
            Monitor all safety alerts and incidents
          </p>
        </div>
        <button className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-white font-medium transition-colors">
          Create Alert
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search alerts by tourist, type, or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Severity</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Status</option>
            <option value="open">Open</option>
            <option value="resolved">Resolved</option>
            <option value="dismissed">Dismissed</option>
          </select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
          <div className="text-2xl font-bold text-white">{alerts.length}</div>
          <div className="text-sm text-slate-400">Total Alerts</div>
        </div>
        <div className="bg-red-500/10 rounded-lg p-4 border border-red-500/20">
          <div className="text-2xl font-bold text-red-400">
            {alerts.filter(a => a.status === 'open').length}
          </div>
          <div className="text-sm text-red-300">Open</div>
        </div>
        <div className="bg-orange-500/10 rounded-lg p-4 border border-orange-500/20">
          <div className="text-2xl font-bold text-orange-400">
            {alerts.filter(a => a.severity === 'critical').length}
          </div>
          <div className="text-sm text-orange-300">Critical</div>
        </div>
        <div className="bg-green-500/10 rounded-lg p-4 border border-green-500/20">
          <div className="text-2xl font-bold text-green-400">
            {alerts.filter(a => a.status === 'resolved').length}
          </div>
          <div className="text-sm text-green-300">Resolved</div>
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.length === 0 ? (
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-12 text-center">
            <AlertTriangle className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400 text-lg">No alerts found</p>
            <p className="text-slate-500 text-sm mt-2">
              Try adjusting your search or filter criteria
            </p>
          </div>
        ) : (
          filteredAlerts.map((alert) => (
            <div
              key={alert.id}
              className="bg-slate-800 rounded-xl border border-slate-700 p-6 hover:bg-slate-700/30 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-lg ${severityColors[alert.severity]}`}>
                    <AlertTriangle className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-white">
                        {alertTypeLabels[alert.alert_type as keyof typeof alertTypeLabels]}
                      </h3>
                      <span className={`px-2 py-1 text-xs rounded-full border ${severityColors[alert.severity]}`}>
                        {alert.severity.toUpperCase()}
                      </span>
                      <span className={`px-2 py-1 text-xs rounded-full border ${statusColors[alert.status as keyof typeof statusColors]}`}>
                        {alert.status.toUpperCase()}
                      </span>
                    </div>
                    
                    <div className="space-y-2">
                      {alert.tourist_name && (
                        <div className="flex items-center text-sm text-slate-300">
                          <User className="w-4 h-4 mr-2 text-slate-400" />
                          Tourist: {alert.tourist_name}
                        </div>
                      )}
                      
                      {alert.location_address && (
                        <div className="flex items-center text-sm text-slate-300">
                          <MapPin className="w-4 h-4 mr-2 text-slate-400" />
                          {alert.location_address}
                        </div>
                      )}
                      
                      <div className="flex items-center text-sm text-slate-400">
                        <Clock className="w-4 h-4 mr-2" />
                        {getTimeAgo(alert.created_at)}
                      </div>
                      
                      {alert.description && (
                        <p className="text-sm text-slate-300 mt-3">
                          {alert.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-2 ml-4">
                  {alert.status === 'open' && (
                    <>
                      <button className="px-3 py-1 bg-green-600 hover:bg-green-700 rounded text-white text-sm transition-colors">
                        Resolve
                      </button>
                      <button className="px-3 py-1 bg-slate-600 hover:bg-slate-700 rounded text-white text-sm transition-colors">
                        Dismiss
                      </button>
                    </>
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
