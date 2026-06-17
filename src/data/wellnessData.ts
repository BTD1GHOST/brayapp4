export const motivationalQuotes = [
  { text: "Your body can stand almost anything. It's your mind that you have to convince.", author: "Unknown" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Take care of your body. It's the only place you have to live.", author: "Jim Rohn" },
  { text: "It is not about being the best. It is about being better than you were yesterday.", author: "Unknown" },
  { text: "Success is the sum of small efforts repeated day in and day out.", author: "Robert Collier" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "The only bad workout is the one that didn't happen.", author: "Unknown" },
  { text: "Don't wish for a good body, work for it.", author: "Unknown" },
  { text: "Your health is an investment, not an expense.", author: "Unknown" },
  { text: "Fall seven times, stand up eight.", author: "Japanese Proverb" },
  { text: "The groundwork for all happiness is good health.", author: "Leigh Hunt" },
  { text: "An early-morning walk is a blessing for the whole day.", author: "Henry David Thoreau" },
  { text: "He who has health has hope, and he who has hope has everything.", author: "Arabian Proverb" },
  { text: "Physical fitness is not only one of the most important keys to a healthy body, it is the basis of dynamic and creative intellectual activity.", author: "John F. Kennedy" },
  { text: "A healthy outside starts from the inside.", author: "Robert Urich" },
  { text: "Strength does not come from physical capacity. It comes from an indomitable will.", author: "Mahatma Gandhi" },
  { text: "Exercise is king. Nutrition is queen. Put them together and you've got a kingdom.", author: "Jack LaLanne" },
  { text: "You don't have to be great to start, but you have to start to be great.", author: "Zig Ziglar" },
  { text: "Pain is temporary. Glory is forever.", author: "Unknown" },
  { text: "The difference between try and triumph is just a little umph!", author: "Marvin Phillips" },
];

export const habitCategories = [
  { id: "health", name: "Health & Fitness", icon: "💪", color: "green" },
  { id: "nutrition", name: "Nutrition", icon: "🥗", color: "emerald" },
  { id: "spiritual", name: "Spiritual", icon: "✝️", color: "purple" },
  { id: "mindset", name: "Mindset", icon: "🧠", color: "blue" },
  { id: "productivity", name: "Productivity", icon: "⚡", color: "yellow" },
  { id: "sleep", name: "Sleep & Recovery", icon: "😴", color: "indigo" },
];

export const defaultHabits = [
  { id: "h001", name: "Drink 8 glasses of water", category: "health", target: 1, unit: "day", icon: "💧" },
  { id: "h002", name: "Morning exercise", category: "health", target: 1, unit: "day", icon: "🏃" },
  { id: "h003", name: "Eat 5 servings of vegetables", category: "nutrition", target: 5, unit: "servings", icon: "🥦" },
  { id: "h004", name: "Daily Bible reading", category: "spiritual", target: 1, unit: "day", icon: "📖" },
  { id: "h005", name: "Morning prayer/devotion", category: "spiritual", target: 1, unit: "day", icon: "🙏" },
  { id: "h006", name: "Meditation/mindfulness", category: "mindset", target: 10, unit: "minutes", icon: "🧘" },
  { id: "h007", name: "7-9 hours of sleep", category: "sleep", target: 1, unit: "day", icon: "😴" },
  { id: "h008", name: "No processed food", category: "nutrition", target: 1, unit: "day", icon: "🚫" },
  { id: "h009", name: "Read/learn something new", category: "productivity", target: 20, unit: "minutes", icon: "📚" },
  { id: "h010", name: "Gratitude journaling", category: "mindset", target: 3, unit: "items", icon: "📝" },
  { id: "h011", name: "Walk 8,000 steps", category: "health", target: 8000, unit: "steps", icon: "👣" },
  { id: "h012", name: "No social media before 9am", category: "mindset", target: 1, unit: "day", icon: "📵" },
];

export const journalPrompts = [
  "What am I grateful for today?",
  "What is one thing I accomplished today that I'm proud of?",
  "What challenge did I face today and how did I handle it?",
  "What is one area where I showed up for myself today?",
  "What does my body need from me right now?",
  "What would I tell my past self from one year ago?",
  "What are 3 things that brought me joy today?",
  "How did I nourish my spirit today?",
  "What habit am I building and how is it going?",
  "What does my ideal healthy life look like in 6 months?",
  "What fears do I need to release to move forward?",
  "How can I show more grace to myself this week?",
  "What Scripture verse speaks to my heart today and why?",
  "What is one thing I want to improve about my health journey?",
  "Who inspired me today and why?",
  "What boundaries do I need to set for my wellbeing?",
  "How am I honoring God with my body today?",
  "What am I looking forward to tomorrow?",
  "What made me smile today?",
  "What did I learn about myself this week?",
];

export const prayerPrompts = [
  "Lord, help me to honor You with my body today...",
  "Father, give me strength and discipline to pursue health...",
  "God, I pray for wisdom in my food choices today...",
  "Lord, thank You for the gift of this body. Help me to steward it well...",
  "Father, remove any discouragement I feel on this journey...",
  "God, help me to see myself through Your eyes today...",
  "Lord, I surrender my health goals to You...",
  "Father, give me energy and motivation to be active today...",
  "God, thank You for every small victory and progress made...",
  "Lord, help me to trust the process and not compare myself to others...",
];

export const taskCategories = [
  { id: "work", name: "Work", color: "blue", icon: "💼" },
  { id: "health", name: "Health & Wellness", color: "green", icon: "💪" },
  { id: "personal", name: "Personal", color: "purple", icon: "🏠" },
  { id: "spiritual", name: "Spiritual", color: "indigo", icon: "✝️" },
  { id: "nutrition", name: "Nutrition & Meal Prep", color: "emerald", icon: "🥗" },
  { id: "fitness", name: "Fitness Goals", color: "orange", icon: "🏃" },
];

export const moodOptions = [
  { value: 5, emoji: "😄", label: "Amazing", color: "text-green-500" },
  { value: 4, emoji: "🙂", label: "Good", color: "text-lime-500" },
  { value: 3, emoji: "😐", label: "Neutral", color: "text-yellow-500" },
  { value: 2, emoji: "😔", label: "Low", color: "text-orange-500" },
  { value: 1, emoji: "😢", label: "Struggling", color: "text-red-500" },
];
