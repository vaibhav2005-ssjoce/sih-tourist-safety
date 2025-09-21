import { NavLink } from "react-router-dom"; // fixed import for react-router-dom
import {
  Home,
  Users,
  MapPin,
  AlertTriangle,
  Map,
  BarChart3,
  Settings,
  Shield
} from "lucide-react";

type SidebarProps = {
  user?: {
    id: string;
    name: string;
    email?: string;
  };
};

const navigation = [
  { name: "Dashboard", href: "/", icon: Home },
  { name: "Tourists", href: "/tourists", icon: Users },
  { name: "Geo-fencing Alerts", href: "/alerts", icon: MapPin },
  { name: "Emergency Cases", href: "/emergency-cases", icon: AlertTriangle },
  { name: "Map View", href: "/map", icon: Map },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar({ user }: SidebarProps) {
  return (
    <div className="flex flex-col w-64 bg-slate-800 border-r border-slate-700">
      {/* Logo */}
      <div className="flex items-center px-6 py-4 border-b border-slate-700">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-600 rounded-lg">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Nexus Safety</h1>
            <p className="text-xs text-slate-400">Tourist Monitoring</p>
            {/* Optional user greeting */}
            {user && (
              <p className="text-xs text-blue-300 mt-1">
                Welcome, {user.name}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            end={item.href === "/"}
            className={({ isActive }) =>
              `flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-700 hover:text-white"
              }`
            }
          >
            <item.icon className="w-5 h-5 mr-3" />
            {item.name}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-slate-700">
        <div className="text-xs text-slate-400 text-center">
          Nexus Safety v1.0
        </div>
      </div>
    </div>
  );
}
