import { useState, useEffect } from "react";
import { saveData, loadData } from "../utils/storage";
import { defaultHabits, journalPrompts, taskCategories, moodOptions, motivationalQuotes } from "../data/wellnessData";
import { format, parseISO, startOfWeek, addDays } from "date-fns";

interface Task {
  id: string;
  title: string;
  category: string;
  priority: "high" | "medium" | "low";
  completed: boolean;
  dueDate?: string;
  createdAt: string;
}

interface JournalEntry {
  id: string;
  date: string;
  mood: number;
  content: string;
  prompt?: string;
  gratitude?: string[];
}

interface GoalEntry {
  id: string;
  title: string;
  description: string;
  targetDate: string;
  category: string;
  milestones: Array<{ text: string; completed: boolean }>;
  progress: number;
}

interface MindsetModuleProps {
  darkMode: boolean;
}

export default function MindsetModule({ darkMode }: MindsetModuleProps) {
  const [activeSection, setActiveSection] = useState<"habits" | "journal" | "tasks" | "goals" | "quotes">("habits");
  const [habitLog, setHabitLog] = useState<Record<string, Record<string, boolean>>>({});
  const [tasks, setTasks] = useState<Task[]>([]);
  const [journals, setJournals] = useState<JournalEntry[]>([]);
  const [goals, setGoals] = useState<GoalEntry[]>([]);
  const [showAddTask, setShowAddTask] = useState(false);
  const [showAddGoal, setShowAddGoal] = useState(false);
  const [showAddJournal, setShowAddJournal] = useState(false);
  const [newTask, setNewTask] = useState<Partial<Task>>({ priority: "medium", category: "personal" });
  const [newGoal, setNewGoal] = useState<Partial<GoalEntry>>({ category: "health", milestones: [] });
  const [newJournal, setNewJournal] = useState<Partial<JournalEntry>>({ mood: 4, gratitude: ["", "", ""] });
  const [selectedPrompt, setSelectedPrompt] = useState("");
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [newMilestone, setNewMilestone] = useState("");

  const dm = darkMode;
  const today = format(new Date(), "yyyy-MM-dd");
  const todayHabits = habitLog[today] || {};
  const habitsCompletedToday = Object.values(todayHabits).filter(Boolean).length;

  useEffect(() => {
    setHabitLog(loadData<Record<string, Record<string, boolean>>>("habits_log", {}));
    setTasks(loadData<Task[]>("tasks", []));
    setJournals(loadData<JournalEntry[]>("journal_entries", []));
    setGoals(loadData<GoalEntry[]>("goals", []));
  }, []);

  // Habit tracking
  const toggleHabit = (habitId: string) => {
    const updated = {
      ...habitLog,
      [today]: { ...todayHabits, [habitId]: !todayHabits[habitId] }
    };
    setHabitLog(updated);
    saveData("habits_log", updated);

    // Update streak
    const streak = loadData<{ currentStreak: number; longestStreak: number }>("streak_data", { currentStreak: 0, longestStreak: 0 });
    const allCompleted = defaultHabits.every(h => (updated[today] || {})[h.id]);
    if (allCompleted) {
      const newStreak = streak.currentStreak + 1;
      saveData("streak_data", {
        currentStreak: newStreak,
        longestStreak: Math.max(streak.longestStreak, newStreak)
      });
    }
  };

  // Get streak for a habit
  const getHabitStreak = (habitId: string) => {
    let streak = 0;
    const d = new Date();
    while (streak < 365) {
      const dateStr = format(d, "yyyy-MM-dd");
      if (habitLog[dateStr]?.[habitId]) {
        streak++;
        d.setDate(d.getDate() - 1);
      } else break;
    }
    return streak;
  };

  // Week view for habits
  const weekDays = Array.from({ length: 7 }).map((_, i) => {
    const d = startOfWeek(new Date(), { weekStartsOn: 1 });
    return addDays(d, i);
  });

  // Tasks
  const saveTasks = (t: Task[]) => { setTasks(t); saveData("tasks", t); };
  const addTask = () => {
    if (!newTask.title?.trim()) return;
    const task: Task = {
      id: Date.now().toString(),
      title: newTask.title!,
      category: newTask.category || "personal",
      priority: newTask.priority || "medium",
      completed: false,
      dueDate: newTask.dueDate,
      createdAt: today
    };
    saveTasks([...tasks, task]);
    setNewTask({ priority: "medium", category: "personal" });
    setShowAddTask(false);
  };
  const toggleTask = (id: string) => saveTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  const deleteTask = (id: string) => saveTasks(tasks.filter(t => t.id !== id));

  // Journal
  const saveJournals = (j: JournalEntry[]) => { setJournals(j); saveData("journal_entries", j); };
  const addJournal = () => {
    if (!newJournal.content?.trim()) return;
    const entry: JournalEntry = {
      id: Date.now().toString(),
      date: today,
      mood: newJournal.mood || 4,
      content: newJournal.content!,
      prompt: selectedPrompt,
      gratitude: newJournal.gratitude?.filter(Boolean)
    };
    saveJournals([entry, ...journals]);
    setNewJournal({ mood: 4, gratitude: ["", "", ""] });
    setSelectedPrompt("");
    setShowAddJournal(false);
  };

  // Goals
  const saveGoals = (g: GoalEntry[]) => { setGoals(g); saveData("goals", g); };
  const addGoal = () => {
    if (!newGoal.title?.trim()) return;
    const goal: GoalEntry = {
      id: Date.now().toString(),
      title: newGoal.title!,
      description: newGoal.description || "",
      targetDate: newGoal.targetDate || "",
      category: newGoal.category || "health",
      milestones: newGoal.milestones || [],
      progress: 0
    };
    saveGoals([...goals, goal]);
    setNewGoal({ category: "health", milestones: [] });
    setShowAddGoal(false);
  };
  const toggleMilestone = (goalId: string, idx: number) => {
    const updated = goals.map(g => {
      if (g.id !== goalId) return g;
      const milestones = g.milestones.map((m, i) => i === idx ? { ...m, completed: !m.completed } : m);
      const progress = Math.round((milestones.filter(m => m.completed).length / milestones.length) * 100);
      return { ...g, milestones, progress };
    });
    saveGoals(updated);
  };

  const priorityColors: Record<string, string> = {
    high: "text-red-500 bg-red-50",
    medium: "text-yellow-600 bg-yellow-50",
    low: "text-green-600 bg-green-50"
  };

  const sections = [
    { id: "habits", label: "✅ Habits" },
    { id: "journal", label: "📔 Journal" },
    { id: "tasks", label: "✏️ Tasks" },
    { id: "goals", label: "🎯 Goals" },
    { id: "quotes", label: "💬 Quotes" },
  ];

  const pendingTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  return (
    <div className={`pb-24 md:pb-8 ${dm ? "text-white" : "text-gray-900"}`}>
      <div className="px-4 pt-6 pb-3">
        <h1 className="text-2xl font-bold">🧠 Mindset & Goals</h1>
        <p className={`text-sm ${dm ? "text-gray-400" : "text-gray-500"}`}>Habits, journal, tasks & personal growth</p>
      </div>

      {/* Quick Stats */}
      <div className="mx-4 mb-4 grid grid-cols-4 gap-2">
        {[
          { icon: "✅", value: habitsCompletedToday, label: "Habits", color: "text-green-500" },
          { icon: "📝", value: pendingTasks.length, label: "Pending", color: "text-orange-500" },
          { icon: "📔", value: journals.length, label: "Entries", color: "text-blue-500" },
          { icon: "🎯", value: goals.length, label: "Goals", color: "text-purple-500" },
        ].map((s, i) => (
          <div key={i} className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-2.5 text-center shadow-sm`}>
            <div className={`text-base font-bold ${s.color}`}>{s.value}</div>
            <div className={`text-[10px] ${dm ? "text-gray-400" : "text-gray-500"}`}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="px-4 mb-4 flex gap-2 overflow-x-auto pb-1">
        {sections.map(s => (
          <button key={s.id} onClick={() => setActiveSection(s.id as typeof activeSection)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap ${activeSection === s.id ? "bg-blue-600 text-white" : dm ? "bg-gray-800 text-gray-300" : "bg-gray-100 text-gray-600"}`}>
            {s.label}
          </button>
        ))}
      </div>

      {/* HABITS */}
      {activeSection === "habits" && (
        <div className="px-4 space-y-4">
          {/* Week view */}
          <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm`}>
            <h3 className="font-semibold text-sm mb-3">This Week</h3>
            <div className="grid grid-cols-7 gap-1 mb-2">
              {weekDays.map((day, i) => {
                const dateStr = format(day, "yyyy-MM-dd");
                const dayHabits = habitLog[dateStr] || {};
                const completed = Object.values(dayHabits).filter(Boolean).length;
                const isToday = dateStr === today;
                return (
                  <div key={i} className="text-center">
                    <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"} mb-1`}>{format(day, "EEE")[0]}</div>
                    <div className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center text-xs font-bold ${isToday ? "border-2 border-blue-500" : ""} ${completed > 0 ? completed >= defaultHabits.length / 2 ? "bg-green-400 text-white" : "bg-yellow-400 text-white" : dm ? "bg-gray-700 text-gray-400" : "bg-gray-100 text-gray-500"}`}>
                      {completed > 0 ? completed : format(day, "d")}
                    </div>
                  </div>
                );
              })}
            </div>
            <p className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"} text-center`}>
              {habitsCompletedToday}/{defaultHabits.length} habits completed today
            </p>
          </div>

          {/* Habits list */}
          <div className="space-y-2">
            {defaultHabits.map(habit => {
              const done = todayHabits[habit.id] || false;
              const streak = getHabitStreak(habit.id);
              return (
                <button key={habit.id} onClick={() => toggleHabit(habit.id)}
                  className={`w-full flex items-center gap-3 p-4 rounded-2xl border transition-all active:scale-95 ${done ? dm ? "bg-green-900/30 border-green-700" : "bg-green-50 border-green-200" : dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} shadow-sm`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-lg transition-all ${done ? "bg-green-500" : dm ? "bg-gray-700" : "bg-gray-100"}`}>
                    {done ? "✓" : habit.icon}
                  </div>
                  <div className="flex-1 text-left">
                    <div className={`text-sm font-medium ${done ? "line-through text-gray-400" : ""}`}>{habit.name}</div>
                    <div className={`text-xs ${dm ? "text-gray-500" : "text-gray-400"}`}>{habit.target} {habit.unit}</div>
                  </div>
                  {streak > 0 && (
                    <div className="text-right">
                      <div className="text-orange-500 font-bold text-sm">🔥{streak}</div>
                      <div className={`text-xs ${dm ? "text-gray-500" : "text-gray-400"}`}>streak</div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* JOURNAL */}
      {activeSection === "journal" && (
        <div className="px-4 space-y-4">
          <button onClick={() => setShowAddJournal(!showAddJournal)} className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl py-3 text-sm font-semibold">
            📔 New Journal Entry
          </button>

          {showAddJournal && (
            <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm`}>
              <h3 className="font-semibold mb-3">New Entry – {format(new Date(), "MMMM d")}</h3>

              <div className="mb-4">
                <label className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"} mb-2 block`}>How are you feeling?</label>
                <div className="flex gap-2">
                  {moodOptions.map(mood => (
                    <button key={mood.value} onClick={() => setNewJournal({...newJournal, mood: mood.value})}
                      className={`flex-1 py-2 rounded-xl text-lg transition-all ${newJournal.mood === mood.value ? "bg-blue-100 scale-110" : dm ? "bg-gray-700" : "bg-gray-50"}`}>
                      {mood.emoji}
                    </button>
                  ))}
                </div>
                <p className={`text-xs text-center mt-1 ${dm ? "text-gray-400" : "text-gray-500"}`}>
                  {moodOptions.find(m => m.value === newJournal.mood)?.label}
                </p>
              </div>

              <div className="mb-3">
                <label className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"} mb-1 block`}>Journal Prompt (optional)</label>
                <select value={selectedPrompt} onChange={e => setSelectedPrompt(e.target.value)}
                  className={`w-full rounded-xl border px-3 py-2 text-xs ${dm ? "bg-gray-700 border-gray-600 text-white" : "bg-gray-50 border-gray-200"} focus:outline-none focus:ring-2 focus:ring-blue-400`}>
                  <option value="">Choose a prompt...</option>
                  {journalPrompts.map((p, i) => <option key={i} value={p}>{p}</option>)}
                </select>
              </div>

              <div className="mb-3">
                <label className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"} mb-1 block`}>Your thoughts...</label>
                <textarea
                  value={newJournal.content || ""}
                  onChange={e => setNewJournal({...newJournal, content: e.target.value})}
                  placeholder={selectedPrompt || "Write freely about your day, feelings, and experiences..."}
                  rows={5}
                  className={`w-full rounded-xl border px-3 py-2 text-sm resize-none ${dm ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400" : "bg-gray-50 border-gray-200 placeholder-gray-400"} focus:outline-none focus:ring-2 focus:ring-blue-400`}
                />
              </div>

              <div className="mb-4">
                <label className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"} mb-2 block`}>3 Things I'm Grateful For</label>
                {[0, 1, 2].map(i => (
                  <input key={i}
                    type="text"
                    placeholder={`Gratitude ${i + 1}...`}
                    value={(newJournal.gratitude || ["", "", ""])[i]}
                    onChange={e => {
                      const g = [...(newJournal.gratitude || ["", "", ""])];
                      g[i] = e.target.value;
                      setNewJournal({...newJournal, gratitude: g});
                    }}
                    className={`w-full rounded-xl border px-3 py-2 text-sm mb-1 ${dm ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400" : "bg-gray-50 border-gray-200 placeholder-gray-400"} focus:outline-none focus:ring-2 focus:ring-blue-400`}
                  />
                ))}
              </div>

              <div className="flex gap-2">
                <button onClick={addJournal} className="flex-1 bg-blue-600 text-white rounded-xl py-2 text-sm font-medium">Save Entry</button>
                <button onClick={() => setShowAddJournal(false)} className={`flex-1 ${dm ? "bg-gray-700 text-gray-300" : "bg-gray-100 text-gray-600"} rounded-xl py-2 text-sm font-medium`}>Cancel</button>
              </div>
            </div>
          )}

          {journals.length > 0 ? (
            <div className="space-y-3">
              {journals.map(entry => {
                const mood = moodOptions.find(m => m.value === entry.mood);
                return (
                  <div key={entry.id} className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>{format(parseISO(entry.date), "MMMM d, yyyy")}</span>
                      <span className="text-xl" title={mood?.label}>{mood?.emoji}</span>
                    </div>
                    {entry.prompt && <p className={`text-xs italic ${dm ? "text-blue-400" : "text-blue-600"} mb-2`}>{entry.prompt}</p>}
                    <p className={`text-sm leading-relaxed ${dm ? "text-gray-300" : "text-gray-700"} mb-2`}>{entry.content}</p>
                    {entry.gratitude && entry.gratitude.length > 0 && (
                      <div className="mt-2">
                        <p className={`text-xs font-medium ${dm ? "text-gray-400" : "text-gray-500"} mb-1`}>Gratitude:</p>
                        {entry.gratitude.map((g, i) => <p key={i} className={`text-xs ${dm ? "text-gray-400" : "text-gray-600"}`}>• {g}</p>)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : !showAddJournal && (
            <div className={`text-center py-12 ${dm ? "text-gray-400" : "text-gray-400"}`}>
              <div className="text-4xl mb-3">📔</div>
              <p className="font-medium">Your journal is empty</p>
              <p className="text-sm">Start writing your first entry today!</p>
            </div>
          )}
        </div>
      )}

      {/* TASKS */}
      {activeSection === "tasks" && (
        <div className="px-4 space-y-4">
          <button onClick={() => setShowAddTask(!showAddTask)} className="w-full bg-gradient-to-r from-indigo-500 to-blue-600 text-white rounded-2xl py-3 text-sm font-semibold">
            + Add New Task
          </button>

          {showAddTask && (
            <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm`}>
              <h3 className="font-semibold mb-3">New Task</h3>
              <input type="text" placeholder="Task title..." value={newTask.title || ""}
                onChange={e => setNewTask({...newTask, title: e.target.value})}
                className={`w-full rounded-xl border px-3 py-2 text-sm mb-3 ${dm ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400" : "bg-gray-50 border-gray-200"} focus:outline-none focus:ring-2 focus:ring-indigo-400`} />
              <div className="grid grid-cols-2 gap-2 mb-3">
                <select value={newTask.category || "personal"} onChange={e => setNewTask({...newTask, category: e.target.value})}
                  className={`rounded-xl border px-3 py-2 text-xs ${dm ? "bg-gray-700 border-gray-600 text-white" : "bg-gray-50 border-gray-200"} focus:outline-none focus:ring-2 focus:ring-indigo-400`}>
                  {taskCategories.map(cat => <option key={cat.id} value={cat.id}>{cat.icon} {cat.name}</option>)}
                </select>
                <select value={newTask.priority || "medium"} onChange={e => setNewTask({...newTask, priority: e.target.value as Task["priority"]})}
                  className={`rounded-xl border px-3 py-2 text-xs ${dm ? "bg-gray-700 border-gray-600 text-white" : "bg-gray-50 border-gray-200"} focus:outline-none focus:ring-2 focus:ring-indigo-400`}>
                  <option value="high">🔴 High Priority</option>
                  <option value="medium">🟡 Medium Priority</option>
                  <option value="low">🟢 Low Priority</option>
                </select>
              </div>
              <input type="date" value={newTask.dueDate || ""}
                onChange={e => setNewTask({...newTask, dueDate: e.target.value})}
                className={`w-full rounded-xl border px-3 py-2 text-sm mb-3 ${dm ? "bg-gray-700 border-gray-600 text-white" : "bg-gray-50 border-gray-200"} focus:outline-none focus:ring-2 focus:ring-indigo-400`} />
              <div className="flex gap-2">
                <button onClick={addTask} className="flex-1 bg-indigo-600 text-white rounded-xl py-2 text-sm font-medium">Add Task</button>
                <button onClick={() => setShowAddTask(false)} className={`flex-1 ${dm ? "bg-gray-700 text-gray-300" : "bg-gray-100 text-gray-600"} rounded-xl py-2 text-sm font-medium`}>Cancel</button>
              </div>
            </div>
          )}

          {pendingTasks.length > 0 && (
            <div>
              <h3 className={`text-sm font-semibold mb-2 ${dm ? "text-gray-300" : "text-gray-700"}`}>Pending ({pendingTasks.length})</h3>
              <div className="space-y-2">
                {pendingTasks.map(task => {
                  const cat = taskCategories.find(c => c.id === task.category);
                  return (
                    <div key={task.id} className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-3 shadow-sm flex items-center gap-3`}>
                      <button onClick={() => toggleTask(task.id)} className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${dm ? "border-gray-600" : "border-gray-300"} hover:border-indigo-500`} />
                      <div className="flex-1">
                        <div className="text-sm font-medium">{task.title}</div>
                        <div className="flex gap-2 mt-0.5">
                          <span className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>{cat?.icon} {cat?.name}</span>
                          {task.dueDate && <span className={`text-xs ${dm ? "text-gray-500" : "text-gray-400"}`}>Due: {task.dueDate}</span>}
                        </div>
                      </div>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${dm ? "text-gray-300 bg-gray-700" : priorityColors[task.priority]}`}>{task.priority}</span>
                      <button onClick={() => deleteTask(task.id)} className="text-red-400 text-sm ml-1">✕</button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {completedTasks.length > 0 && (
            <div>
              <h3 className={`text-sm font-semibold mb-2 ${dm ? "text-gray-300" : "text-gray-700"}`}>Completed ({completedTasks.length})</h3>
              <div className="space-y-2">
                {completedTasks.slice(0, 5).map(task => (
                  <div key={task.id} className={`${dm ? "bg-gray-800/50 border-gray-700" : "bg-gray-50 border-gray-100"} border rounded-2xl p-3 flex items-center gap-3`}>
                    <button onClick={() => toggleTask(task.id)} className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-white text-xs flex-shrink-0">✓</button>
                    <span className={`text-sm line-through ${dm ? "text-gray-500" : "text-gray-400"} flex-1`}>{task.title}</span>
                    <button onClick={() => deleteTask(task.id)} className="text-red-400 text-xs">✕</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tasks.length === 0 && !showAddTask && (
            <div className={`text-center py-12 ${dm ? "text-gray-400" : "text-gray-400"}`}>
              <div className="text-4xl mb-3">✏️</div>
              <p className="font-medium">No tasks yet</p>
              <p className="text-sm">Add tasks to stay organized and productive</p>
            </div>
          )}
        </div>
      )}

      {/* GOALS */}
      {activeSection === "goals" && (
        <div className="px-4 space-y-4">
          <button onClick={() => setShowAddGoal(!showAddGoal)} className="w-full bg-gradient-to-r from-purple-500 to-violet-600 text-white rounded-2xl py-3 text-sm font-semibold">
            🎯 Set New Goal
          </button>

          {showAddGoal && (
            <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm`}>
              <h3 className="font-semibold mb-3">New Goal</h3>
              <input type="text" placeholder="Goal title..." value={newGoal.title || ""}
                onChange={e => setNewGoal({...newGoal, title: e.target.value})}
                className={`w-full rounded-xl border px-3 py-2 text-sm mb-2 ${dm ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400" : "bg-gray-50 border-gray-200"} focus:outline-none focus:ring-2 focus:ring-purple-400`} />
              <textarea placeholder="Describe your goal..." value={newGoal.description || ""}
                onChange={e => setNewGoal({...newGoal, description: e.target.value})} rows={2}
                className={`w-full rounded-xl border px-3 py-2 text-sm mb-2 resize-none ${dm ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400" : "bg-gray-50 border-gray-200"} focus:outline-none focus:ring-2 focus:ring-purple-400`} />
              <input type="date" value={newGoal.targetDate || ""}
                onChange={e => setNewGoal({...newGoal, targetDate: e.target.value})}
                className={`w-full rounded-xl border px-3 py-2 text-sm mb-3 ${dm ? "bg-gray-700 border-gray-600 text-white" : "bg-gray-50 border-gray-200"} focus:outline-none focus:ring-2 focus:ring-purple-400`} />
              <div className="mb-3">
                <label className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"} mb-1 block`}>Milestones</label>
                <div className="flex gap-2 mb-2">
                  <input type="text" placeholder="Add milestone..." value={newMilestone}
                    onChange={e => setNewMilestone(e.target.value)}
                    className={`flex-1 rounded-xl border px-3 py-2 text-sm ${dm ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400" : "bg-gray-50 border-gray-200"} focus:outline-none focus:ring-2 focus:ring-purple-400`} />
                  <button onClick={() => {
                    if (newMilestone.trim()) {
                      setNewGoal({...newGoal, milestones: [...(newGoal.milestones || []), { text: newMilestone, completed: false }]});
                      setNewMilestone("");
                    }
                  }} className="bg-purple-600 text-white px-3 rounded-xl text-sm">+</button>
                </div>
                {(newGoal.milestones || []).map((m, i) => (
                  <div key={i} className="flex items-center gap-2 mb-1">
                    <span className="text-purple-500 text-xs">•</span>
                    <span className={`text-xs flex-1 ${dm ? "text-gray-300" : "text-gray-700"}`}>{m.text}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <button onClick={addGoal} className="flex-1 bg-purple-600 text-white rounded-xl py-2 text-sm font-medium">Save Goal</button>
                <button onClick={() => setShowAddGoal(false)} className={`flex-1 ${dm ? "bg-gray-700 text-gray-300" : "bg-gray-100 text-gray-600"} rounded-xl py-2 text-sm font-medium`}>Cancel</button>
              </div>
            </div>
          )}

          {goals.map(goal => (
            <div key={goal.id} className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm`}>
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-sm">{goal.title}</h3>
                <span className="text-sm font-bold text-purple-600">{goal.progress}%</span>
              </div>
              <p className={`text-xs ${dm ? "text-gray-400" : "text-gray-600"} mb-2`}>{goal.description}</p>
              {goal.targetDate && <p className={`text-xs ${dm ? "text-gray-500" : "text-gray-400"} mb-3`}>Target: {goal.targetDate}</p>}
              <div className={`h-2 ${dm ? "bg-gray-700" : "bg-gray-100"} rounded-full overflow-hidden mb-3`}>
                <div className="h-full bg-purple-500 rounded-full transition-all" style={{ width: `${goal.progress}%` }} />
              </div>
              {goal.milestones.length > 0 && (
                <div>
                  <p className={`text-xs font-medium ${dm ? "text-gray-300" : "text-gray-700"} mb-2`}>Milestones:</p>
                  {goal.milestones.map((m, i) => (
                    <button key={i} onClick={() => toggleMilestone(goal.id, i)}
                      className="flex items-center gap-2 w-full text-left mb-1.5">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${m.completed ? "bg-purple-500 border-purple-500 text-white" : dm ? "border-gray-600" : "border-gray-300"}`}>
                        {m.completed && <span className="text-xs">✓</span>}
                      </div>
                      <span className={`text-xs ${m.completed ? "line-through text-gray-400" : dm ? "text-gray-300" : "text-gray-700"}`}>{m.text}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          {goals.length === 0 && !showAddGoal && (
            <div className={`text-center py-12 ${dm ? "text-gray-400" : "text-gray-400"}`}>
              <div className="text-4xl mb-3">🎯</div>
              <p className="font-medium">No goals set yet</p>
              <p className="text-sm">Set meaningful goals to drive your growth!</p>
            </div>
          )}
        </div>
      )}

      {/* QUOTES */}
      {activeSection === "quotes" && (
        <div className="px-4 space-y-4">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-8 text-white text-center">
            <p className="text-4xl mb-6">💬</p>
            <p className="text-lg font-medium italic leading-relaxed mb-4">"{motivationalQuotes[quoteIndex].text}"</p>
            <p className="text-purple-300 font-medium">— {motivationalQuotes[quoteIndex].author}</p>
          </div>
          <button onClick={() => setQuoteIndex((quoteIndex + 1) % motivationalQuotes.length)}
            className="w-full bg-indigo-600 text-white rounded-2xl py-3 text-sm font-semibold">
            ✨ Next Quote
          </button>
          <div className="space-y-3">
            <h3 className={`text-sm font-semibold ${dm ? "text-gray-300" : "text-gray-700"}`}>All Quotes ({motivationalQuotes.length})</h3>
            {motivationalQuotes.map((q, i) => (
              <div key={i} className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm`}>
                <p className={`text-sm italic leading-relaxed ${dm ? "text-gray-200" : "text-gray-800"} mb-2`}>"{q.text}"</p>
                <p className={`text-xs font-medium ${dm ? "text-gray-400" : "text-gray-500"}`}>— {q.author}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
