// KJV Bible - Key books and chapters with full verses
// Fetched from public domain sources

export const bibleBooks = [
  // Old Testament
  "Genesis", "Exodus", "Leviticus", "Numbers", "Deuteronomy",
  "Joshua", "Judges", "Ruth", "1 Samuel", "2 Samuel",
  "1 Kings", "2 Kings", "1 Chronicles", "2 Chronicles", "Ezra",
  "Nehemiah", "Esther", "Job", "Psalms", "Proverbs",
  "Ecclesiastes", "Song of Solomon", "Isaiah", "Jeremiah", "Lamentations",
  "Ezekiel", "Daniel", "Hosea", "Joel", "Amos",
  "Obadiah", "Jonah", "Micah", "Nahum", "Habakkuk",
  "Zephaniah", "Haggai", "Zechariah", "Malachi",
  // New Testament
  "Matthew", "Mark", "Luke", "John", "Acts",
  "Romans", "1 Corinthians", "2 Corinthians", "Galatians", "Ephesians",
  "Philippians", "Colossians", "1 Thessalonians", "2 Thessalonians", "1 Timothy",
  "2 Timothy", "Titus", "Philemon", "Hebrews", "James",
  "1 Peter", "2 Peter", "1 John", "2 John", "3 John",
  "Jude", "Revelation"
];

export const bibleChapterCounts: Record<string, number> = {
  "Genesis": 50, "Exodus": 40, "Leviticus": 27, "Numbers": 36, "Deuteronomy": 34,
  "Joshua": 24, "Judges": 21, "Ruth": 4, "1 Samuel": 31, "2 Samuel": 24,
  "1 Kings": 22, "2 Kings": 25, "1 Chronicles": 29, "2 Chronicles": 36, "Ezra": 10,
  "Nehemiah": 13, "Esther": 10, "Job": 42, "Psalms": 150, "Proverbs": 31,
  "Ecclesiastes": 12, "Song of Solomon": 8, "Isaiah": 66, "Jeremiah": 52, "Lamentations": 5,
  "Ezekiel": 48, "Daniel": 12, "Hosea": 14, "Joel": 3, "Amos": 9,
  "Obadiah": 1, "Jonah": 4, "Micah": 7, "Nahum": 3, "Habakkuk": 3,
  "Zephaniah": 3, "Haggai": 2, "Zechariah": 14, "Malachi": 4,
  "Matthew": 28, "Mark": 16, "Luke": 24, "John": 21, "Acts": 28,
  "Romans": 16, "1 Corinthians": 16, "2 Corinthians": 13, "Galatians": 6, "Ephesians": 6,
  "Philippians": 4, "Colossians": 4, "1 Thessalonians": 5, "2 Thessalonians": 3, "1 Timothy": 6,
  "2 Timothy": 4, "Titus": 3, "Philemon": 1, "Hebrews": 13, "James": 5,
  "1 Peter": 5, "2 Peter": 3, "1 John": 5, "2 John": 1, "3 John": 1,
  "Jude": 1, "Revelation": 22
};

// Key verses embedded for offline use - expanded set
export const keyVerses: Array<{book: string; chapter: number; verse: number; text: string}> = [
  { book: "John", chapter: 3, verse: 16, text: "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life." },
  { book: "Psalms", chapter: 23, verse: 1, text: "The LORD is my shepherd; I shall not want." },
  { book: "Psalms", chapter: 23, verse: 2, text: "He maketh me to lie down in green pastures: he leadeth me beside the still waters." },
  { book: "Psalms", chapter: 23, verse: 3, text: "He restoreth my soul: he leadeth me in the paths of righteousness for his name's sake." },
  { book: "Psalms", chapter: 23, verse: 4, text: "Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me." },
  { book: "Psalms", chapter: 23, verse: 5, text: "Thou preparest a table before me in the presence of mine enemies: thou anointest my head with oil; my cup runneth over." },
  { book: "Psalms", chapter: 23, verse: 6, text: "Surely goodness and mercy shall follow me all the days of my life: and I will dwell in the house of the LORD for ever." },
  { book: "Philippians", chapter: 4, verse: 13, text: "I can do all things through Christ which strengtheneth me." },
  { book: "Romans", chapter: 8, verse: 28, text: "And we know that all things work together for good to them that love God, to them who are the called according to his purpose." },
  { book: "Proverbs", chapter: 3, verse: 5, text: "Trust in the LORD with all thine heart; and lean not unto thine own understanding." },
  { book: "Proverbs", chapter: 3, verse: 6, text: "In all thy ways acknowledge him, and he shall direct thy paths." },
  { book: "Isaiah", chapter: 40, verse: 31, text: "But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint." },
  { book: "Jeremiah", chapter: 29, verse: 11, text: "For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end." },
  { book: "Matthew", chapter: 6, verse: 33, text: "But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you." },
  { book: "Psalms", chapter: 46, verse: 10, text: "Be still, and know that I am God: I will be exalted among the heathen, I will be exalted in the earth." },
  { book: "1 Corinthians", chapter: 13, verse: 4, text: "Charity suffereth long, and is kind; charity envieth not; charity vaunteth not itself, is not puffed up," },
  { book: "1 Corinthians", chapter: 13, verse: 13, text: "And now abideth faith, hope, charity, these three; but the greatest of these is charity." },
  { book: "Ephesians", chapter: 6, verse: 10, text: "Finally, my brethren, be strong in the Lord, and in the power of his might." },
  { book: "Hebrews", chapter: 11, verse: 1, text: "Now faith is the substance of things hoped for, the evidence of things not seen." },
  { book: "James", chapter: 1, verse: 2, text: "My brethren, count it all joy when ye fall into divers temptations;" },
  { book: "Psalms", chapter: 119, verse: 105, text: "Thy word is a lamp unto my feet, and a light unto my path." },
  { book: "Romans", chapter: 12, verse: 2, text: "And be not conformed to this world: but be ye transformed by the renewing of your mind, that ye may prove what is that good, and acceptable, and perfect, will of God." },
  { book: "Galatians", chapter: 5, verse: 22, text: "But the fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith," },
  { book: "Matthew", chapter: 11, verse: 28, text: "Come unto me, all ye that labour and are heavy laden, and I will give you rest." },
  { book: "2 Timothy", chapter: 1, verse: 7, text: "For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind." },
];

