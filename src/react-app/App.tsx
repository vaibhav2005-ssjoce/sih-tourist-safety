import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@getmocha/users-service/react";
import DashboardLayout from "@/react-app/components/DashboardLayout";
import Dashboard from "@/react-app/pages/Dashboard";
import Tourists from "@/react-app/pages/Tourists";
import Alerts from "@/react-app/pages/Alerts";
import EmergencyCases from "@/react-app/pages/EmergencyCases";
import MapView from "@/react-app/pages/MapView";
import Analytics from "@/react-app/pages/Analytics";
import Settings from "@/react-app/pages/Settings";
import AuthCallback from "@/react-app/pages/AuthCallback";
import Login from "@/react-app/pages/Login";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="tourists" element={<Tourists />} />
            <Route path="alerts" element={<Alerts />} />
            <Route path="emergency-cases" element={<EmergencyCases />} />
            <Route path="map" element={<MapView />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}
