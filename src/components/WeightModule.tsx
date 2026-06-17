import { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { saveData, loadData } from "../utils/storage";
import { weightLossProgram } from "../data/fitnessData";
import { format, parseISO } from "date-fns";

interface WeightEntry {
  date: string;
  weight: number;
  waist?: number;
  hips?: number;
  chest?: number;
  arms?: number;
  thighs?: number;
  notes?: string;
}

interface WeightModuleProps {
  darkMode: boolean;
}

export default function WeightModule({ darkMode }: WeightModuleProps) {
  const [entries, setEntries] = useState<WeightEntry[]>([]);
  const [activeSection, setActiveSection] = useState<"tracker" | "program" | "measurements" | "bmr">("tracker");
  const [showAddForm, setShowAddForm] = useState(false);
  const [form, setForm] = useState<WeightEntry>({
    date: format(new Date(), "yyyy-MM-dd"),
    weight: 0,
    waist: undefined, hips: undefined, chest: undefined, arms: undefined, thighs: undefined, notes: ""
  });
  const [height, setHeight] = useState(65);
  const [age, setAge] = useState(30);
  const [sex, setSex] = useState<"male" | "female">("female");
  const [activity, setActivity] = useState(1.375);

  useEffect(() => {
    const data = loadData<{ entries: WeightEntry[] }>("weight_entries", { entries: [] });
    setEntries(data.entries);
    const profile = loadData<{ height: number; age: number; sex: string; activity: number }>("profile", { height: 65, age: 30, sex: "female", activity: 1.375 });
    setHeight(profile.height);
    setAge(profile.age);
    setSex(profile.sex as "male" | "female");
    setActivity(profile.activity);
  }, []);

  const saveEntries = (newEntries: WeightEntry[]) => {
    setEntries(newEntries);
    saveData("weight_entries", { entries: newEntries });
  };

  const addEntry = () => {
    if (!form.weight || form.weight <= 0) return;
    const updated = [...entries.filter(e => e.date !== form.date), { ...form }].sort((a, b) => a.date.localeCompare(b.date));
    saveEntries(updated);
    setShowAddForm(false);
    setForm({ date: format(new Date(), "yyyy-MM-dd"), weight: 0, notes: "" });
  };

  const deleteEntry = (date: string) => {
    saveEntries(entries.filter(e => e.date !== date));
  };

  const latest = entries.length > 0 ? entries[entries.length - 1] : null;
  const first = entries.length > 0 ? entries[0] : null;
  const totalLoss = first && latest ? (first.weight - latest.weight).toFixed(1) : null;

  const bmr = sex === "female"
    ? 655 + (4.35 * (latest?.weight || 150)) + (4.7 * height) - (4.7 * age)
    : 66 + (6.23 * (latest?.weight || 150)) + (12.7 * height) - (6.8 * age);
  const tdee = (bmr * activity).toFixed(0);
  const calorieDeficit = (parseFloat(tdee) - 500).toFixed(0);

  const chartData = entries.slice(-30).map(e => ({
    date: format(parseISO(e.date), "MMM d"),
    weight: e.weight
  }));

  const dm = darkMode;

  const sections = [
    { id: "tracker", label: "📊 Tracker" },
    { id: "program", label: "🗓️ Program" },
    { id: "measurements", label: "📏 Measurements" },
    { id: "bmr", label: "🔥 Calculator" },
  ];

  return (
    <div className={`pb-24 md:pb-8 ${dm ? "text-white" : "text-gray-900"}`}>
      <div className="px-4 pt-6 pb-3">
        <h1 className="text-2xl font-bold">⚖️ Weight Journey</h1>
        <p className={`text-sm ${dm ? "text-gray-400" : "text-gray-500"}`}>Track, analyze, and reach your goals</p>
      </div>

      {/* Stats Banner */}
      <div className="mx-4 mb-4 grid grid-cols-3 gap-3">
        <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-3 text-center shadow-sm`}>
          <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"} mb-1`}>Current</div>
          <div className="text-lg font-bold text-violet-600">{latest?.weight ?? "--"} <span className="text-xs font-normal">lbs</span></div>
        </div>
        <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-3 text-center shadow-sm`}>
          <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"} mb-1`}>Lost</div>
          <div className={`text-lg font-bold ${totalLoss && parseFloat(totalLoss) > 0 ? "text-green-500" : "text-gray-400"}`}>
            {totalLoss ? `${totalLoss} lbs` : "--"}
          </div>
        </div>
        <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-3 text-center shadow-sm`}>
          <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"} mb-1`}>Entries</div>
          <div className="text-lg font-bold text-blue-500">{entries.length}</div>
        </div>
      </div>

      {/* Section Tabs */}
      <div className="px-4 mb-4 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {sections.map(s => (
          <button
            key={s.id}
            onClick={() => setActiveSection(s.id as typeof activeSection)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              activeSection === s.id
                ? "bg-violet-600 text-white"
                : dm ? "bg-gray-800 text-gray-300" : "bg-gray-100 text-gray-600"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* TRACKER SECTION */}
      {activeSection === "tracker" && (
        <div className="px-4 space-y-4">
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="w-full bg-violet-600 text-white rounded-2xl py-3 font-semibold text-sm active:scale-95 transition-transform"
          >
            + Log Today's Weight
          </button>

          {showAddForm && (
            <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm`}>
              <h3 className="font-semibold mb-3">Add Weight Entry</h3>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <label className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"} mb-1 block`}>Date</label>
                  <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})}
                    className={`w-full rounded-xl border px-3 py-2 text-sm ${dm ? "bg-gray-700 border-gray-600 text-white" : "bg-gray-50 border-gray-200"} focus:outline-none focus:ring-2 focus:ring-violet-400`} />
                </div>
                <div>
                  <label className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"} mb-1 block`}>Weight (lbs)</label>
                  <input type="number" placeholder="150" value={form.weight || ""} onChange={e => setForm({...form, weight: parseFloat(e.target.value)})}
                    className={`w-full rounded-xl border px-3 py-2 text-sm ${dm ? "bg-gray-700 border-gray-600 text-white" : "bg-gray-50 border-gray-200"} focus:outline-none focus:ring-2 focus:ring-violet-400`} />
                </div>
              </div>
              <div>
                <label className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"} mb-1 block`}>Notes (optional)</label>
                <input type="text" placeholder="How are you feeling?" value={form.notes} onChange={e => setForm({...form, notes: e.target.value})}
                  className={`w-full rounded-xl border px-3 py-2 text-sm ${dm ? "bg-gray-700 border-gray-600 text-white" : "bg-gray-50 border-gray-200"} focus:outline-none focus:ring-2 focus:ring-violet-400`} />
              </div>
              <div className="flex gap-2 mt-3">
                <button onClick={addEntry} className="flex-1 bg-violet-600 text-white rounded-xl py-2 text-sm font-medium">Save</button>
                <button onClick={() => setShowAddForm(false)} className={`flex-1 ${dm ? "bg-gray-700 text-gray-300" : "bg-gray-100 text-gray-600"} rounded-xl py-2 text-sm font-medium`}>Cancel</button>
              </div>
            </div>
          )}

          {chartData.length > 1 && (
            <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm`}>
              <h3 className="font-semibold mb-3 text-sm">Weight Trend (Last 30 Days)</h3>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={dm ? "#374151" : "#f0f0f0"} />
                  <XAxis dataKey="date" tick={{ fontSize: 10, fill: dm ? "#9ca3af" : "#6b7280" }} />
                  <YAxis tick={{ fontSize: 10, fill: dm ? "#9ca3af" : "#6b7280" }} domain={["auto", "auto"]} />
                  <Tooltip contentStyle={{ backgroundColor: dm ? "#1f2937" : "#fff", border: "1px solid #e5e7eb", borderRadius: "8px", fontSize: "12px" }} />
                  <Line type="monotone" dataKey="weight" stroke="#7c3aed" strokeWidth={2} dot={{ fill: "#7c3aed", r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}

          {entries.length > 0 && (
            <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl shadow-sm overflow-hidden`}>
              <div className="px-4 py-3 border-b border-gray-700/20">
                <h3 className="font-semibold text-sm">Recent Entries</h3>
              </div>
              {entries.slice().reverse().slice(0, 10).map(entry => (
                <div key={entry.date} className={`flex items-center justify-between px-4 py-3 border-b ${dm ? "border-gray-700" : "border-gray-50"} last:border-0`}>
                  <div>
                    <div className="text-sm font-medium">{format(parseISO(entry.date), "MMM d, yyyy")}</div>
                    {entry.notes && <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>{entry.notes}</div>}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-violet-600">{entry.weight} lbs</span>
                    <button onClick={() => deleteEntry(entry.date)} className="text-red-400 text-xs hover:text-red-600">✕</button>
                  </div>
                </div>
              ))}
            </div>
          )}
          {entries.length === 0 && (
            <div className={`text-center py-12 ${dm ? "text-gray-400" : "text-gray-400"}`}>
              <div className="text-4xl mb-3">⚖️</div>
              <p className="font-medium">No entries yet</p>
              <p className="text-sm">Log your first weight to get started!</p>
            </div>
          )}
        </div>
      )}

      {/* PROGRAM SECTION */}
      {activeSection === "program" && (
        <div className="px-4 space-y-4">
          <div className="bg-gradient-to-r from-violet-600 to-purple-700 rounded-2xl p-5 text-white">
            <h2 className="text-lg font-bold">{weightLossProgram.title}</h2>
            <p className="text-purple-200 text-sm mt-1">Evidence-based 3-month rapid weight loss system</p>
          </div>
          {weightLossProgram.phases.map((phase, i) => (
            <div key={i} className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm`}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white font-bold">{phase.phase}</div>
                <div>
                  <h3 className="font-bold">{phase.name}</h3>
                  <p className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>{phase.weeks}</p>
                </div>
              </div>
              <p className={`text-sm ${dm ? "text-gray-300" : "text-gray-600"} mb-3`}>{phase.goal}</p>
              <div className="grid grid-cols-2 gap-2 mb-3">
                <div className={`${dm ? "bg-gray-700" : "bg-violet-50"} rounded-xl p-2 text-center`}>
                  <div className="text-violet-600 font-bold">{phase.calorieTarget}</div>
                  <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>Cal/day</div>
                </div>
                <div className={`${dm ? "bg-gray-700" : "bg-green-50"} rounded-xl p-2 text-center`}>
                  <div className="text-green-600 font-bold">{phase.proteinTarget}g</div>
                  <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>Protein</div>
                </div>
              </div>
              <div>
                <p className={`text-xs font-semibold ${dm ? "text-gray-300" : "text-gray-700"} mb-2`}>Key Principles:</p>
                {phase.keyPrinciples.map((p, j) => (
                  <div key={j} className="flex items-start gap-2 mb-1">
                    <span className="text-violet-500 text-xs mt-0.5">✓</span>
                    <span className={`text-xs ${dm ? "text-gray-400" : "text-gray-600"}`}>{p}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 border-t border-gray-700/20 pt-3">
                <p className={`text-xs font-semibold ${dm ? "text-gray-300" : "text-gray-700"} mb-2`}>Weekly Targets:</p>
                {phase.weeklyGoals.map((w, j) => (
                  <div key={j} className="flex justify-between items-center mb-1">
                    <span className={`text-xs ${dm ? "text-gray-400" : "text-gray-600"}`}>Week {w.week}: {w.focus}</span>
                    <span className="text-xs font-medium text-green-500">-{w.weightLossTarget}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MEASUREMENTS SECTION */}
      {activeSection === "measurements" && (
        <div className="px-4 space-y-4">
          <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm`}>
            <h3 className="font-semibold mb-3">📏 Log Body Measurements</h3>
            <div className="grid grid-cols-2 gap-3">
              {["waist", "hips", "chest", "arms", "thighs"].map(measurement => (
                <div key={measurement}>
                  <label className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"} capitalize mb-1 block`}>{measurement} (inches)</label>
                  <input
                    type="number"
                    placeholder="0"
                    value={(form as unknown as Record<string, number | string | undefined>)[measurement] || ""}
                    onChange={e => setForm({...form, [measurement]: parseFloat(e.target.value)})}
                    className={`w-full rounded-xl border px-3 py-2 text-sm ${dm ? "bg-gray-700 border-gray-600 text-white" : "bg-gray-50 border-gray-200"} focus:outline-none focus:ring-2 focus:ring-violet-400`}
                  />
                </div>
              ))}
              <div>
                <label className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"} mb-1 block`}>Weight (lbs)</label>
                <input
                  type="number"
                  placeholder="0"
                  value={form.weight || ""}
                  onChange={e => setForm({...form, weight: parseFloat(e.target.value)})}
                  className={`w-full rounded-xl border px-3 py-2 text-sm ${dm ? "bg-gray-700 border-gray-600 text-white" : "bg-gray-50 border-gray-200"} focus:outline-none focus:ring-2 focus:ring-violet-400`}
                />
              </div>
            </div>
            <button onClick={addEntry} className="w-full bg-violet-600 text-white rounded-xl py-2.5 text-sm font-medium mt-3">
              Save Measurements
            </button>
          </div>

          <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm`}>
            <h3 className="font-semibold mb-3">📸 Photo Progress Tips</h3>
            {["Take photos on the same day each week (e.g., Monday morning)", "Use the same lighting, location, and pose", "Wear the same or similar clothing", "Take front, side, and back photos", "Compare monthly for best results"].map((tip, i) => (
              <div key={i} className="flex items-start gap-2 mb-2">
                <span className="text-violet-500 font-bold text-sm">•</span>
                <span className={`text-sm ${dm ? "text-gray-300" : "text-gray-600"}`}>{tip}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* BMR CALCULATOR */}
      {activeSection === "bmr" && (
        <div className="px-4 space-y-4">
          <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm`}>
            <h3 className="font-semibold mb-4">🔥 Metabolism Calculator</h3>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"} mb-1 block`}>Height (inches)</label>
                <input type="number" value={height} onChange={e => { setHeight(parseFloat(e.target.value)); saveData("profile", { height: parseFloat(e.target.value), age, sex, activity }); }}
                  className={`w-full rounded-xl border px-3 py-2 text-sm ${dm ? "bg-gray-700 border-gray-600 text-white" : "bg-gray-50 border-gray-200"} focus:outline-none focus:ring-2 focus:ring-violet-400`} />
              </div>
              <div>
                <label className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"} mb-1 block`}>Age (years)</label>
                <input type="number" value={age} onChange={e => { setAge(parseFloat(e.target.value)); saveData("profile", { height, age: parseFloat(e.target.value), sex, activity }); }}
                  className={`w-full rounded-xl border px-3 py-2 text-sm ${dm ? "bg-gray-700 border-gray-600 text-white" : "bg-gray-50 border-gray-200"} focus:outline-none focus:ring-2 focus:ring-violet-400`} />
              </div>
            </div>
            <div className="mb-3">
              <label className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"} mb-1 block`}>Biological Sex</label>
              <div className="flex gap-2">
                {(["female", "male"] as const).map(s => (
                  <button key={s} onClick={() => setSex(s)}
                    className={`flex-1 py-2 rounded-xl text-sm font-medium capitalize ${sex === s ? "bg-violet-600 text-white" : dm ? "bg-gray-700 text-gray-300" : "bg-gray-100 text-gray-600"}`}>
                    {s === "female" ? "👩 Female" : "👨 Male"}
                  </button>
                ))}
              </div>
            </div>
            <div className="mb-4">
              <label className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"} mb-1 block`}>Activity Level</label>
              <select value={activity} onChange={e => setActivity(parseFloat(e.target.value))}
                className={`w-full rounded-xl border px-3 py-2 text-sm ${dm ? "bg-gray-700 border-gray-600 text-white" : "bg-gray-50 border-gray-200"} focus:outline-none focus:ring-2 focus:ring-violet-400`}>
                <option value={1.2}>Sedentary (little/no exercise)</option>
                <option value={1.375}>Light (1-3 days/week)</option>
                <option value={1.55}>Moderate (3-5 days/week)</option>
                <option value={1.725}>Active (6-7 days/week)</option>
                <option value={1.9}>Very Active (2x/day)</option>
              </select>
            </div>
          </div>

          <div className="bg-gradient-to-r from-violet-600 to-purple-700 rounded-2xl p-5 text-white">
            <h3 className="font-semibold mb-4">Your Results</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "BMR (Resting)", value: `${Math.round(bmr)} cal`, desc: "Calories at rest" },
                { label: "TDEE (Daily)", value: `${tdee} cal`, desc: "Total daily burn" },
                { label: "Weight Loss", value: `${calorieDeficit} cal`, desc: "500 cal deficit" },
                { label: "Weekly Loss", value: `~1 lb/week`, desc: "Safe rate" },
              ].map((r, i) => (
                <div key={i} className="bg-white/20 rounded-xl p-3">
                  <div className="text-purple-200 text-xs mb-1">{r.label}</div>
                  <div className="text-white font-bold">{r.value}</div>
                  <div className="text-purple-300 text-xs">{r.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-blue-50 border-blue-100"} border rounded-2xl p-4`}>
            <p className={`text-xs ${dm ? "text-gray-300" : "text-blue-700"}`}>
              💡 <strong>Note:</strong> These calculations use the Harris-Benedict equation. For best results, log your actual weight regularly and adjust calories based on real-world progress. Consult a healthcare professional before starting any diet program.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
