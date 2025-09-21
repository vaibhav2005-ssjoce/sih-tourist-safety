import { useState, useEffect } from "react";
import { Users, AlertTriangle, Phone, Shield } from "lucide-react";
import StatCard from "@/react-app/components/StatCard";
import AlertsPanel from "@/react-app/components/AlertsPanel";
import InteractiveMap from "@/react-app/components/InteractiveMap";
import { DashboardStats } from "@/shared/types";

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    activeTourists: 0,
    alertsToday: 0,
    emergencyCalls: 0,
    safeZones: 0,
    unsafeZones: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await fetch("/api/dashboard/stats");
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (error) {
      console.error("Error fetching dashboard stats:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <div className="text-sm text-slate-400">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="h-32 bg-slate-800 rounded-xl"></div>
            </div>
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
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-slate-400 mt-1">
            Real-time tourist safety monitoring overview
          </p>
        </div>
        <div className="text-sm text-slate-400">
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Active Tourists"
          value={stats.activeTourists.toLocaleString()}
          icon={Users}
          color="blue"
          trend={{ value: 12, isPositive: true }}
        />
        <StatCard
          title="Alerts Today"
          value={stats.alertsToday}
          icon={AlertTriangle}
          color="yellow"
          trend={{ value: 8, isPositive: false }}
        />
        <StatCard
          title="Emergency Calls"
          value={stats.emergencyCalls}
          icon={Phone}
          color="red"
          trend={{ value: 3, isPositive: false }}
        />
        <StatCard
          title="Safe Zones"
          value={stats.safeZones}
          icon={Shield}
          color="green"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Interactive Map */}
        <div className="lg:col-span-2">
          <InteractiveMap />
        </div>

        {/* Alerts Panel */}
        <AlertsPanel />
      </div>

      {/* Quick Actions */}
      <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors">
            <div className="text-center">
              <Users className="w-6 h-6 text-white mx-auto mb-2" />
              <p className="text-white font-medium">Add Tourist</p>
            </div>
          </button>
          <button className="p-4 bg-red-600 hover:bg-red-700 rounded-lg transition-colors">
            <div className="text-center">
              <AlertTriangle className="w-6 h-6 text-white mx-auto mb-2" />
              <p className="text-white font-medium">Create Alert</p>
            </div>
          </button>
          <button className="p-4 bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors">
            <div className="text-center">
              <Phone className="w-6 h-6 text-white mx-auto mb-2" />
              <p className="text-white font-medium">Emergency Response</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