export const readingPlans = [
  {
    id: "chronological",
    name: "Chronological Bible",
    description: "Read the Bible in the order events occurred",
    duration: "365 days",
    schedule: [
      { day: 1, readings: [{ book: "Genesis", chapters: [1, 2, 3] }] },
      { day: 2, readings: [{ book: "Genesis", chapters: [4, 5] }] },
      { day: 3, readings: [{ book: "Genesis", chapters: [6, 7, 8, 9] }] },
    ]
  },
  {
    id: "new-testament",
    name: "New Testament in 90 Days",
    description: "Complete the New Testament in 3 months",
    duration: "90 days",
    schedule: [
      { day: 1, readings: [{ book: "Matthew", chapters: [1, 2, 3] }] },
      { day: 2, readings: [{ book: "Matthew", chapters: [4, 5, 6] }] },
      { day: 3, readings: [{ book: "Matthew", chapters: [7, 8, 9] }] },
    ]
  },
  {
    id: "psalms-proverbs",
    name: "Psalms & Proverbs",
    description: "Wisdom and worship - 30 day plan",
    duration: "30 days",
    schedule: [
      { day: 1, readings: [{ book: "Psalms", chapters: [1, 2, 3, 4, 5] }, { book: "Proverbs", chapters: [1] }] },
      { day: 2, readings: [{ book: "Psalms", chapters: [6, 7, 8, 9, 10] }, { book: "Proverbs", chapters: [2] }] },
      { day: 3, readings: [{ book: "Psalms", chapters: [11, 12, 13, 14, 15] }, { book: "Proverbs", chapters: [3] }] },
    ]
  }
];

export const devotionals = [
  {
    date: "Monday",
    title: "Strength in the Lord",
    verse: "I can do all things through Christ which strengtheneth me.",
    reference: "Philippians 4:13",
    reflection: "Today, whatever challenge faces you, remember that your strength comes not from your own abilities but from the One who holds all power. When you feel weak, lean into His strength.",
    prayer: "Lord, help me to rely on Your strength today rather than my own. Guide my steps and give me courage for every task ahead. Amen."
  },
  {
    date: "Tuesday",
    title: "Peace in the Storm",
    verse: "Be still, and know that I am God.",
    reference: "Psalms 46:10",
    reflection: "In the busyness of life, God calls us to pause and recognize His sovereignty. Take moments throughout your day to be still, breathe, and acknowledge His presence.",
    prayer: "Father, quiet my anxious heart today. Remind me that You are in control of all things. Let Your peace that passes understanding guard my heart and mind. Amen."
  },
  {
    date: "Wednesday",
    title: "God's Perfect Plan",
    verse: "For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.",
    reference: "Jeremiah 29:11",
    reflection: "God has a plan for your life that is filled with hope and a future. Even when the path seems unclear, trust that He is working all things together for your good.",
    prayer: "Lord, I trust Your plan for my life even when I cannot see the whole picture. Help me to walk faithfully in the direction You lead. Amen."
  },
  {
    date: "Thursday",
    title: "Renewed Strength",
    verse: "But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles.",
    reference: "Isaiah 40:31",
    reflection: "Waiting can be difficult, but God promises that those who wait on Him will be renewed. Take time today to rest in His presence and allow Him to restore your energy and vision.",
    prayer: "God, teach me the discipline of waiting on You. Renew my strength today that I may soar above my circumstances with eagle's wings. Amen."
  },
  {
    date: "Friday",
    title: "Trust and Direction",
    verse: "Trust in the LORD with all thine heart; and lean not unto thine own understanding.",
    reference: "Proverbs 3:5",
    reflection: "Our human understanding is limited, but God's wisdom is infinite. Surrender your plans to Him and trust that His ways are higher and better than anything we could imagine.",
    prayer: "Lord, I surrender my understanding to Yours today. Guide me in Your perfect wisdom and help me trust You even when I don't understand the why. Amen."
  },
  {
    date: "Saturday",
    title: "Seeking First the Kingdom",
    verse: "But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.",
    reference: "Matthew 6:33",
    reflection: "When we prioritize God's kingdom above our own needs and desires, He promises to provide everything we need. Start each day by seeking Him first.",
    prayer: "Father, help me to make You my first priority today. May my thoughts, words, and actions reflect Your kingdom values. I trust You to provide all that I need. Amen."
  },
  {
    date: "Sunday",
    title: "The Good Shepherd",
    verse: "The LORD is my shepherd; I shall not want.",
    reference: "Psalms 23:1",
    reflection: "As your shepherd, God knows your needs before you even express them. He leads you to places of rest and restoration. Rest in the security of being known and loved by Him.",
    prayer: "Lord, thank You for being my Shepherd. Lead me today in paths of righteousness, and help me trust in Your provision and protection. Amen."
  },
];
