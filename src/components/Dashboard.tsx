import { useState } from "react";
import { loadData } from "../utils/storage";
import { motivationalQuotes } from "../data/wellnessData";
import { devotionals } from "../data/bibleData";
import { format } from "date-fns";

interface DashboardProps {
  darkMode: boolean;
  onTabChange: (tab: string) => void;
}

export default function Dashboard({ darkMode, onTabChange }: DashboardProps) {
  const [quote] = useState(() => motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]);
  const [todayDevotional] = useState(() => {
    const dayIndex = new Date().getDay();
    return devotionals[dayIndex];
  });

  const weightData = loadData<{ entries: Array<{ date: string; weight: number }> }>("weight_entries", { entries: [] });
  const nutritionData = loadData<{ dailyLog: Record<string, { calories: number }> }>("nutrition_log", { dailyLog: {} });
  const today = format(new Date(), "yyyy-MM-dd");
  const todayCalories = nutritionData.dailyLog[today]?.calories || 0;
  const habits = loadData<Record<string, Record<string, boolean>>>("habits_log", {});
  const todayHabits = habits[today] || {};
  const habitsCompleted = Object.values(todayHabits).filter(Boolean).length;
  const streakData = loadData<{ currentStreak: number; longestStreak: number }>("streak_data", { currentStreak: 0, longestStreak: 0 });
  const waterData = loadData<{ daily: Record<string, number> }>("water_intake", { daily: {} });
  const todayWater = waterData.daily[today] || 0;
  const latestWeight = weightData.entries.length > 0 ? weightData.entries[weightData.entries.length - 1].weight : null;

  const timeOfDay = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good Morning";
    if (h < 17) return "Good Afternoon";
    return "Good Evening";
  };

  const dm = darkMode;

  const cards = [
    { icon: "⚖️", label: "Current Weight", value: latestWeight ? `${latestWeight} lbs` : "Log weight", color: "violet", tab: "weight" },
    { icon: "🔥", label: "Today's Calories", value: `${todayCalories} kcal`, color: "orange", tab: "nutrition" },
    { icon: "💧", label: "Water Intake", value: `${todayWater} / 8 glasses`, color: "blue", tab: "nutrition" },
    { icon: "✅", label: "Habits Done", value: `${habitsCompleted} today`, color: "green", tab: "mindset" },
    { icon: "🔥", label: "Streak", value: `${streakData.currentStreak} days`, color: "red", tab: "mindset" },
    { icon: "📖", label: "Daily Devotional", value: "Read today's", color: "purple", tab: "bible" },
  ];

  const colorMap: Record<string, string> = {
    violet: "from-violet-500 to-purple-600",
    orange: "from-orange-400 to-red-500",
    blue: "from-blue-400 to-indigo-500",
    green: "from-green-400 to-emerald-500",
    red: "from-red-400 to-pink-500",
    purple: "from-purple-400 to-violet-500",
  };

  return (
    <div className={`pb-24 md:pb-8 ${dm ? "text-white" : "text-gray-900"}`}>
      {/* Header */}
      <div className="px-4 pt-6 pb-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className={`text-2xl font-bold ${dm ? "text-white" : "text-gray-900"}`}>{timeOfDay()} 🌸</h1>
            <p className={`text-sm ${dm ? "text-gray-400" : "text-gray-500"}`}>{format(new Date(), "EEEE, MMMM d, yyyy")}</p>
          </div>
          <div className={`text-right text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>
            <div className="font-medium">Streak</div>
            <div className="text-2xl font-bold text-orange-500">🔥{streakData.currentStreak}</div>
          </div>
        </div>
      </div>

      {/* Daily Quote */}
      <div className="mx-4 mb-4">
        <div className="bg-gradient-to-r from-violet-600 to-purple-700 rounded-2xl p-5 shadow-lg shadow-purple-200/30">
          <p className="text-xs text-purple-200 uppercase tracking-wider mb-2 font-medium">✨ Daily Motivation</p>
          <p className="text-white text-sm font-medium leading-relaxed italic">"{quote.text}"</p>
          <p className="text-purple-300 text-xs mt-2">— {quote.author}</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="px-4 mb-4">
        <h2 className={`text-sm font-semibold mb-3 ${dm ? "text-gray-300" : "text-gray-600"}`}>TODAY'S OVERVIEW</h2>
        <div className="grid grid-cols-2 gap-3">
          {cards.map((card, i) => (
            <button
              key={i}
              onClick={() => onTabChange(card.tab)}
              className={`${dm ? "bg-gray-800 hover:bg-gray-750" : "bg-white hover:bg-gray-50"} rounded-2xl p-4 shadow-sm border ${dm ? "border-gray-700" : "border-gray-100"} text-left transition-all active:scale-95`}
            >
              <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${colorMap[card.color]} mb-2`}>
                <span className="text-lg">{card.icon}</span>
              </div>
              <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"} mb-0.5`}>{card.label}</div>
              <div className={`text-sm font-bold ${dm ? "text-white" : "text-gray-900"}`}>{card.value}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Water Progress */}
      <div className="mx-4 mb-4">
        <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} rounded-2xl p-4 shadow-sm border`}>
          <div className="flex items-center justify-between mb-3">
            <span className={`text-sm font-semibold ${dm ? "text-white" : "text-gray-900"}`}>💧 Water Intake</span>
            <span className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>{todayWater}/8 glasses</span>
          </div>
          <div className="flex gap-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className={`h-8 flex-1 rounded-full transition-all ${i < todayWater ? "bg-blue-400" : dm ? "bg-gray-700" : "bg-gray-100"}`} />
            ))}
          </div>
        </div>
      </div>

      {/* Calorie Progress */}
      <div className="mx-4 mb-4">
        <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} rounded-2xl p-4 shadow-sm border`}>
          <div className="flex items-center justify-between mb-2">
            <span className={`text-sm font-semibold ${dm ? "text-white" : "text-gray-900"}`}>🔥 Calorie Goal</span>
            <span className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>{todayCalories}/1500 kcal</span>
          </div>
          <div className={`h-3 rounded-full ${dm ? "bg-gray-700" : "bg-gray-100"} overflow-hidden`}>
            <div
              className="h-full bg-gradient-to-r from-orange-400 to-red-500 rounded-full transition-all duration-500"
              style={{ width: `${Math.min((todayCalories / 1500) * 100, 100)}%` }}
            />
          </div>
          <p className={`text-xs mt-1 ${dm ? "text-gray-400" : "text-gray-500"}`}>
            {Math.max(0, 1500 - todayCalories)} calories remaining
          </p>
        </div>
      </div>

      {/* Daily Devotional Preview */}
      <div className="mx-4 mb-4">
        <h2 className={`text-sm font-semibold mb-3 ${dm ? "text-gray-300" : "text-gray-600"}`}>TODAY'S DEVOTIONAL</h2>
        <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-indigo-50 border-indigo-100"} rounded-2xl p-4 border`}>
          <p className={`text-xs font-medium ${dm ? "text-purple-400" : "text-purple-600"} mb-1`}>✝️ {todayDevotional.title}</p>
          <p className={`text-sm italic ${dm ? "text-gray-300" : "text-gray-700"} mb-2`}>"{todayDevotional.verse}"</p>
          <p className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"} mb-3`}>— {todayDevotional.reference}</p>
          <button
            onClick={() => onTabChange("bible")}
            className="text-xs font-medium text-purple-600 hover:text-purple-700"
          >
            Read Full Devotional →
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mx-4 mb-4">
        <h2 className={`text-sm font-semibold mb-3 ${dm ? "text-gray-300" : "text-gray-600"}`}>QUICK ACTIONS</h2>
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: "➕", label: "Log Food", tab: "nutrition", color: "bg-orange-100 text-orange-600" },
            { icon: "💪", label: "Start Workout", tab: "fitness", color: "bg-green-100 text-green-600" },
            { icon: "⚖️", label: "Log Weight", tab: "weight", color: "bg-violet-100 text-violet-600" },
            { icon: "📝", label: "Journal Entry", tab: "mindset", color: "bg-blue-100 text-blue-600" },
          ].map((action, i) => (
            <button
              key={i}
              onClick={() => onTabChange(action.tab)}
              className={`${dm ? "bg-gray-800 border-gray-700 text-white" : "bg-white border-gray-100 text-gray-900"} border rounded-2xl p-4 flex items-center gap-3 shadow-sm active:scale-95 transition-all`}
            >
              <span className={`text-lg ${action.color} rounded-xl w-9 h-9 flex items-center justify-center font-bold`}>{action.icon}</span>
              <span className="text-sm font-medium">{action.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
