import { useState, useEffect } from "react";
import { AlertTriangle, Clock, User, MapPin, X } from "lucide-react";
import { Alert } from "@/shared/types";

interface AlertsPanelProps {
  className?: string;
}

const alertTypeIcons = {
  geo_fence_breach: MapPin,
  sos_button: AlertTriangle,
  missing_tourist: User,
  medical_emergency: AlertTriangle,
};

const severityColors = {
  low: "text-blue-400 bg-blue-500/10",
  medium: "text-yellow-400 bg-yellow-500/10",
  high: "text-orange-400 bg-orange-500/10",
  critical: "text-red-400 bg-red-500/10",
};

export default function AlertsPanel({ className = "" }: AlertsPanelProps) {
  const [alerts, setAlerts] = useState<(Alert & { tourist_name?: string })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    try {
      const response = await fetch("/api/alerts/recent");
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

  const dismissAlert = async (alertId: number) => {
    // This would update the alert status to 'dismissed'
    // For now, just remove from the UI
    setAlerts(alerts.filter(alert => alert.id !== alertId));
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
      <div className={`bg-slate-800 rounded-xl border border-slate-700 p-6 ${className}`}>
        <h3 className="text-lg font-semibold text-white mb-4">Recent Alerts</h3>
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="h-16 bg-slate-700 rounded-lg"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-slate-800 rounded-xl border border-slate-700 p-6 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Recent Alerts</h3>
        <div className="text-sm text-slate-400">
          {alerts.length} active alerts
        </div>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {alerts.length === 0 ? (
          <div className="text-center py-8">
            <AlertTriangle className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-400">No recent alerts</p>
          </div>
        ) : (
          alerts.map((alert) => {
            const IconComponent = alertTypeIcons[alert.alert_type] || AlertTriangle;
            const severityClass = severityColors[alert.severity];

            return (
              <div
                key={alert.id}
                className="p-4 bg-slate-700/50 rounded-lg border border-slate-600 hover:bg-slate-700 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className={`p-2 rounded-lg ${severityClass}`}>
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2">
                        <p className="text-sm font-medium text-white truncate">
                          {alert.alert_type.replace('_', ' ').toUpperCase()}
                        </p>
                        <span className={`px-2 py-1 text-xs rounded-full ${severityClass}`}>
                          {alert.severity}
                        </span>
                      </div>
                      <p className="text-sm text-slate-300 mt-1">
                        {alert.tourist_name ? `Tourist: ${alert.tourist_name}` : "Unknown tourist"}
                      </p>
                      {alert.description && (
                        <p className="text-xs text-slate-400 mt-1 truncate">
                          {alert.description}
                        </p>
                      )}
                      <div className="flex items-center text-xs text-slate-400 mt-2">
                        <Clock className="w-3 h-3 mr-1" />
                        {getTimeAgo(alert.created_at)}
                        {alert.location_address && (
                          <>
                            <MapPin className="w-3 h-3 ml-3 mr-1" />
                            <span className="truncate">{alert.location_address}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => dismissAlert(alert.id)}
                    className="p-1 text-slate-400 hover:text-white hover:bg-slate-600 rounded transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {alerts.length > 0 && (
        <div className="mt-4 pt-4 border-t border-slate-600">
          <button className="w-full text-sm text-blue-400 hover:text-blue-300 font-medium transition-colors">
            View All Alerts
          </button>
        </div>
      )}
    </div>
  );
}
