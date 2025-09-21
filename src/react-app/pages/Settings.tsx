import { useState } from "react";
import { Save, Bell, Shield, Map, Database, RefreshCw } from "lucide-react";

export default function Settings() {
  const [settings, setSettings] = useState({
    notifications: {
      alertsEnabled: true,
      emergencyEnabled: true,
      emailNotifications: false,
      soundEnabled: true,
    },
    security: {
      sessionTimeout: 30,
      requireTwoFactor: false,
      logApiCalls: true,
    },
    monitoring: {
      refreshInterval: 30,
      geoFenceRadius: 1000,
      riskThreshold: 70,
    },
    display: {
      language: "en",
      darkMode: true,
      autoRefresh: true,
    }
  });

  const handleSave = () => {
    // Save settings
    console.log("Saving settings:", settings);
  };

  const updateSetting = (category: string, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [key]: value
      }
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Settings</h1>
          <p className="text-slate-400 mt-1">
            Configure system preferences and security options
          </p>
        </div>
        <button 
          onClick={handleSave}
          className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-medium transition-colors"
        >
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Notifications */}
        <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
          <div className="flex items-center mb-4">
            <Bell className="w-5 h-5 text-blue-400 mr-3" />
            <h3 className="text-lg font-semibold text-white">Notifications</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-slate-300">Alert Notifications</label>
              <input
                type="checkbox"
                checked={settings.notifications.alertsEnabled}
                onChange={(e) => updateSetting('notifications', 'alertsEnabled', e.target.checked)}
                className="w-4 h-4 text-blue-600 bg-slate-700 border-slate-600 rounded focus:ring-blue-500"
              />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-slate-300">Emergency Alerts</label>
              <input
                type="checkbox"
                checked={settings.notifications.emergencyEnabled}
                onChange={(e) => updateSetting('notifications', 'emergencyEnabled', e.target.checked)}
                className="w-4 h-4 text-blue-600 bg-slate-700 border-slate-600 rounded focus:ring-blue-500"
              />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-slate-300">Email Notifications</label>
              <input
                type="checkbox"
                checked={settings.notifications.emailNotifications}
                onChange={(e) => updateSetting('notifications', 'emailNotifications', e.target.checked)}
                className="w-4 h-4 text-blue-600 bg-slate-700 border-slate-600 rounded focus:ring-blue-500"
              />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-slate-300">Sound Alerts</label>
              <input
                type="checkbox"
                checked={settings.notifications.soundEnabled}
                onChange={(e) => updateSetting('notifications', 'soundEnabled', e.target.checked)}
                className="w-4 h-4 text-blue-600 bg-slate-700 border-slate-600 rounded focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Security */}
        <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
          <div className="flex items-center mb-4">
            <Shield className="w-5 h-5 text-green-400 mr-3" />
            <h3 className="text-lg font-semibold text-white">Security</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-slate-300 mb-2">Session Timeout (minutes)</label>
              <input
                type="number"
                value={settings.security.sessionTimeout}
                onChange={(e) => updateSetting('security', 'sessionTimeout', parseInt(e.target.value))}
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-slate-300">Require Two-Factor Auth</label>
              <input
                type="checkbox"
                checked={settings.security.requireTwoFactor}
                onChange={(e) => updateSetting('security', 'requireTwoFactor', e.target.checked)}
                className="w-4 h-4 text-blue-600 bg-slate-700 border-slate-600 rounded focus:ring-blue-500"
              />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-slate-300">Log API Calls</label>
              <input
                type="checkbox"
                checked={settings.security.logApiCalls}
                onChange={(e) => updateSetting('security', 'logApiCalls', e.target.checked)}
                className="w-4 h-4 text-blue-600 bg-slate-700 border-slate-600 rounded focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Monitoring */}
        <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
          <div className="flex items-center mb-4">
            <Map className="w-5 h-5 text-yellow-400 mr-3" />
            <h3 className="text-lg font-semibold text-white">Monitoring</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-slate-300 mb-2">Refresh Interval (seconds)</label>
              <input
                type="number"
                value={settings.monitoring.refreshInterval}
                onChange={(e) => updateSetting('monitoring', 'refreshInterval', parseInt(e.target.value))}
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-slate-300 mb-2">Geo-fence Radius (meters)</label>
              <input
                type="number"
                value={settings.monitoring.geoFenceRadius}
                onChange={(e) => updateSetting('monitoring', 'geoFenceRadius', parseInt(e.target.value))}
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-slate-300 mb-2">Risk Score Threshold</label>
              <input
                type="number"
                value={settings.monitoring.riskThreshold}
                onChange={(e) => updateSetting('monitoring', 'riskThreshold', parseInt(e.target.value))}
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Display */}
        <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
          <div className="flex items-center mb-4">
            <RefreshCw className="w-5 h-5 text-purple-400 mr-3" />
            <h3 className="text-lg font-semibold text-white">Display</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-slate-300 mb-2">Language</label>
              <select
                value={settings.display.language}
                onChange={(e) => updateSetting('display', 'language', e.target.value)}
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="en">English</option>
                <option value="es">Español</option>
                <option value="fr">Français</option>
                <option value="de">Deutsch</option>
              </select>
            </div>
            <div className="flex items-center justify-between">
              <label className="text-slate-300">Dark Mode</label>
              <input
                type="checkbox"
                checked={settings.display.darkMode}
                onChange={(e) => updateSetting('display', 'darkMode', e.target.checked)}
                className="w-4 h-4 text-blue-600 bg-slate-700 border-slate-600 rounded focus:ring-blue-500"
              />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-slate-300">Auto Refresh Data</label>
              <input
                type="checkbox"
                checked={settings.display.autoRefresh}
                onChange={(e) => updateSetting('display', 'autoRefresh', e.target.checked)}
                className="w-4 h-4 text-blue-600 bg-slate-700 border-slate-600 rounded focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* System Information */}
      <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
        <div className="flex items-center mb-4">
          <Database className="w-5 h-5 text-slate-400 mr-3" />
          <h3 className="text-lg font-semibold text-white">System Information</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-slate-400 text-sm">Version</p>
            <p className="text-white font-medium">Nexus Safety v1.0.0</p>
          </div>
          <div>
            <p className="text-slate-400 text-sm">Database Status</p>
            <p className="text-green-400 font-medium">Connected</p>
          </div>
          <div>
            <p className="text-slate-400 text-sm">Last Updated</p>
            <p className="text-white font-medium">2 minutes ago</p>
          </div>
        </div>
      </div>
    </div>
  );
}
