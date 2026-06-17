import { useState, useEffect } from "react";
import { saveData, loadData } from "../utils/storage";
import { foodDatabase, recipes, mealPlanWeek } from "../data/nutritionData";
import { format } from "date-fns";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface FoodLog {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  quantity: number;
  meal: string;
  time: string;
}

interface DailyLog {
  [date: string]: {
    foods: FoodLog[];
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    water: number;
  }
}

interface NutritionModuleProps {
  darkMode: boolean;
}

export default function NutritionModule({ darkMode }: NutritionModuleProps) {
  const [activeSection, setActiveSection] = useState<"log" | "water" | "recipes" | "mealplan" | "macros">("log");
  const [dailyLog, setDailyLog] = useState<DailyLog>({});
  const [selectedDate] = useState(format(new Date(), "yyyy-MM-dd"));
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMeal, setSelectedMeal] = useState("Breakfast");
  const [waterGlasses, setWaterGlasses] = useState(0);
  const [selectedRecipe, setSelectedRecipe] = useState<null | typeof recipes[0]>(null);
  const [recipeFilter, setRecipeFilter] = useState("All");
  const [calorieGoal] = useState(1500);

  const dm = darkMode;
  const today = selectedDate;
  const todayData = dailyLog[today] || { foods: [], calories: 0, protein: 0, carbs: 0, fat: 0, water: 0 };

  useEffect(() => {
    const log = loadData<DailyLog>("nutrition_log", {});
    setDailyLog(log);
    const waterData = loadData<{ daily: Record<string, number> }>("water_intake", { daily: {} });
    setWaterGlasses(waterData.daily[today] || 0);
  }, [today]);

  const saveDailyLog = (newLog: DailyLog) => {
    setDailyLog(newLog);
    saveData("nutrition_log", newLog);
  };

  const addFood = (food: typeof foodDatabase[0]) => {
    const entry: FoodLog = {
      id: Date.now().toString(),
      name: food.name,
      calories: food.calories,
      protein: food.protein,
      carbs: food.carbs,
      fat: food.fat,
      quantity: 1,
      meal: selectedMeal,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };
    const existing = dailyLog[today] || { foods: [], calories: 0, protein: 0, carbs: 0, fat: 0, water: 0 };
    const updated: DailyLog = {
      ...dailyLog,
      [today]: {
        ...existing,
        foods: [...existing.foods, entry],
        calories: existing.calories + food.calories,
        protein: existing.protein + food.protein,
        carbs: existing.carbs + food.carbs,
        fat: existing.fat + food.fat,
      }
    };
    saveDailyLog(updated);
    setSearchQuery("");
  };

  const removeFood = (id: string) => {
    const existing = dailyLog[today];
    if (!existing) return;
    const food = existing.foods.find(f => f.id === id);
    if (!food) return;
    const updated: DailyLog = {
      ...dailyLog,
      [today]: {
        ...existing,
        foods: existing.foods.filter(f => f.id !== id),
        calories: Math.max(0, existing.calories - food.calories),
        protein: Math.max(0, existing.protein - food.protein),
        carbs: Math.max(0, existing.carbs - food.carbs),
        fat: Math.max(0, existing.fat - food.fat),
      }
    };
    saveDailyLog(updated);
  };

  const updateWater = (glasses: number) => {
    setWaterGlasses(glasses);
    const waterData = loadData<{ daily: Record<string, number> }>("water_intake", { daily: {} });
    const updated = { daily: { ...waterData.daily, [today]: glasses } };
    saveData("water_intake", updated);
    const log = dailyLog;
    if (log[today]) {
      saveDailyLog({ ...log, [today]: { ...log[today], water: glasses } });
    }
  };

  const filteredFoods = foodDatabase.filter(f =>
    f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.category.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 20);

  const filteredRecipes = recipeFilter === "All" ? recipes : recipes.filter(r => r.category === recipeFilter || r.tags.includes(recipeFilter.toLowerCase()));

  const macroChartData = [
    { name: "Protein", current: Math.round(todayData.protein), goal: 120, color: "#7c3aed" },
    { name: "Carbs", current: Math.round(todayData.carbs), goal: 150, color: "#0ea5e9" },
    { name: "Fat", current: Math.round(todayData.fat), goal: 55, color: "#f59e0b" },
  ];

  const weeklyCalorieData = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dateStr = format(d, "yyyy-MM-dd");
    return {
      day: format(d, "EEE"),
      calories: dailyLog[dateStr]?.calories || 0
    };
  });

  const sections = [
    { id: "log", label: "📝 Food Log" },
    { id: "water", label: "💧 Water" },
    { id: "recipes", label: "🍽️ Recipes" },
    { id: "mealplan", label: "📅 Meal Plan" },
    { id: "macros", label: "📊 Macros" },
  ];

  const meals = ["Breakfast", "Lunch", "Dinner", "Snack"];
  const mealIcons: Record<string, string> = { Breakfast: "🌅", Lunch: "☀️", Dinner: "🌙", Snack: "🍎" };

  return (
    <div className={`pb-24 md:pb-8 ${dm ? "text-white" : "text-gray-900"}`}>
      <div className="px-4 pt-6 pb-3">
        <h1 className="text-2xl font-bold">🥗 Nutrition Hub</h1>
        <p className={`text-sm ${dm ? "text-gray-400" : "text-gray-500"}`}>{format(new Date(), "MMMM d, yyyy")}</p>
      </div>

      {/* Macro Summary Banner */}
      <div className="mx-4 mb-4 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-4 text-white">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold">Today's Calories</span>
          <span className="text-sm">{todayData.calories} / {calorieGoal}</span>
        </div>
        <div className="h-2 bg-white/30 rounded-full mb-3 overflow-hidden">
          <div className="h-full bg-white rounded-full" style={{ width: `${Math.min((todayData.calories / calorieGoal) * 100, 100)}%` }} />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center">
            <div className="font-bold">{Math.round(todayData.protein)}g</div>
            <div className="text-xs text-emerald-200">Protein</div>
          </div>
          <div className="text-center">
            <div className="font-bold">{Math.round(todayData.carbs)}g</div>
            <div className="text-xs text-emerald-200">Carbs</div>
          </div>
          <div className="text-center">
            <div className="font-bold">{Math.round(todayData.fat)}g</div>
            <div className="text-xs text-emerald-200">Fat</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4 mb-4 flex gap-2 overflow-x-auto pb-1">
        {sections.map(s => (
          <button key={s.id} onClick={() => setActiveSection(s.id as typeof activeSection)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${activeSection === s.id ? "bg-emerald-600 text-white" : dm ? "bg-gray-800 text-gray-300" : "bg-gray-100 text-gray-600"}`}>
            {s.label}
          </button>
        ))}
      </div>

      {/* FOOD LOG */}
      {activeSection === "log" && (
        <div className="px-4 space-y-4">
          {/* Meal Selector */}
          <div className="flex gap-2">
            {meals.map(meal => (
              <button key={meal} onClick={() => setSelectedMeal(meal)}
                className={`flex-1 py-2 rounded-xl text-xs font-medium transition-all ${selectedMeal === meal ? "bg-emerald-600 text-white" : dm ? "bg-gray-800 text-gray-300" : "bg-gray-100 text-gray-600"}`}>
                {mealIcons[meal]} {meal}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search food database..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className={`w-full rounded-2xl border px-4 py-3 text-sm pr-10 ${dm ? "bg-gray-800 border-gray-700 text-white placeholder-gray-400" : "bg-white border-gray-200 placeholder-gray-400"} focus:outline-none focus:ring-2 focus:ring-emerald-400`}
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          </div>

          {/* Food results */}
          {searchQuery && (
            <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl overflow-hidden shadow-sm`}>
              {filteredFoods.length === 0 ? (
                <div className="p-4 text-center text-sm text-gray-400">No foods found</div>
              ) : (
                filteredFoods.map(food => (
                  <div key={food.id} className={`flex items-center justify-between px-4 py-3 border-b ${dm ? "border-gray-700" : "border-gray-50"} last:border-0`}>
                    <div className="flex-1">
                      <div className="text-sm font-medium">{food.name}</div>
                      <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>{food.servingSize} • P:{food.protein}g C:{food.carbs}g F:{food.fat}g</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-emerald-600">{food.calories} cal</span>
                      <button onClick={() => addFood(food)} className="bg-emerald-500 text-white text-xs px-3 py-1 rounded-lg font-medium active:scale-95">+Add</button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Today's log by meal */}
          {meals.map(meal => {
            const mealFoods = todayData.foods.filter(f => f.meal === meal);
            if (mealFoods.length === 0) return null;
            const mealCals = mealFoods.reduce((sum, f) => sum + f.calories, 0);
            return (
              <div key={meal} className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl overflow-hidden shadow-sm`}>
                <div className={`flex justify-between items-center px-4 py-2.5 ${dm ? "bg-gray-700/50" : "bg-gray-50"}`}>
                  <span className="text-sm font-semibold">{mealIcons[meal]} {meal}</span>
                  <span className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>{mealCals} cal</span>
                </div>
                {mealFoods.map(food => (
                  <div key={food.id} className={`flex items-center justify-between px-4 py-2.5 border-t ${dm ? "border-gray-700" : "border-gray-50"}`}>
                    <div>
                      <div className="text-sm">{food.name}</div>
                      <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>{food.time}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-emerald-600">{food.calories} cal</span>
                      <button onClick={() => removeFood(food.id)} className="text-red-400 text-sm">✕</button>
                    </div>
                  </div>
                ))}
              </div>
            );
          })}

          {todayData.foods.length === 0 && (
            <div className={`text-center py-12 ${dm ? "text-gray-400" : "text-gray-400"}`}>
              <div className="text-4xl mb-3">🍽️</div>
              <p className="font-medium">No foods logged yet</p>
              <p className="text-sm">Search and add foods to track your nutrition</p>
            </div>
          )}
        </div>
      )}

      {/* WATER TRACKER */}
      {activeSection === "water" && (
        <div className="px-4 space-y-4">
          <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-6 shadow-sm text-center`}>
            <div className="text-6xl mb-2">💧</div>
            <div className="text-4xl font-bold text-blue-500 mb-1">{waterGlasses}</div>
            <div className={`text-sm ${dm ? "text-gray-400" : "text-gray-500"} mb-6`}>of 8 glasses today</div>
            <div className="grid grid-cols-8 gap-2 mb-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <button key={i} onClick={() => updateWater(i < waterGlasses ? i : i + 1)}
                  className={`h-12 rounded-xl transition-all active:scale-90 ${i < waterGlasses ? "bg-blue-400 shadow-lg shadow-blue-200" : dm ? "bg-gray-700" : "bg-gray-100"}`}>
                  <span className="text-lg">{i < waterGlasses ? "💧" : "○"}</span>
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <button onClick={() => updateWater(Math.max(0, waterGlasses - 1))}
                className={`flex-1 py-3 rounded-xl text-sm font-medium ${dm ? "bg-gray-700 text-gray-300" : "bg-gray-100 text-gray-600"}`}>
                - Remove
              </button>
              <button onClick={() => updateWater(Math.min(8, waterGlasses + 1))}
                className="flex-1 py-3 bg-blue-500 text-white rounded-xl text-sm font-medium">
                + Add Glass
              </button>
            </div>
          </div>

          <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-blue-50 border-blue-100"} border rounded-2xl p-4`}>
            <h3 className={`text-sm font-semibold ${dm ? "text-white" : "text-blue-900"} mb-3`}>💡 Hydration Tips</h3>
            {["Drink a glass of water first thing in the morning", "Set reminders every 2 hours to drink water", "Eat water-rich foods (cucumbers, watermelon)", "Drink a glass before each meal to reduce appetite", "Carry a reusable water bottle everywhere", "Flavor with lemon, cucumber, or mint if plain water is boring"].map((tip, i) => (
              <div key={i} className="flex items-start gap-2 mb-2">
                <span className="text-blue-400">💧</span>
                <span className={`text-xs ${dm ? "text-gray-300" : "text-blue-800"}`}>{tip}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RECIPES */}
      {activeSection === "recipes" && (
        <div className="px-4 space-y-4">
          {selectedRecipe ? (
            <div>
              <button onClick={() => setSelectedRecipe(null)} className={`flex items-center gap-2 text-sm ${dm ? "text-gray-300" : "text-gray-600"} mb-4`}>
                ← Back to Recipes
              </button>
              <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm`}>
                <h2 className="text-xl font-bold mb-1">{selectedRecipe.name}</h2>
                <p className={`text-sm ${dm ? "text-gray-400" : "text-gray-500"} mb-4`}>{selectedRecipe.category} • {selectedRecipe.prepTime + selectedRecipe.cookTime} min • {selectedRecipe.servings} servings</p>
                <div className="grid grid-cols-4 gap-2 mb-4">
                  {[{ label: "Calories", value: selectedRecipe.calories }, { label: "Protein", value: `${selectedRecipe.protein}g` }, { label: "Carbs", value: `${selectedRecipe.carbs}g` }, { label: "Fat", value: `${selectedRecipe.fat}g` }].map((n, i) => (
                    <div key={i} className={`${dm ? "bg-gray-700" : "bg-gray-50"} rounded-xl p-2 text-center`}>
                      <div className="font-bold text-emerald-600 text-sm">{n.value}</div>
                      <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>{n.label}</div>
                    </div>
                  ))}
                </div>
                <div className="mb-4">
                  <h3 className="font-semibold mb-2">📋 Ingredients</h3>
                  {selectedRecipe.ingredients.map((ing, i) => (
                    <div key={i} className="flex items-start gap-2 mb-1">
                      <span className="text-emerald-500">•</span>
                      <span className={`text-sm ${dm ? "text-gray-300" : "text-gray-700"}`}>{ing}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <h3 className="font-semibold mb-2">👨‍🍳 Instructions</h3>
                  {selectedRecipe.instructions.map((step, i) => (
                    <div key={i} className="flex items-start gap-3 mb-2">
                      <span className="w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">{i + 1}</span>
                      <span className={`text-sm ${dm ? "text-gray-300" : "text-gray-700"}`}>{step}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1 mt-3">
                  {selectedRecipe.tags.map(tag => (
                    <span key={tag} className={`text-xs ${dm ? "bg-gray-700 text-gray-300" : "bg-gray-100 text-gray-600"} px-2 py-1 rounded-full`}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {["All", "Breakfast", "Lunch", "Dinner", "high-protein", "low-carb", "quick"].map(f => (
                  <button key={f} onClick={() => setRecipeFilter(f)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap ${recipeFilter === f ? "bg-emerald-600 text-white" : dm ? "bg-gray-800 text-gray-300" : "bg-gray-100 text-gray-600"}`}>
                    {f}
                  </button>
                ))}
              </div>
              <p className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>Showing {filteredRecipes.length} of {recipes.length}+ recipes (300-500 calories, high-protein)</p>
              <div className="space-y-3">
                {filteredRecipes.map(recipe => (
                  <button key={recipe.id} onClick={() => setSelectedRecipe(recipe)}
                    className={`w-full text-left ${dm ? "bg-gray-800 border-gray-700 hover:bg-gray-750" : "bg-white border-gray-100 hover:bg-gray-50"} border rounded-2xl p-4 shadow-sm active:scale-95 transition-all`}>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-sm">{recipe.name}</h3>
                        <p className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>{recipe.category} • {recipe.prepTime + recipe.cookTime} min</p>
                      </div>
                      <div className="text-right">
                        <div className="text-emerald-600 font-bold text-sm">{recipe.calories} cal</div>
                        <div className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>{recipe.protein}g protein</div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {recipe.tags.slice(0, 3).map(tag => (
                        <span key={tag} className={`text-xs ${dm ? "bg-gray-700 text-gray-400" : "bg-emerald-50 text-emerald-700"} px-2 py-0.5 rounded-full`}>{tag}</span>
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* MEAL PLAN */}
      {activeSection === "mealplan" && (
        <div className="px-4 space-y-3">
          <p className={`text-sm ${dm ? "text-gray-400" : "text-gray-500"}`}>7-day optimized meal plan for weight loss</p>
          {mealPlanWeek.map((day, i) => (
            <div key={i} className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl overflow-hidden shadow-sm`}>
              <div className={`px-4 py-2.5 ${dm ? "bg-gray-700/50" : "bg-emerald-50"}`}>
                <span className="font-semibold text-sm">{day.day}</span>
              </div>
              {Object.entries(day.meals).map(([mealType, meal]) => (
                <div key={mealType} className={`flex items-center justify-between px-4 py-2.5 border-t ${dm ? "border-gray-700" : "border-gray-50"}`}>
                  <div>
                    <div className={`text-xs font-medium ${dm ? "text-gray-400" : "text-gray-500"} capitalize`}>{mealType}</div>
                    <div className="text-sm">{(meal as { name: string; calories: number; time: string }).name}</div>
                    <div className={`text-xs ${dm ? "text-gray-500" : "text-gray-400"}`}>{(meal as { name: string; calories: number; time: string }).time}</div>
                  </div>
                  <div className="text-sm font-bold text-emerald-600">{(meal as { name: string; calories: number; time: string }).calories} cal</div>
                </div>
              ))}
              <div className={`flex justify-between items-center px-4 py-2.5 ${dm ? "bg-gray-700/30" : "bg-gray-50/80"} border-t ${dm ? "border-gray-700" : "border-gray-100"}`}>
                <span className={`text-xs font-medium ${dm ? "text-gray-400" : "text-gray-500"}`}>Daily Total</span>
                <span className="text-sm font-bold text-emerald-700">
                  {Object.values(day.meals).reduce((sum, m) => sum + (m as { calories: number }).calories, 0)} cal
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MACROS */}
      {activeSection === "macros" && (
        <div className="px-4 space-y-4">
          <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm`}>
            <h3 className="font-semibold mb-3 text-sm">Today's Macro Breakdown</h3>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={macroChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke={dm ? "#374151" : "#f0f0f0"} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: dm ? "#9ca3af" : "#6b7280" }} />
                <YAxis tick={{ fontSize: 11, fill: dm ? "#9ca3af" : "#6b7280" }} />
                <Tooltip contentStyle={{ backgroundColor: dm ? "#1f2937" : "#fff", border: "none", borderRadius: "8px", fontSize: "12px" }} />
                <Bar dataKey="current" name="Current (g)" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="goal" name="Goal (g)" fill={dm ? "#374151" : "#e5e7eb"} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm`}>
            <h3 className="font-semibold mb-3 text-sm">Weekly Calorie Trend</h3>
            <ResponsiveContainer width="100%" height={150}>
              <BarChart data={weeklyCalorieData}>
                <CartesianGrid strokeDasharray="3 3" stroke={dm ? "#374151" : "#f0f0f0"} />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: dm ? "#9ca3af" : "#6b7280" }} />
                <YAxis tick={{ fontSize: 11, fill: dm ? "#9ca3af" : "#6b7280" }} />
                <Tooltip contentStyle={{ backgroundColor: dm ? "#1f2937" : "#fff", border: "none", borderRadius: "8px", fontSize: "12px" }} />
                <Bar dataKey="calories" name="Calories" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm`}>
            <h3 className="font-semibold mb-3 text-sm">📊 Macro Targets</h3>
            {[
              { name: "Protein", current: Math.round(todayData.protein), goal: 120, unit: "g", color: "bg-violet-500", tip: "Supports muscle maintenance and satiety" },
              { name: "Carbohydrates", current: Math.round(todayData.carbs), goal: 150, unit: "g", color: "bg-blue-500", tip: "Primary energy source for exercise" },
              { name: "Fat", current: Math.round(todayData.fat), goal: 55, unit: "g", color: "bg-yellow-500", tip: "Essential for hormones and absorption" },
              { name: "Fiber", current: 0, goal: 25, unit: "g", color: "bg-green-500", tip: "Supports digestion and fullness" },
            ].map((macro, i) => (
              <div key={i} className="mb-4 last:mb-0">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium">{macro.name}</span>
                  <span className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>{macro.current} / {macro.goal}{macro.unit}</span>
                </div>
                <div className={`h-2 ${dm ? "bg-gray-700" : "bg-gray-100"} rounded-full overflow-hidden mb-1`}>
                  <div className={`h-full ${macro.color} rounded-full transition-all`} style={{ width: `${Math.min((macro.current / macro.goal) * 100, 100)}%` }} />
                </div>
                <p className={`text-xs ${dm ? "text-gray-500" : "text-gray-400"}`}>{macro.tip}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
