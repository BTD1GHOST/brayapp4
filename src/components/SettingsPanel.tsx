import { useState } from "react";
import { clearSession, exportData, clearAllData } from "../utils/storage";

interface SettingsPanelProps {
  darkMode: boolean;
  onToggleDark: () => void;
  onLogout: () => void;
}



export default function SettingsPanel({ darkMode, onToggleDark, onLogout }: SettingsPanelProps) {
  const [showConfirmClear, setShowConfirmClear] = useState(false);
  const [exported, setExported] = useState(false);


  const dm = darkMode;

  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mbflower-backup-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setExported(true);
    setTimeout(() => setExported(false), 3000);
  };

  const handleClearData = () => {
    clearAllData();
    clearSession();
    window.location.reload();
  };

  const handleLogout = () => {
    clearSession();
    onLogout();
  };

  return (
    <div className={`pb-24 md:pb-8 ${dm ? "text-white" : "text-gray-900"}`}>
      <div className="px-4 pt-6 pb-4">
        <h1 className="text-2xl font-bold">⚙️ Settings</h1>
        <p className={`text-sm ${dm ? "text-gray-400" : "text-gray-500"}`}>App preferences and data management</p>
      </div>

      <div className="px-4 space-y-4">
        {/* Appearance */}
        <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl overflow-hidden shadow-sm`}>
          <div className={`px-4 py-2.5 ${dm ? "bg-gray-700/50" : "bg-gray-50"}`}>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">Appearance</span>
          </div>
          <div className="flex items-center justify-between px-4 py-3.5">
            <div className="flex items-center gap-3">
              <span className="text-xl">{dm ? "🌙" : "☀️"}</span>
              <div>
                <div className="text-sm font-medium">{dm ? "Dark Mode" : "Light Mode"}</div>
                <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>Toggle app theme</div>
              </div>
            </div>
            <button onClick={onToggleDark}
              className={`w-12 h-6 rounded-full transition-all duration-300 ${dm ? "bg-violet-600" : "bg-gray-200"} relative`}>
              <div className={`w-5 h-5 rounded-full bg-white shadow absolute top-0.5 transition-transform duration-300 ${dm ? "translate-x-6" : "translate-x-0.5"}`} />
            </button>
          </div>
        </div>

        {/* Data & Privacy */}
        <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl overflow-hidden shadow-sm`}>
          <div className={`px-4 py-2.5 ${dm ? "bg-gray-700/50" : "bg-gray-50"}`}>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">Data & Privacy</span>
          </div>
          <div className="px-4 py-3.5 border-b border-gray-100/10">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xl">🔐</span>
              <div>
                <div className="text-sm font-medium">Data Encryption</div>
                <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>Your data is encrypted and stored locally</div>
              </div>
            </div>
            <div className={`flex items-center gap-2 text-xs ${dm ? "text-green-400" : "text-green-600"}`}>
              <span>✓</span>
              <span>All data stays on your device - no cloud sync</span>
            </div>
          </div>
          <button onClick={handleExport}
            className={`w-full flex items-center gap-3 px-4 py-3.5 text-left border-b ${dm ? "border-gray-700" : "border-gray-50"} active:bg-gray-50 transition-colors`}>
            <span className="text-xl">📤</span>
            <div className="flex-1">
              <div className="text-sm font-medium">{exported ? "✓ Exported!" : "Export My Data"}</div>
              <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>Download a backup of all your data</div>
            </div>
            <span className={`text-xs ${dm ? "text-gray-400" : "text-gray-400"}`}>→</span>
          </button>
          <div className="px-4 py-3.5">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xl">🗑️</span>
              <div>
                <div className="text-sm font-medium text-red-500">Clear All Data</div>
                <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>Permanently delete all wellness data</div>
              </div>
            </div>
            {!showConfirmClear ? (
              <button onClick={() => setShowConfirmClear(true)}
                className="w-full py-2 border border-red-300 text-red-500 rounded-xl text-sm font-medium">
                Clear Data
              </button>
            ) : (
              <div>
                <p className="text-xs text-red-500 mb-2">⚠️ This action cannot be undone. All data will be permanently deleted.</p>
                <div className="flex gap-2">
                  <button onClick={handleClearData} className="flex-1 bg-red-500 text-white rounded-xl py-2 text-sm font-medium">Yes, Delete</button>
                  <button onClick={() => setShowConfirmClear(false)} className={`flex-1 ${dm ? "bg-gray-700 text-gray-300" : "bg-gray-100 text-gray-600"} rounded-xl py-2 text-sm font-medium`}>Cancel</button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Notifications */}
        <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl overflow-hidden shadow-sm`}>
          <div className={`px-4 py-2.5 ${dm ? "bg-gray-700/50" : "bg-gray-50"}`}>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">Notifications</span>
          </div>
          <div className="px-4 py-3.5">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xl">🔔</span>
              <div className="flex-1">
                <div className="text-sm font-medium">Wellness Reminders</div>
                <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>Water, meals, workouts & devotionals</div>
              </div>
            </div>
            <button
              onClick={() => {
                if ("Notification" in window) {
                  Notification.requestPermission().then(perm => {
                    if (perm === "granted") {
                      new Notification("MbFlower Wellness 🌸", {
                        body: "Reminders enabled! We'll keep you on track.",
                        icon: "/icon-512.png"
                      });
                    }
                  });
                } else {
                  alert("Notifications not supported in this browser. For iOS, add this app to your home screen for push notifications.");
                }
              }}
              className="w-full py-2 bg-violet-600 text-white rounded-xl text-sm font-medium"
            >
              🔔 Enable Notifications
            </button>
            <p className={`text-xs ${dm ? "text-gray-500" : "text-gray-400"} mt-2 text-center`}>iOS: Add to Home Screen for best experience</p>
          </div>
        </div>

        {/* App Info */}
        <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl overflow-hidden shadow-sm`}>
          <div className={`px-4 py-2.5 ${dm ? "bg-gray-700/50" : "bg-gray-50"}`}>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">About</span>
          </div>
          {[
            { icon: "🌸", label: "App Name", value: "MbFlower Wellness" },
            { icon: "📱", label: "Version", value: "1.0.0" },
            { icon: "💾", label: "Storage", value: "Local (Offline)" },
            { icon: "🔒", label: "Security", value: "Password Protected" },
          ].map((item, i) => (
            <div key={i} className={`flex items-center justify-between px-4 py-3 border-b ${dm ? "border-gray-700" : "border-gray-50"} last:border-0`}>
              <div className="flex items-center gap-3">
                <span>{item.icon}</span>
                <span className={`text-sm ${dm ? "text-gray-300" : "text-gray-600"}`}>{item.label}</span>
              </div>
              <span className={`text-sm font-medium ${dm ? "text-gray-400" : "text-gray-500"}`}>{item.value}</span>
            </div>
          ))}
        </div>

        {/* Features Overview */}
        <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl overflow-hidden shadow-sm`}>
          <div className={`px-4 py-2.5 ${dm ? "bg-gray-700/50" : "bg-gray-50"}`}>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">Features</span>
          </div>
          <div className="px-4 py-3">
            <div className="grid grid-cols-2 gap-2">
              {[
                "⚖️ Weight Tracking", "🥗 Calorie Counter", "💧 Water Tracker", "🍽️ 700+ Recipes",
                "💪 Workout Library", "📋 Exercise Logging", "📖 KJV Bible", "✝️ Daily Devotionals",
                "🙏 Prayer Journal", "✅ Habit Tracker", "📔 Personal Journal", "🎯 Goal Setting",
                "✏️ Task Manager", "💬 Quote Generator", "📊 Progress Charts", "🌙 Dark Mode"
              ].map((feature, i) => (
                <div key={i} className={`flex items-center gap-2 text-xs ${dm ? "text-gray-300" : "text-gray-700"}`}>
                  <span className="text-green-500">✓</span>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Logout */}
        <button onClick={handleLogout}
          className="w-full bg-gray-500 text-white rounded-2xl py-3.5 text-sm font-semibold active:scale-95 transition-transform">
          🔒 Lock App
        </button>

        <div className={`text-center text-xs ${dm ? "text-gray-500" : "text-gray-400"} pb-4`}>
          <p>Made with 🌸 for your complete wellness journey</p>
          <p className="mt-1">Your data never leaves your device</p>
        </div>
      </div>
    </div>
  );
}
