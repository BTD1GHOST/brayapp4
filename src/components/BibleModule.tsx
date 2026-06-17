import { useState, useEffect } from "react";
import { saveData, loadData } from "../utils/storage";
import { bibleBooks, bibleChapterCounts, keyVerses, readingPlans, devotionals } from "../data/bibleData";
import { format } from "date-fns";

interface BibleModuleProps {
  darkMode: boolean;
}

interface ReadingProgress {
  [planId: string]: {
    currentDay: number;
    completedDays: number[];
    startDate: string;
  }
}

interface PrayerEntry {
  id: string;
  date: string;
  prompt: string;
  content: string;
  answered?: boolean;
}

export default function BibleModule({ darkMode }: BibleModuleProps) {
  const [activeSection, setActiveSection] = useState<"devotional" | "bible" | "plans" | "prayer" | "search">("devotional");
  const [selectedBook, setSelectedBook] = useState("John");
  const [selectedChapter, setSelectedChapter] = useState(3);
  const [readingProgress, setReadingProgress] = useState<ReadingProgress>({});
  const [prayerEntries, setPrayerEntries] = useState<PrayerEntry[]>([]);
  const [newPrayer, setNewPrayer] = useState("");
  const [selectedPrayerPrompt, setSelectedPrayerPrompt] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<typeof keyVerses>([]);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [showAddPrayer, setShowAddPrayer] = useState(false);
  const [favoriteVerses, setFavoriteVerses] = useState<typeof keyVerses>([]);

  const dm = darkMode;
  const today = format(new Date(), "yyyy-MM-dd");
  const dayOfWeek = new Date().getDay();
  const todayDevotional = devotionals[dayOfWeek];

  const prayerPrompts = [
    "Lord, I come to You today needing...",
    "Father, I'm grateful for...",
    "God, help me to trust You with...",
    "Lord, please guide me in...",
    "Father, I pray for healing in...",
    "God, strengthen my faith as I face...",
    "Lord, help me to forgive...",
    "Father, your Word says... I'm believing...",
  ];

  useEffect(() => {
    const progress = loadData<ReadingProgress>("reading_progress", {});
    setReadingProgress(progress);
    const prayers = loadData<PrayerEntry[]>("prayer_journal", []);
    setPrayerEntries(prayers);
    const favorites = loadData<typeof keyVerses>("favorite_verses", []);
    setFavoriteVerses(favorites);
  }, []);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.length < 2) {
      setSearchResults([]);
      return;
    }
    const q = query.toLowerCase();
    const results = keyVerses.filter(v =>
      v.text.toLowerCase().includes(q) ||
      v.book.toLowerCase().includes(q) ||
      `${v.book} ${v.chapter}:${v.verse}`.toLowerCase().includes(q)
    );
    setSearchResults(results);
  };

  const addToFavorites = (verse: typeof keyVerses[0]) => {
    const alreadySaved = favoriteVerses.some(v => v.book === verse.book && v.chapter === verse.chapter && v.verse === verse.verse);
    let updated;
    if (alreadySaved) {
      updated = favoriteVerses.filter(v => !(v.book === verse.book && v.chapter === verse.chapter && v.verse === verse.verse));
    } else {
      updated = [...favoriteVerses, verse];
    }
    setFavoriteVerses(updated);
    saveData("favorite_verses", updated);
  };

  const isFavorite = (verse: typeof keyVerses[0]) =>
    favoriteVerses.some(v => v.book === verse.book && v.chapter === verse.chapter && v.verse === verse.verse);

  const savePrayer = () => {
    if (!newPrayer.trim()) return;
    const entry: PrayerEntry = {
      id: Date.now().toString(),
      date: today,
      prompt: selectedPrayerPrompt,
      content: newPrayer,
    };
    const updated = [entry, ...prayerEntries];
    setPrayerEntries(updated);
    saveData("prayer_journal", updated);
    setNewPrayer("");
    setSelectedPrayerPrompt("");
    setShowAddPrayer(false);
  };

  const markPrayerAnswered = (id: string) => {
    const updated = prayerEntries.map(p => p.id === id ? { ...p, answered: !p.answered } : p);
    setPrayerEntries(updated);
    saveData("prayer_journal", updated);
  };

  const startPlan = (planId: string) => {
    const updated = {
      ...readingProgress,
      [planId]: { currentDay: 1, completedDays: [], startDate: today }
    };
    setReadingProgress(updated);
    saveData("reading_progress", updated);
    setSelectedPlan(planId);
  };

  const markDayComplete = (planId: string, day: number) => {
    const plan = readingProgress[planId] || { currentDay: 1, completedDays: [], startDate: today };
    const completedDays = plan.completedDays.includes(day)
      ? plan.completedDays.filter(d => d !== day)
      : [...plan.completedDays, day];
    const updated = {
      ...readingProgress,
      [planId]: { ...plan, completedDays, currentDay: Math.max(...completedDays, 0) + 1 }
    };
    setReadingProgress(updated);
    saveData("reading_progress", updated);
  };

  // Simulated chapter content - key passages
  const getChapterContent = () => {
    const chapterVerses = keyVerses.filter(v => v.book === selectedBook && v.chapter === selectedChapter);
    if (chapterVerses.length > 0) {
      return chapterVerses;
    }
    // Return placeholder for books not in our key verses
    return [{
      book: selectedBook,
      chapter: selectedChapter,
      verse: 1,
      text: `[${selectedBook} Chapter ${selectedChapter}] - This chapter is available in your physical Bible. Our app includes key highlighted verses. Use the Search tab to find specific passages in our verse database, or explore the Devotional section for curated daily readings.`
    }];
  };

  const sections = [
    { id: "devotional", label: "✝️ Devotional" },
    { id: "bible", label: "📖 Bible" },
    { id: "search", label: "🔍 Search" },
    { id: "plans", label: "📅 Plans" },
    { id: "prayer", label: "🙏 Prayer" },
  ];

  return (
    <div className={`pb-24 md:pb-8 ${dm ? "text-white" : "text-gray-900"}`}>
      <div className="px-4 pt-6 pb-3">
        <h1 className="text-2xl font-bold">✝️ Spiritual Wellness</h1>
        <p className={`text-sm ${dm ? "text-gray-400" : "text-gray-500"}`}>KJV Bible, Devotionals & Prayer Journal</p>
      </div>

      {/* Tabs */}
      <div className="px-4 mb-4 flex gap-2 overflow-x-auto pb-1">
        {sections.map(s => (
          <button key={s.id} onClick={() => setActiveSection(s.id as typeof activeSection)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap ${activeSection === s.id ? "bg-purple-600 text-white" : dm ? "bg-gray-800 text-gray-300" : "bg-gray-100 text-gray-600"}`}>
            {s.label}
          </button>
        ))}
      </div>

      {/* DEVOTIONAL */}
      {activeSection === "devotional" && (
        <div className="px-4 space-y-4">
          <div className="bg-gradient-to-br from-violet-700 to-indigo-800 rounded-2xl p-5 text-white">
            <p className="text-purple-300 text-xs font-medium uppercase tracking-wider mb-2">Today's Devotional</p>
            <h2 className="text-xl font-bold mb-3">{todayDevotional.title}</h2>
            <div className="bg-white/15 rounded-xl p-4 mb-4">
              <p className="text-purple-100 italic leading-relaxed">"{todayDevotional.verse}"</p>
              <p className="text-purple-300 text-xs mt-2 font-medium">— {todayDevotional.reference}</p>
            </div>
            <h3 className="font-semibold mb-2 text-purple-200 text-sm">📖 Reflection</h3>
            <p className="text-purple-100 text-sm leading-relaxed mb-4">{todayDevotional.reflection}</p>
            <h3 className="font-semibold mb-2 text-purple-200 text-sm">🙏 Prayer</h3>
            <p className="text-purple-100 text-sm italic leading-relaxed">{todayDevotional.prayer}</p>
          </div>

          <h3 className={`font-semibold text-sm ${dm ? "text-gray-300" : "text-gray-700"} px-1`}>All Devotionals</h3>
          {devotionals.map((dev, i) => (
            <div key={i} className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm`}>
              <div className="flex items-center gap-2 mb-2">
                <span className={`text-xs font-medium ${dm ? "text-purple-400" : "text-purple-600"}`}>{dev.date}</span>
                <span className="text-gray-300">•</span>
                <span className="font-semibold text-sm">{dev.title}</span>
              </div>
              <p className={`text-xs italic ${dm ? "text-gray-300" : "text-gray-600"} mb-1`}>"{dev.verse}"</p>
              <p className={`text-xs ${dm ? "text-purple-400" : "text-purple-600"} font-medium`}>— {dev.reference}</p>
            </div>
          ))}

          <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-amber-50 border-amber-100"} border rounded-2xl p-4`}>
            <h3 className={`font-semibold mb-2 ${dm ? "text-white" : "text-amber-900"}`}>⭐ Favorite Verses ({favoriteVerses.length})</h3>
            {favoriteVerses.length === 0 ? (
              <p className={`text-sm ${dm ? "text-gray-400" : "text-amber-700"}`}>Bookmark verses from the Search or Bible sections</p>
            ) : (
              favoriteVerses.map((v, i) => (
                <div key={i} className={`mb-3 last:mb-0 pb-3 last:pb-0 border-b ${dm ? "border-gray-700" : "border-amber-200"} last:border-0`}>
                  <p className={`text-sm italic ${dm ? "text-gray-300" : "text-amber-800"}`}>"{v.text}"</p>
                  <p className={`text-xs ${dm ? "text-purple-400" : "text-amber-600"} font-medium mt-1`}>— {v.book} {v.chapter}:{v.verse}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* BIBLE READER */}
      {activeSection === "bible" && (
        <div className="px-4 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"} mb-1 block`}>Book</label>
              <select value={selectedBook} onChange={e => { setSelectedBook(e.target.value); setSelectedChapter(1); }}
                className={`w-full rounded-xl border px-3 py-2 text-sm ${dm ? "bg-gray-800 border-gray-700 text-white" : "bg-white border-gray-200"} focus:outline-none focus:ring-2 focus:ring-purple-400`}>
                <optgroup label="Old Testament">
                  {bibleBooks.slice(0, 39).map(book => <option key={book} value={book}>{book}</option>)}
                </optgroup>
                <optgroup label="New Testament">
                  {bibleBooks.slice(39).map(book => <option key={book} value={book}>{book}</option>)}
                </optgroup>
              </select>
            </div>
            <div>
              <label className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"} mb-1 block`}>Chapter</label>
              <select value={selectedChapter} onChange={e => setSelectedChapter(parseInt(e.target.value))}
                className={`w-full rounded-xl border px-3 py-2 text-sm ${dm ? "bg-gray-800 border-gray-700 text-white" : "bg-white border-gray-200"} focus:outline-none focus:ring-2 focus:ring-purple-400`}>
                {Array.from({ length: bibleChapterCounts[selectedBook] || 1 }).map((_, i) => (
                  <option key={i + 1} value={i + 1}>{i + 1}</option>
                ))}
              </select>
            </div>
          </div>

          <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-5 shadow-sm`}>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold">{selectedBook} {selectedChapter}</h2>
              <span className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>King James Version</span>
            </div>
            {getChapterContent().map((verse, i) => (
              <div key={i} className={`flex gap-3 mb-4 pb-4 border-b ${dm ? "border-gray-700" : "border-gray-50"} last:border-0`}>
                <span className="text-purple-500 font-bold text-xs min-w-[20px]">{verse.verse}</span>
                <div className="flex-1">
                  <p className={`text-sm leading-relaxed ${dm ? "text-gray-200" : "text-gray-800"}`}>{verse.text}</p>
                </div>
                <button onClick={() => addToFavorites(verse)} className="text-lg flex-shrink-0">
                  {isFavorite(verse) ? "⭐" : "☆"}
                </button>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setSelectedChapter(Math.max(1, selectedChapter - 1))}
              className={`flex-1 py-2.5 rounded-xl text-sm font-medium ${dm ? "bg-gray-800 text-gray-300" : "bg-gray-100 text-gray-700"}`}
            >← Previous</button>
            <button
              onClick={() => setSelectedChapter(Math.min(bibleChapterCounts[selectedBook], selectedChapter + 1))}
              className="flex-1 py-2.5 bg-purple-600 text-white rounded-xl text-sm font-medium"
            >Next →</button>
          </div>
        </div>
      )}

      {/* SEARCH */}
      {activeSection === "search" && (
        <div className="px-4 space-y-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search verses, topics, books..."
              value={searchQuery}
              onChange={e => handleSearch(e.target.value)}
              className={`w-full rounded-2xl border px-4 py-3 text-sm pr-10 ${dm ? "bg-gray-800 border-gray-700 text-white placeholder-gray-400" : "bg-white border-gray-200 placeholder-gray-400"} focus:outline-none focus:ring-2 focus:ring-purple-400`}
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          </div>

          {searchQuery === "" && (
            <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm`}>
              <h3 className="font-semibold text-sm mb-3">Popular Searches</h3>
              <div className="flex flex-wrap gap-2">
                {["faith", "love", "strength", "peace", "hope", "grace", "prayer", "wisdom", "salvation", "healing"].map(term => (
                  <button key={term} onClick={() => handleSearch(term)}
                    className={`text-xs ${dm ? "bg-gray-700 text-gray-300" : "bg-purple-50 text-purple-700"} px-3 py-1.5 rounded-full capitalize`}>
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {searchResults.length > 0 && (
            <div className="space-y-3">
              <p className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>{searchResults.length} verses found</p>
              {searchResults.map((verse, i) => (
                <div key={i} className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm`}>
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-purple-600">{verse.book} {verse.chapter}:{verse.verse}</span>
                    <button onClick={() => addToFavorites(verse)} className="text-base">{isFavorite(verse) ? "⭐" : "☆"}</button>
                  </div>
                  <p className={`text-sm leading-relaxed italic ${dm ? "text-gray-200" : "text-gray-800"}`}>"{verse.text}"</p>
                </div>
              ))}
            </div>
          )}

          {searchQuery && searchResults.length === 0 && (
            <div className={`text-center py-8 ${dm ? "text-gray-400" : "text-gray-400"}`}>
              <div className="text-3xl mb-2">🔍</div>
              <p className="text-sm">No verses found for "{searchQuery}"</p>
              <p className="text-xs mt-1">Try different keywords or browse the Bible reader</p>
            </div>
          )}
        </div>
      )}

      {/* READING PLANS */}
      {activeSection === "plans" && (
        <div className="px-4 space-y-4">
          {readingPlans.map(plan => {
            const progress = readingProgress[plan.id];
            const completedCount = progress?.completedDays.length || 0;
            const totalDays = plan.schedule.length;
            return (
              <div key={plan.id} className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm`}>
                <h3 className="font-bold mb-1">{plan.name}</h3>
                <p className={`text-sm ${dm ? "text-gray-400" : "text-gray-600"} mb-2`}>{plan.description}</p>
                <p className={`text-xs ${dm ? "text-gray-500" : "text-gray-400"} mb-3`}>📅 {plan.duration}</p>
                {progress && (
                  <div className="mb-3">
                    <div className="flex justify-between text-xs mb-1">
                      <span className={dm ? "text-gray-400" : "text-gray-500"}>Progress</span>
                      <span className="font-medium text-purple-600">{completedCount}/{totalDays} days</span>
                    </div>
                    <div className={`h-2 ${dm ? "bg-gray-700" : "bg-gray-100"} rounded-full overflow-hidden`}>
                      <div className="h-full bg-purple-500 rounded-full" style={{ width: `${(completedCount / totalDays) * 100}%` }} />
                    </div>
                  </div>
                )}
                {selectedPlan === plan.id && progress ? (
                  <div>
                    <h4 className="text-sm font-semibold mb-2">Reading Schedule</h4>
                    {plan.schedule.map(day => (
                      <div key={day.day} className={`flex items-center justify-between py-2 border-b ${dm ? "border-gray-700" : "border-gray-50"} last:border-0`}>
                        <div>
                          <span className="text-xs font-medium text-purple-600">Day {day.day}</span>
                          <div className="text-sm">{day.readings.map(r => `${r.book} ${r.chapters.join(', ')}`).join(' | ')}</div>
                        </div>
                        <button
                          onClick={() => markDayComplete(plan.id, day.day)}
                          className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${progress.completedDays.includes(day.day) ? "bg-purple-500 border-purple-500 text-white" : dm ? "border-gray-600" : "border-gray-300"}`}>
                          {progress.completedDays.includes(day.day) ? "✓" : ""}
                        </button>
                      </div>
                    ))}
                    <button onClick={() => setSelectedPlan(null)} className={`text-sm ${dm ? "text-gray-400" : "text-gray-500"} mt-3`}>← Hide Schedule</button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    {progress ? (
                      <button onClick={() => setSelectedPlan(selectedPlan === plan.id ? null : plan.id)} className="flex-1 py-2 bg-purple-600 text-white rounded-xl text-sm font-medium">
                        View Schedule
                      </button>
                    ) : (
                      <button onClick={() => startPlan(plan.id)} className="flex-1 py-2 bg-purple-600 text-white rounded-xl text-sm font-medium">
                        Start Plan
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* PRAYER JOURNAL */}
      {activeSection === "prayer" && (
        <div className="px-4 space-y-4">
          <button onClick={() => setShowAddPrayer(!showAddPrayer)} className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-2xl py-3 text-sm font-semibold">
            🙏 New Prayer Entry
          </button>

          {showAddPrayer && (
            <div className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm`}>
              <h3 className="font-semibold mb-3">New Prayer</h3>
              <div className="mb-3">
                <label className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"} mb-1 block`}>Prayer Starter (optional)</label>
                <div className="flex flex-wrap gap-1.5">
                  {prayerPrompts.map(prompt => (
                    <button key={prompt} onClick={() => setSelectedPrayerPrompt(selectedPrayerPrompt === prompt ? "" : prompt)}
                      className={`text-xs px-2 py-1 rounded-full transition-all ${selectedPrayerPrompt === prompt ? "bg-purple-600 text-white" : dm ? "bg-gray-700 text-gray-300" : "bg-purple-50 text-purple-700"}`}>
                      {prompt.slice(0, 25)}...
                    </button>
                  ))}
                </div>
              </div>
              {selectedPrayerPrompt && (
                <p className={`text-xs italic ${dm ? "text-purple-400" : "text-purple-600"} mb-2`}>{selectedPrayerPrompt}</p>
              )}
              <textarea
                value={newPrayer}
                onChange={e => setNewPrayer(e.target.value)}
                placeholder="Write your prayer here..."
                rows={4}
                className={`w-full rounded-xl border px-3 py-2 text-sm mb-3 resize-none ${dm ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400" : "bg-gray-50 border-gray-200 placeholder-gray-400"} focus:outline-none focus:ring-2 focus:ring-purple-400`}
              />
              <div className="flex gap-2">
                <button onClick={savePrayer} className="flex-1 bg-purple-600 text-white rounded-xl py-2 text-sm font-medium">Save Prayer</button>
                <button onClick={() => setShowAddPrayer(false)} className={`flex-1 ${dm ? "bg-gray-700 text-gray-300" : "bg-gray-100 text-gray-600"} rounded-xl py-2 text-sm font-medium`}>Cancel</button>
              </div>
            </div>
          )}

          {prayerEntries.length > 0 ? (
            <div className="space-y-3">
              <h3 className={`text-sm font-semibold ${dm ? "text-gray-300" : "text-gray-700"}`}>Prayer Journal ({prayerEntries.length} entries)</h3>
              {prayerEntries.map(prayer => (
                <div key={prayer.id} className={`${dm ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border rounded-2xl p-4 shadow-sm ${prayer.answered ? "border-l-4 border-l-green-500" : ""}`}>
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-xs ${dm ? "text-gray-400" : "text-gray-500"}`}>{format(new Date(prayer.date), "MMMM d, yyyy")}</span>
                    <button onClick={() => markPrayerAnswered(prayer.id)}
                      className={`text-xs px-2 py-1 rounded-full font-medium ${prayer.answered ? "bg-green-100 text-green-600" : dm ? "bg-gray-700 text-gray-400" : "bg-gray-100 text-gray-500"}`}>
                      {prayer.answered ? "✓ Answered" : "Mark Answered"}
                    </button>
                  </div>
                  {prayer.prompt && <p className={`text-xs italic ${dm ? "text-purple-400" : "text-purple-600"} mb-1`}>{prayer.prompt}</p>}
                  <p className={`text-sm leading-relaxed ${dm ? "text-gray-300" : "text-gray-700"}`}>{prayer.content}</p>
                </div>
              ))}
            </div>
          ) : (
            !showAddPrayer && (
              <div className={`text-center py-12 ${dm ? "text-gray-400" : "text-gray-400"}`}>
                <div className="text-4xl mb-3">🙏</div>
                <p className="font-medium">Your prayer journal is empty</p>
                <p className="text-sm">Start writing your prayers above</p>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}
