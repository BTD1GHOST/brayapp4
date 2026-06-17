interface NavItem {
  id: string;
  icon: string;
  label: string;
}

const navItems: NavItem[] = [
  { id: "dashboard", icon: "🏠", label: "Home" },
  { id: "weight", icon: "⚖️", label: "Weight" },
  { id: "nutrition", icon: "🥗", label: "Nutrition" },
  { id: "fitness", icon: "💪", label: "Fitness" },
  { id: "bible", icon: "📖", label: "Bible" },
  { id: "mindset", icon: "🧠", label: "Mindset" },
];

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  darkMode: boolean;
}

export default function Navigation({ activeTab, onTabChange, darkMode }: NavigationProps) {
  return (
    <>
      {/* Top Nav - visible on larger screens */}
      <nav className={`hidden md:flex items-center gap-1 px-4 py-2 border-b ${darkMode ? "bg-gray-900 border-gray-700" : "bg-white border-gray-100"} sticky top-0 z-50 shadow-sm`}>
        <div className="flex items-center gap-2 mr-6">
          <span className="text-2xl">🌸</span>
          <span className={`font-bold text-sm ${darkMode ? "text-white" : "text-gray-900"}`}>MbFlower Wellness</span>
        </div>
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeTab === item.id
                ? "bg-violet-100 text-violet-700"
                : darkMode
                ? "text-gray-400 hover:text-white hover:bg-gray-800"
                : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
            }`}
          >
            <span className="text-base">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Bottom Tab Bar - iOS style, mobile */}
      <nav className={`md:hidden fixed bottom-0 left-0 right-0 z-50 ${darkMode ? "bg-gray-900 border-gray-700" : "bg-white/95 border-gray-200"} border-t backdrop-blur-xl`}
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
        <div className="flex items-stretch">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex-1 flex flex-col items-center justify-center py-2 pt-2.5 min-h-[56px] transition-all duration-200 ${
                activeTab === item.id
                  ? "text-violet-600"
                  : darkMode ? "text-gray-500" : "text-gray-400"
              }`}
            >
              <span className={`text-xl leading-none transition-transform duration-200 ${activeTab === item.id ? "scale-110" : ""}`}>
                {item.icon}
              </span>
              <span className={`text-[10px] mt-0.5 font-medium ${activeTab === item.id ? "text-violet-600" : ""}`}>
                {item.label}
              </span>
              {activeTab === item.id && (
                <div className="absolute top-0 w-8 h-0.5 bg-violet-500 rounded-full" style={{ marginTop: "-1px" }} />
              )}
            </button>
          ))}
        </div>
      </nav>
    </>
  );
}
