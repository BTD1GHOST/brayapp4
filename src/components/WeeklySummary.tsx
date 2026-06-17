import { loadData } from "../utils/storage";
import { format, startOfWeek, addDays } from "date-fns";

interface WeeklySummaryProps {
  darkMode: boolean;
}

export default function WeeklySummary({ darkMode }: WeeklySummaryProps) {
  const dm = darkMode;
  const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 });
  
  const weightData = loadData<{ entries: Array<{ date: string; weight: number }> }>("weight_entries", { entries: [] });
  const workoutLogs = loadData<Array<{ date: string; exercises: Array<unknown>; totalCalories: number; duration: number }>>("workout_logs", []);
  const habitLog = loadData<Record<string, Record<string, boolean>>>("habits_log", {});
  const nutritionLog = loadData<Record<string, { calories: number; protein: number }>>("nutrition_log", {});

  const weekDays = Array.from({ length: 7 }).map((_, i) => format(addDays(weekStart, i), "yyyy-MM-dd"));
  
  const weekWorkouts = workoutLogs.filter(log => weekDays.includes(log.date));
  const weekCalories = weekDays.reduce((sum, d) => sum + (nutritionLog[d]?.calories || 0), 0);
  const weekHabitCompletion = weekDays.map(d => {
    const dayHabits = habitLog[d] || {};
    return Object.values(dayHabits).filter(Boolean).length;
  });
  const avgHabits = weekHabitCompletion.reduce((s, v) => s + v, 0) / 7;
  
  const weekWeights = weightData.entries.filter(e => weekDays.includes(e.date));
  const weightChange = weekWeights.length >= 2 
    ? (weekWeights[weekWeights.length - 1].weight - weekWeights[0].weight).toFixed(1)
    : null;

  return (
    <div className={`mx-4 mb-4 ${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm`}>
      <h3 className="font-bold text-sm mb-4">📊 This Week's Summary</h3>
      <div className="grid grid-cols-2 gap-3">
        <div className={`${dm ? "bg-gray-700" : "bg-violet-50"} rounded-xl p-3`}>
          <div className="text-violet-600 font-bold text-lg">{weekWorkouts.length}</div>
          <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>Workouts</div>
        </div>
        <div className={`${dm ? "bg-gray-700" : "bg-orange-50"} rounded-xl p-3`}>
          <div className="text-orange-600 font-bold text-lg">{weekCalories}</div>
          <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>Total Calories</div>
        </div>
        <div className={`${dm ? "bg-gray-700" : "bg-green-50"} rounded-xl p-3`}>
          <div className="text-green-600 font-bold text-lg">{avgHabits.toFixed(1)}</div>
          <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>Avg Habits/Day</div>
        </div>
        <div className={`${dm ? "bg-gray-700" : "bg-blue-50"} rounded-xl p-3`}>
          <div className={`font-bold text-lg ${weightChange && parseFloat(weightChange) < 0 ? "text-green-600" : "text-blue-600"}`}>
            {weightChange ? `${parseFloat(weightChange) > 0 ? "+" : ""}${weightChange} lbs` : "--"}
          </div>
          <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>Weight Change</div>
        </div>
      </div>
    </div>
  );
}
