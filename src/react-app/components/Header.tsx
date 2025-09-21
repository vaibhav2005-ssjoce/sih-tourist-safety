import { useState } from "react";
import { Search, Globe, User, LogOut, ChevronDown } from "lucide-react";
import { logout as authLogout } from "@getmocha/users-service/react"; // optional if you keep external logout

type UserType = {
  id: string;
  name: string;
  email?: string;
  google_user_data?: {
    name?: string;
    picture?: string;
  };
};

type HeaderProps = {
  user?: UserType;
  logout?: () => Promise<void>; // optional if you want to pass logout function
};

export default function Header({ user, logout }: HeaderProps) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [language, setLanguage] = useState("EN");

  const handleLogout = async () => {
    if (logout) await logout();
    else await authLogout?.();
    setIsProfileOpen(false);
  };

  return (
    <header className="bg-slate-800 border-b border-slate-700 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Search */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search tourists, alerts, cases..."
              className="w-full pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center space-x-4">
          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => setLanguage(language === "EN" ? "ES" : "EN")}
              className="flex items-center space-x-2 px-3 py-2 bg-slate-700 rounded-lg text-slate-300 hover:text-white hover:bg-slate-600 transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium">{language}</span>
            </button>
          </div>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center space-x-3 px-3 py-2 bg-slate-700 rounded-lg text-slate-300 hover:text-white hover:bg-slate-600 transition-colors"
            >
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                {user?.google_user_data?.picture ? (
                  <img
                    src={user.google_user_data.picture}
                    alt="Profile"
                    className="w-8 h-8 rounded-full"
                  />
                ) : (
                  <User className="w-4 h-4 text-white" />
                )}
              </div>
              <div className="text-left">
                <div className="text-sm font-medium">
                  {user?.google_user_data?.name || "Officer"}
                </div>
                <div className="text-xs text-slate-400">Safety Authority</div>
              </div>
              <ChevronDown className="w-4 h-4" />
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-slate-700 rounded-lg shadow-lg border border-slate-600 z-50">
                <div className="py-2">
                  <div className="px-4 py-2 border-b border-slate-600">
                    <div className="text-sm font-medium text-white">
                      {user?.google_user_data?.name}
                    </div>
                    <div className="text-xs text-slate-400">{user?.email}</div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-600 transition-colors"
                  >
                    <LogOut className="w-4 h-4 mr-3" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
