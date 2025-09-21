import { BarChart3, TrendingUp, Users, AlertTriangle, Calendar, Download } from "lucide-react";
import AnalyticsCharts from "@/react-app/components/AnalyticsCharts";

export default function Analytics() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Analytics</h1>
          <p className="text-slate-400 mt-1">
            Tourist safety trends and performance metrics
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <select className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 3 months</option>
            <option>Last year</option>
          </select>
          <button className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white text-sm transition-colors">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Total Tourists</p>
              <p className="text-2xl font-bold text-white mt-1">2,847</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
                <span className="text-green-400 text-sm font-medium">+12%</span>
                <span className="text-slate-400 text-sm ml-1">vs last week</span>
              </div>
            </div>
            <div className="p-3 bg-blue-500/10 rounded-lg">
              <Users className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Safety Score</p>
              <p className="text-2xl font-bold text-white mt-1">94.2%</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
                <span className="text-green-400 text-sm font-medium">+2.1%</span>
                <span className="text-slate-400 text-sm ml-1">vs last week</span>
              </div>
            </div>
            <div className="p-3 bg-green-500/10 rounded-lg">
              <BarChart3 className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Average Response Time</p>
              <p className="text-2xl font-bold text-white mt-1">4.2min</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
                <span className="text-green-400 text-sm font-medium">-15%</span>
                <span className="text-slate-400 text-sm ml-1">faster</span>
              </div>
            </div>
            <div className="p-3 bg-yellow-500/10 rounded-lg">
              <Calendar className="w-6 h-6 text-yellow-400" />
            </div>
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Critical Incidents</p>
              <p className="text-2xl font-bold text-white mt-1">7</p>
              <div className="flex items-center mt-2">
                <span className="text-red-400 text-sm font-medium">-3</span>
                <span className="text-slate-400 text-sm ml-1">vs last week</span>
              </div>
            </div>
            <div className="p-3 bg-red-500/10 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-red-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tourist Inflow Chart */}
        <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Tourist Inflow Trends</h3>
            <select className="bg-slate-700 border border-slate-600 rounded px-3 py-1 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Daily</option>
              <option>Weekly</option>
              <option>Monthly</option>
            </select>
          </div>
          <AnalyticsCharts chartType="inflow" />
        </div>

        {/* Alerts Over Time */}
        <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Alerts Over Time</h3>
            <select className="bg-slate-700 border border-slate-600 rounded px-3 py-1 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
          <AnalyticsCharts chartType="alerts" />
        </div>
      </div>

      {/* Zone Distribution Chart */}
      <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-white">Safety Zone Distribution</h3>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm text-slate-400">Safe Zones</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span className="text-sm text-slate-400">Caution Zones</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-sm text-slate-400">Danger Zones</span>
            </div>
          </div>
        </div>
        <AnalyticsCharts chartType="zones" />
      </div>

      {/* Most Common Unsafe Zones */}
      <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-6">Most Common Unsafe Zones</h3>
        <div className="space-y-4">
          {[
            { zone: "Downtown Market Area", incidents: 23, risk: "High" },
            { zone: "Beach Front District", incidents: 18, risk: "Medium" },
            { zone: "Old Town Square", incidents: 15, risk: "Medium" },
            { zone: "Industrial Zone East", incidents: 12, risk: "High" },
            { zone: "Port Area", incidents: 8, risk: "Critical" }
          ].map((zone, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="text-lg font-semibold text-slate-400">#{index + 1}</div>
                <div>
                  <p className="text-white font-medium">{zone.zone}</p>
                  <p className="text-slate-400 text-sm">{zone.incidents} incidents reported</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <span className={`px-3 py-1 text-xs rounded-full ${
                  zone.risk === 'Critical' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                  zone.risk === 'High' ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' :
                  'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
                }`}>
                  {zone.risk} Risk
                </span>
                <div className="text-2xl font-bold text-white">{zone.incidents}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
