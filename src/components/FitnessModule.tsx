import { useState, useEffect } from "react";
import { saveData, loadData } from "../utils/storage";
import { exercises, workoutPlans } from "../data/fitnessData";
import { format } from "date-fns";

interface WorkoutLog {
  date: string;
  exercises: Array<{ id: string; name: string; sets: number; reps: string; duration?: string; calories: number }>;
  totalCalories: number;
  duration: number;
}

interface FitnessModuleProps {
  darkMode: boolean;
}

export default function FitnessModule({ darkMode }: FitnessModuleProps) {
  const [activeSection, setActiveSection] = useState<"library" | "log" | "plans" | "recovery">("library");
  const [selectedExercise, setSelectedExercise] = useState<typeof exercises[0] | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<typeof workoutPlans[0] | null>(null);
  const [workoutLogs, setWorkoutLogs] = useState<WorkoutLog[]>([]);
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterDifficulty, setFilterDifficulty] = useState("All");
  const [activeWorkout, setActiveWorkout] = useState<WorkoutLog | null>(null);
  const [workoutTimer, setWorkoutTimer] = useState(0);
  const [timerActive, setTimerActive] = useState(false);

  const dm = darkMode;
  const today = format(new Date(), "yyyy-MM-dd");

  useEffect(() => {
    const logs = loadData<WorkoutLog[]>("workout_logs", []);
    setWorkoutLogs(logs);
  }, []);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (timerActive) {
      interval = setInterval(() => setWorkoutTimer(t => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const startWorkout = () => {
    const newWorkout: WorkoutLog = {
      date: today,
      exercises: [],
      totalCalories: 0,
      duration: 0
    };
    setActiveWorkout(newWorkout);
    setWorkoutTimer(0);
    setTimerActive(true);
  };

  const addExerciseToWorkout = (ex: typeof exercises[0]) => {
    if (!activeWorkout) return;
    const entry = {
      id: ex.id,
      name: ex.name,
      sets: ex.sets || 3,
      reps: ex.reps || ex.duration || "30 sec",
      duration: ex.duration,
      calories: ex.caloriesBurned
    };
    setActiveWorkout({
      ...activeWorkout,
      exercises: [...activeWorkout.exercises, entry],
      totalCalories: activeWorkout.totalCalories + ex.caloriesBurned * (ex.sets || 3)
    });
  };

  const finishWorkout = () => {
    if (!activeWorkout) return;
    const finished: WorkoutLog = { ...activeWorkout, duration: workoutTimer };
    const logs = [...workoutLogs, finished];
    setWorkoutLogs(logs);
    saveData("workout_logs", logs);
    setActiveWorkout(null);
    setTimerActive(false);
    setWorkoutTimer(0);
  };

  const categories = ["All", "Upper Body", "Core", "Lower Body", "Cardio"];
  const difficulties = ["All", "Beginner", "Intermediate", "Advanced"];

  const filteredExercises = exercises.filter(ex => {
    const catMatch = filterCategory === "All" || ex.category === filterCategory;
    const diffMatch = filterDifficulty === "All" || ex.difficulty === filterDifficulty;
    return catMatch && diffMatch;
  });

  const difficultyColor: Record<string, string> = {
    Beginner: "text-green-500 bg-green-50",
    Intermediate: "text-yellow-600 bg-yellow-50",
    Advanced: "text-red-500 bg-red-50"
  };

  const thisWeekWorkouts = workoutLogs.filter(log => {
    const logDate = new Date(log.date);
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - weekStart.getDay());
    return logDate >= weekStart;
  });

  const sections = [
    { id: "library", label: "📚 Library" },
    { id: "log", label: "🏋️ Log" },
    { id: "plans", label: "📋 Plans" },
    { id: "recovery", label: "🛌 Recovery" },
  ];

  return (
    <div className={`pb-24 md:pb-8 ${dm ? "text-white" : "text-gray-900"}`}>
      <div className="px-4 pt-6 pb-3">
        <h1 className="text-2xl font-bold">💪 Fitness Center</h1>
        <p className={`text-sm ${dm ? "text-gray-400" : "text-gray-500"}`}>Build strength, burn fat, move daily</p>
      </div>

      {/* Stats */}
      <div className="mx-4 mb-4 grid grid-cols-3 gap-3">
        <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-3 text-center shadow-sm`}>
          <div className="text-lg font-bold text-green-500">{thisWeekWorkouts.length}</div>
          <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>This Week</div>
        </div>
        <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-3 text-center shadow-sm`}>
          <div className="text-lg font-bold text-orange-500">{thisWeekWorkouts.reduce((s, l) => s + l.totalCalories, 0)}</div>
          <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>Cal Burned</div>
        </div>
        <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-3 text-center shadow-sm`}>
          <div className="text-lg font-bold text-blue-500">{workoutLogs.length}</div>
          <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>Total Workouts</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4 mb-4 flex gap-2 overflow-x-auto pb-1">
        {sections.map(s => (
          <button key={s.id} onClick={() => setActiveSection(s.id as typeof activeSection)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap ${activeSection === s.id ? "bg-green-600 text-white" : dm ? "bg-gray-800 text-gray-300" : "bg-gray-100 text-gray-600"}`}>
            {s.label}
          </button>
        ))}
      </div>

      {/* EXERCISE LIBRARY */}
      {activeSection === "library" && (
        <div className="px-4 space-y-4">
          {selectedExercise ? (
            <div>
              <button onClick={() => setSelectedExercise(null)} className={`flex items-center gap-2 text-sm ${dm ? "text-gray-300" : "text-gray-600"} mb-4`}>
                ← Back
              </button>
              <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-5 shadow-sm`}>
                <div className="flex justify-between items-start mb-3">
                  <h2 className="text-xl font-bold">{selectedExercise.name}</h2>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${dm ? "text-gray-300 bg-gray-700" : difficultyColor[selectedExercise.difficulty]}`}>{selectedExercise.difficulty}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedExercise.muscleGroups.map(mg => (
                    <span key={mg} className={`text-xs ${dm ? "bg-gray-700 text-gray-300" : "bg-green-50 text-green-700"} px-2 py-1 rounded-full`}>{mg}</span>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {selectedExercise.sets && <div className={`${dm ? "bg-gray-700" : "bg-gray-50"} rounded-xl p-3 text-center`}><div className="font-bold text-green-600">{selectedExercise.sets}</div><div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>Sets</div></div>}
                  {selectedExercise.reps && <div className={`${dm ? "bg-gray-700" : "bg-gray-50"} rounded-xl p-3 text-center`}><div className="font-bold text-blue-600">{selectedExercise.reps}</div><div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>Reps</div></div>}
                  {selectedExercise.duration && <div className={`${dm ? "bg-gray-700" : "bg-gray-50"} rounded-xl p-3 text-center`}><div className="font-bold text-purple-600">{selectedExercise.duration}</div><div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>Duration</div></div>}
                  <div className={`${dm ? "bg-gray-700" : "bg-gray-50"} rounded-xl p-3 text-center`}><div className="font-bold text-orange-600">{selectedExercise.caloriesBurned}</div><div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>Cal/min</div></div>
                  <div className={`${dm ? "bg-gray-700" : "bg-gray-50"} rounded-xl p-3 text-center`}><div className="font-bold text-gray-600">{selectedExercise.equipment}</div><div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>Equipment</div></div>
                </div>
                <div>
                  <h3 className="font-semibold mb-3">📋 Instructions</h3>
                  {selectedExercise.instructions.map((step, i) => (
                    <div key={i} className="flex items-start gap-3 mb-3">
                      <span className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">{i + 1}</span>
                      <span className={`text-sm ${dm ? "text-gray-300" : "text-gray-700"}`}>{step}</span>
                    </div>
                  ))}
                </div>
                {activeWorkout && (
                  <button onClick={() => addExerciseToWorkout(selectedExercise)} className="w-full bg-green-600 text-white rounded-xl py-3 text-sm font-medium mt-4">
                    + Add to Current Workout
                  </button>
                )}
              </div>
            </div>
          ) : (
            <>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {categories.map(cat => (
                  <button key={cat} onClick={() => setFilterCategory(cat)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap ${filterCategory === cat ? "bg-green-600 text-white" : dm ? "bg-gray-800 text-gray-300" : "bg-gray-100 text-gray-600"}`}>
                    {cat}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                {difficulties.map(d => (
                  <button key={d} onClick={() => setFilterDifficulty(d)}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium ${filterDifficulty === d ? "bg-green-600 text-white" : dm ? "bg-gray-800 text-gray-300" : "bg-gray-100 text-gray-600"}`}>
                    {d}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 gap-3">
                {filteredExercises.map(ex => (
                  <button key={ex.id} onClick={() => setSelectedExercise(ex)}
                    className={`text-left ${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm active:scale-95 transition-all`}>
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-semibold text-sm">{ex.name}</h3>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${dm ? "text-gray-300 bg-gray-700" : difficultyColor[ex.difficulty]}`}>{ex.difficulty}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {ex.muscleGroups.map(mg => (
                        <span key={mg} className={`text-xs ${dm ? "bg-gray-700 text-gray-400" : "bg-gray-100 text-gray-600"} px-2 py-0.5 rounded-full`}>{mg}</span>
                      ))}
                    </div>
                    <div className="flex gap-3 text-xs text-gray-400">
                      {ex.sets && <span>📊 {ex.sets} sets</span>}
                      {ex.reps && <span>🔄 {ex.reps} reps</span>}
                      {ex.duration && <span>⏱️ {ex.duration}</span>}
                      <span>🔥 {ex.caloriesBurned} cal/min</span>
                      <span>🏋️ {ex.equipment}</span>
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* WORKOUT LOG */}
      {activeSection === "log" && (
        <div className="px-4 space-y-4">
          {activeWorkout ? (
            <div>
              <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm`}>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-green-500">🏃 Workout In Progress</h3>
                    <div className="text-3xl font-bold font-mono">{formatTime(workoutTimer)}</div>
                  </div>
                  <div>
                    <button onClick={() => setTimerActive(!timerActive)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium mr-2 ${timerActive ? dm ? "bg-gray-700 text-gray-300" : "bg-gray-100 text-gray-600" : "bg-green-500 text-white"}`}>
                      {timerActive ? "⏸ Pause" : "▶ Resume"}
                    </button>
                  </div>
                </div>
                <div className="mb-3">
                  <h4 className={`text-sm font-semibold mb-2 ${dm ? "text-gray-300" : "text-gray-700"}`}>Exercises ({activeWorkout.exercises.length})</h4>
                  {activeWorkout.exercises.map((ex, i) => (
                    <div key={i} className={`flex justify-between items-center py-2 border-b ${dm ? "border-gray-700" : "border-gray-50"} last:border-0`}>
                      <span className="text-sm">{ex.name}</span>
                      <span className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>{ex.sets}×{ex.reps}</span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setActiveSection("library")} className={`flex-1 ${dm ? "bg-gray-700 text-gray-300" : "bg-gray-100 text-gray-700"} rounded-xl py-2.5 text-sm font-medium`}>
                    + Add Exercise
                  </button>
                  <button onClick={finishWorkout} className="flex-1 bg-green-600 text-white rounded-xl py-2.5 text-sm font-medium">
                    ✓ Finish Workout
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <button onClick={startWorkout} className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl py-4 text-sm font-semibold active:scale-95 transition-transform">
              🏋️ Start New Workout
            </button>
          )}

          {workoutLogs.length > 0 && (
            <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl shadow-sm overflow-hidden`}>
              <div className="px-4 py-3 border-b border-gray-700/20">
                <h3 className="font-semibold text-sm">Recent Workouts</h3>
              </div>
              {workoutLogs.slice().reverse().slice(0, 10).map((log, i) => (
                <div key={i} className={`px-4 py-3 border-b ${dm ? "border-gray-700" : "border-gray-50"} last:border-0`}>
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-sm font-medium">{format(new Date(log.date), "MMMM d, yyyy")}</div>
                      <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>{log.exercises.length} exercises • {formatTime(log.duration)}</div>
                    </div>
                    <div className="text-sm font-bold text-orange-500">🔥{log.totalCalories}</div>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {log.exercises.slice(0, 3).map((ex, j) => (
                      <span key={j} className={`text-xs ${dm ? "bg-gray-700 text-gray-400" : "bg-gray-100 text-gray-600"} px-2 py-0.5 rounded-full`}>{ex.name}</span>
                    ))}
                    {log.exercises.length > 3 && <span className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>+{log.exercises.length - 3} more</span>}
                  </div>
                </div>
              ))}
            </div>
          )}
          {workoutLogs.length === 0 && !activeWorkout && (
            <div className={`text-center py-12 ${dm ? "text-gray-400" : "text-gray-400"}`}>
              <div className="text-4xl mb-3">🏋️</div>
              <p className="font-medium">No workouts logged yet</p>
              <p className="text-sm">Start your first workout above!</p>
            </div>
          )}
        </div>
      )}

      {/* WORKOUT PLANS */}
      {activeSection === "plans" && (
        <div className="px-4 space-y-4">
          {selectedPlan ? (
            <div>
              <button onClick={() => setSelectedPlan(null)} className={`flex items-center gap-2 text-sm ${dm ? "text-gray-300" : "text-gray-600"} mb-4`}>
                ← Back
              </button>
              <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm`}>
                <h2 className="text-xl font-bold mb-1">{selectedPlan.name}</h2>
                <p className={`text-sm ${dm ? "text-gray-400" : "text-gray-500"} mb-4`}>{selectedPlan.description}</p>
                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className={`${dm ? "bg-gray-700" : "bg-green-50"} rounded-xl p-2 text-center`}>
                    <div className="text-green-600 font-bold">{selectedPlan.daysPerWeek}</div>
                    <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>Days/Week</div>
                  </div>
                  <div className={`${dm ? "bg-gray-700" : "bg-green-50"} rounded-xl p-2 text-center`}>
                    <div className="text-green-600 font-bold">{selectedPlan.duration}</div>
                    <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>Duration</div>
                  </div>
                  <div className={`${dm ? "bg-gray-700" : "bg-green-50"} rounded-xl p-2 text-center`}>
                    <div className="text-green-600 font-bold">{selectedPlan.level}</div>
                    <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>Level</div>
                  </div>
                </div>
                <h3 className="font-semibold mb-3">Weekly Schedule</h3>
                {selectedPlan.schedule.map((day, i) => (
                  <div key={i} className={`mb-3 p-3 ${dm ? "bg-gray-700" : "bg-gray-50"} rounded-xl`}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-sm">{day.day}</span>
                      <span className={`text-xs ${day.restDay ? "text-blue-500" : "text-green-500"} font-medium`}>{day.focus}</span>
                    </div>
                    {!day.restDay && (
                      <div className="flex flex-wrap gap-1">
                        {day.exercises.map(exId => {
                          const ex = exercises.find(e => e.id === exId);
                          return ex ? (
                            <span key={exId} className={`text-xs ${dm ? "bg-gray-600 text-gray-300" : "bg-white text-gray-700"} px-2 py-0.5 rounded-full`}>{ex.name}</span>
                          ) : null;
                        })}
                      </div>
                    )}
                    {day.restDay && <span className="text-xs text-blue-400">😴 Rest and recover</span>}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            workoutPlans.map(plan => (
              <button key={plan.id} onClick={() => setSelectedPlan(plan)}
                className={`w-full text-left ${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm active:scale-95 transition-all`}>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold">{plan.name}</h3>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${plan.level === "Beginner" ? "text-green-600 bg-green-50" : "text-yellow-600 bg-yellow-50"}`}>{plan.level}</span>
                </div>
                <p className={`text-sm ${dm ? "text-gray-400" : "text-gray-600"} mb-3`}>{plan.description}</p>
                <div className="flex gap-4 text-xs">
                  <span>📅 {plan.duration}</span>
                  <span>🗓️ {plan.daysPerWeek} days/week</span>
                </div>
              </button>
            ))
          )}
        </div>
      )}

      {/* RECOVERY */}
      {activeSection === "recovery" && (
        <div className="px-4 space-y-4">
          <div className="bg-gradient-to-r from-indigo-500 to-blue-600 rounded-2xl p-5 text-white">
            <h2 className="font-bold text-lg mb-2">😴 Recovery Is Progress</h2>
            <p className="text-indigo-200 text-sm">Rest days are when your muscles grow and repair. Never skip recovery!</p>
          </div>

          {[
            { title: "Sleep Optimization", icon: "🌙", tips: ["Aim for 7-9 hours per night", "Keep consistent sleep/wake times", "Avoid screens 1 hour before bed", "Keep room cool and dark", "No caffeine after 2pm"] },
            { title: "Active Recovery", icon: "🧘", tips: ["Light walks on rest days", "Gentle yoga or stretching", "Foam rolling sore muscles", "Swimming or light cycling", "Breathwork and meditation"] },
            { title: "Nutrition for Recovery", icon: "🥗", tips: ["Eat protein within 30 min of workout", "Replenish glycogen with complex carbs", "Stay hydrated (drink more on training days)", "Anti-inflammatory foods: turmeric, ginger", "Tart cherry juice for muscle recovery"] },
            { title: "Signs You Need More Rest", icon: "⚠️", tips: ["Persistent fatigue or exhaustion", "Decreased performance in workouts", "Irritability or mood changes", "Trouble sleeping", "Frequent illness or injury"] },
          ].map((section, i) => (
            <div key={i} className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm`}>
              <h3 className="font-semibold mb-3">{section.icon} {section.title}</h3>
              {section.tips.map((tip, j) => (
                <div key={j} className="flex items-start gap-2 mb-2 last:mb-0">
                  <span className="text-green-500 text-xs mt-0.5">✓</span>
                  <span className={`text-sm ${dm ? "text-gray-300" : "text-gray-700"}`}>{tip}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
