import { useState, useEffect } from "react";
import { Search, Filter, Plus, MapPin, Phone, User } from "lucide-react";
import { Tourist } from "@/shared/types";

const statusColors = {
  safe: "bg-green-500/10 text-green-400 border-green-500/20",
  alert: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  emergency: "bg-red-500/10 text-red-400 border-red-500/20",
};

const riskScoreColors = (score: number) => {
  if (score <= 30) return "text-green-400";
  if (score <= 60) return "text-yellow-400";
  if (score <= 80) return "text-orange-400";
  return "text-red-400";
};

export default function Tourists() {
  const [tourists, setTourists] = useState<Tourist[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  useEffect(() => {
    fetchTourists();
  }, []);

  const fetchTourists = async () => {
    try {
      const response = await fetch("/api/tourists");
      if (response.ok) {
        const data = await response.json();
        setTourists(data);
      }
    } catch (error) {
      console.error("Error fetching tourists:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredTourists = tourists.filter((tourist) => {
    const matchesSearch = tourist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tourist.nationality?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tourist.blockchain_id?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || tourist.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">Tourist Management</h1>
        </div>
        <div className="animate-pulse space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-20 bg-slate-800 rounded-lg"></div>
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
          <h1 className="text-2xl font-bold text-white">Tourist Management</h1>
          <p className="text-slate-400 mt-1">
            Monitor and manage all registered tourists
          </p>
        </div>
        <button className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-medium transition-colors">
          <Plus className="w-4 h-4 mr-2" />
          Add Tourist
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, nationality, or blockchain ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="safe">Safe</option>
              <option value="alert">Alert</option>
              <option value="emergency">Emergency</option>
            </select>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
          <div className="text-2xl font-bold text-white">{tourists.length}</div>
          <div className="text-sm text-slate-400">Total Tourists</div>
        </div>
        <div className="bg-green-500/10 rounded-lg p-4 border border-green-500/20">
          <div className="text-2xl font-bold text-green-400">
            {tourists.filter(t => t.status === 'safe').length}
          </div>
          <div className="text-sm text-green-300">Safe</div>
        </div>
        <div className="bg-yellow-500/10 rounded-lg p-4 border border-yellow-500/20">
          <div className="text-2xl font-bold text-yellow-400">
            {tourists.filter(t => t.status === 'alert').length}
          </div>
          <div className="text-sm text-yellow-300">Alert</div>
        </div>
        <div className="bg-red-500/10 rounded-lg p-4 border border-red-500/20">
          <div className="text-2xl font-bold text-red-400">
            {tourists.filter(t => t.status === 'emergency').length}
          </div>
          <div className="text-sm text-red-300">Emergency</div>
        </div>
      </div>

      {/* Tourist Table */}
      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-700/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Tourist
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Blockchain ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Risk Score
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Emergency Contact
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {filteredTourists.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <User className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                    <p className="text-slate-400">No tourists found</p>
                  </td>
                </tr>
              ) : (
                filteredTourists.map((tourist) => (
                  <tr key={tourist.id} className="hover:bg-slate-700/30 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-white">{tourist.name}</div>
                        <div className="text-sm text-slate-400">{tourist.nationality || "Unknown"}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-slate-300 font-mono">
                        {tourist.blockchain_id || "Not assigned"}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center text-sm text-slate-300">
                        <MapPin className="w-4 h-4 mr-2 text-slate-400" />
                        {tourist.current_location_address || "Unknown location"}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className={`text-sm font-medium ${riskScoreColors(tourist.risk_score)}`}>
                        {tourist.risk_score}/100
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-xs rounded-full border ${statusColors[tourist.status as keyof typeof statusColors]}`}>
                        {tourist.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {tourist.emergency_contact_name ? (
                        <div>
                          <div className="text-sm text-white">{tourist.emergency_contact_name}</div>
                          <div className="flex items-center text-sm text-slate-400">
                            <Phone className="w-3 h-3 mr-1" />
                            {tourist.emergency_contact_phone}
                          </div>
                        </div>
                      ) : (
                        <span className="text-sm text-slate-500">No contact</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
