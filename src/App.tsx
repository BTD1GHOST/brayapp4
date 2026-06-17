import { useState, useEffect } from "react";
import { checkSession, loadData, saveData } from "./utils/storage";
import LoginScreen from "./components/LoginScreen";

import Dashboard from "./components/Dashboard";
import WeightModule from "./components/WeightModule";
import NutritionModule from "./components/NutritionModule";
import FitnessModule from "./components/FitnessModule";
import BibleModule from "./components/BibleModule";
import MindsetModule from "./components/MindsetModule";
import SettingsPanel from "./components/SettingsPanel";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if already logged in this session
    const sessionActive = checkSession();
    if (sessionActive) {
      setIsAuthenticated(true);
    }
    // Load dark mode preference
    const dm = loadData<boolean>("dark_mode", false);
    setDarkMode(dm);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveTab("dashboard");
    setShowSettings(false);
  };

  const toggleDarkMode = () => {
    const newDm = !darkMode;
    setDarkMode(newDm);
    saveData("dark_mode", newDm);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-900 via-purple-800 to-indigo-900">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">🌸</div>
          <div className="text-white text-lg font-semibold">MbFlower Wellness</div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  const dm = darkMode;

  return (
    <div className={`min-h-screen ${dm ? "bg-gray-950" : "bg-gray-50"} transition-colors duration-300`}>
      {/* Top Header Bar */}
      <div className={`md:hidden sticky top-0 z-50 ${dm ? "bg-gray-900 border-gray-700" : "bg-white/95 border-gray-100"} border-b backdrop-blur-xl`}
        style={{ paddingTop: "env(safe-area-inset-top)" }}>
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌸</span>
            <span className={`font-bold text-sm ${dm ? "text-white" : "text-gray-900"}`}>MbFlower Wellness</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={toggleDarkMode} className={`text-xl p-1.5 rounded-xl ${dm ? "bg-gray-800" : "bg-gray-100"}`}>
              {dm ? "☀️" : "🌙"}
            </button>
            <button onClick={() => setShowSettings(!showSettings)} className={`text-xl p-1.5 rounded-xl ${dm ? "bg-gray-800" : "bg-gray-100"}`}>
              ⚙️
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:block">
        <nav className={`flex items-center gap-1 px-6 py-3 border-b ${dm ? "bg-gray-900 border-gray-700" : "bg-white border-gray-100"} sticky top-0 z-50 shadow-sm`}>
          <div className="flex items-center gap-2 mr-6">
            <span className="text-2xl">🌸</span>
            <span className={`font-bold ${dm ? "text-white" : "text-gray-900"}`}>MbFlower Wellness</span>
          </div>
          {[
            { id: "dashboard", icon: "🏠", label: "Home" },
            { id: "weight", icon: "⚖️", label: "Weight" },
            { id: "nutrition", icon: "🥗", label: "Nutrition" },
            { id: "fitness", icon: "💪", label: "Fitness" },
            { id: "bible", icon: "📖", label: "Bible" },
            { id: "mindset", icon: "🧠", label: "Mindset" },
          ].map(item => (
            <button key={item.id} onClick={() => { setActiveTab(item.id); setShowSettings(false); }}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === item.id && !showSettings ? "bg-violet-100 text-violet-700" : dm ? "text-gray-400 hover:text-white hover:bg-gray-800" : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"}`}>
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
          <div className="ml-auto flex items-center gap-2">
            <button onClick={toggleDarkMode} className={`text-lg p-2 rounded-lg ${dm ? "bg-gray-800 hover:bg-gray-700" : "bg-gray-100 hover:bg-gray-200"} transition-colors`}>
              {dm ? "☀️" : "🌙"}
            </button>
            <button onClick={() => setShowSettings(!showSettings)}
              className={`text-lg p-2 rounded-lg ${showSettings ? "bg-violet-100 text-violet-700" : dm ? "bg-gray-800 hover:bg-gray-700" : "bg-gray-100 hover:bg-gray-200"} transition-colors`}>
              ⚙️
            </button>
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <main className={`max-w-2xl mx-auto ${dm ? "bg-gray-950" : "bg-gray-50"} min-h-screen`}>
        {showSettings ? (
          <SettingsPanel
            darkMode={darkMode}
            onToggleDark={toggleDarkMode}
            onLogout={handleLogout}
          />
        ) : (
          <>
            {activeTab === "dashboard" && <Dashboard darkMode={darkMode} onTabChange={setActiveTab} />}
            {activeTab === "weight" && <WeightModule darkMode={darkMode} />}
            {activeTab === "nutrition" && <NutritionModule darkMode={darkMode} />}
            {activeTab === "fitness" && <FitnessModule darkMode={darkMode} />}
            {activeTab === "bible" && <BibleModule darkMode={darkMode} />}
            {activeTab === "mindset" && <MindsetModule darkMode={darkMode} />}
          </>
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className={`md:hidden fixed bottom-0 left-0 right-0 z-50 ${dm ? "bg-gray-900 border-gray-700" : "bg-white/95 border-gray-200"} border-t backdrop-blur-xl`}
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
        <div className="flex items-stretch">
          {[
            { id: "dashboard", icon: "🏠", label: "Home" },
            { id: "weight", icon: "⚖️", label: "Weight" },
            { id: "nutrition", icon: "🥗", label: "Nutrition" },
            { id: "fitness", icon: "💪", label: "Fitness" },
            { id: "bible", icon: "📖", label: "Bible" },
            { id: "mindset", icon: "🧠", label: "Mind" },
          ].map(item => (
            <button key={item.id}
              onClick={() => { setActiveTab(item.id); setShowSettings(false); }}
              className={`flex-1 flex flex-col items-center justify-center py-2 pt-2.5 min-h-[56px] relative transition-all duration-200 ${activeTab === item.id && !showSettings ? "text-violet-600" : dm ? "text-gray-500" : "text-gray-400"}`}>
              {activeTab === item.id && !showSettings && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-violet-500 rounded-full" />
              )}
              <span className={`text-xl leading-none ${activeTab === item.id && !showSettings ? "scale-110" : ""} transition-transform`}>{item.icon}</span>
              <span className="text-[10px] mt-0.5 font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Safe area spacer for mobile */}
      <div className="md:hidden h-20" />
    </div>
  );
}
