export interface Exercise {
  id: string;
  name: string;
  category: string;
  muscleGroups: string[];
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  equipment: string;
  instructions: string[];
  sets?: number;
  reps?: string;
  duration?: string;
  caloriesBurned: number;
}

export interface WorkoutPlan {
  id: string;
  name: string;
  description: string;
  duration: string;
  daysPerWeek: number;
  level: string;
  schedule: {
    day: string;
    focus: string;
    exercises: string[];
    restDay?: boolean;
  }[];
}

export const exercises: Exercise[] = [
  // Upper Body
  { id: "e001", name: "Push-Ups", category: "Upper Body", muscleGroups: ["Chest", "Triceps", "Shoulders"], difficulty: "Beginner", equipment: "None", caloriesBurned: 7, sets: 3, reps: "10-15", instructions: ["Start in plank position with hands shoulder-width apart", "Lower body until chest nearly touches floor", "Push back up to starting position", "Keep core tight throughout"] },
  { id: "e002", name: "Wide-Grip Push-Ups", category: "Upper Body", muscleGroups: ["Chest", "Shoulders"], difficulty: "Beginner", equipment: "None", caloriesBurned: 7, sets: 3, reps: "10-12", instructions: ["Hands wider than shoulder-width", "Lower chest to floor", "Push back up", "Focus on chest contraction"] },
  { id: "e003", name: "Tricep Dips", category: "Upper Body", muscleGroups: ["Triceps", "Shoulders"], difficulty: "Beginner", equipment: "Chair", caloriesBurned: 6, sets: 3, reps: "12-15", instructions: ["Sit on edge of chair", "Hands gripping edge", "Lower body by bending elbows", "Push back up to start"] },
  { id: "e004", name: "Diamond Push-Ups", category: "Upper Body", muscleGroups: ["Triceps", "Chest"], difficulty: "Intermediate", equipment: "None", caloriesBurned: 8, sets: 3, reps: "8-12", instructions: ["Form diamond with thumbs and index fingers", "Keep elbows close to body", "Lower slowly", "Push up explosively"] },
  { id: "e005", name: "Inverted Row (Table Row)", category: "Upper Body", muscleGroups: ["Back", "Biceps"], difficulty: "Beginner", equipment: "Table", caloriesBurned: 6, sets: 3, reps: "8-12", instructions: ["Lie under sturdy table", "Grip edge with overhand grip", "Pull chest up to table", "Lower with control"] },
  { id: "e006", name: "Pike Push-Ups", category: "Upper Body", muscleGroups: ["Shoulders", "Triceps"], difficulty: "Intermediate", equipment: "None", caloriesBurned: 8, sets: 3, reps: "8-10", instructions: ["Start in downward dog position", "Bend elbows and lower head toward floor", "Push back up", "Focus on shoulder engagement"] },
  // Core
  { id: "e007", name: "Plank", category: "Core", muscleGroups: ["Core", "Shoulders"], difficulty: "Beginner", equipment: "None", caloriesBurned: 4, sets: 3, duration: "30-60 sec", instructions: ["Forearms on floor, shoulders over elbows", "Body in straight line", "Engage core and glutes", "Breathe steadily"] },
  { id: "e008", name: "Bicycle Crunches", category: "Core", muscleGroups: ["Core", "Obliques"], difficulty: "Beginner", equipment: "None", caloriesBurned: 8, sets: 3, reps: "20 (each side)", instructions: ["Lie on back, hands behind head", "Bring opposite elbow to knee", "Extend other leg", "Alternate sides in pedaling motion"] },
  { id: "e009", name: "Mountain Climbers", category: "Core", muscleGroups: ["Core", "Legs", "Cardio"], difficulty: "Intermediate", equipment: "None", caloriesBurned: 10, sets: 3, duration: "30 sec", instructions: ["Start in push-up position", "Drive knees toward chest alternately", "Maintain level hips", "Move as fast as controlled"] },
  { id: "e010", name: "Russian Twists", category: "Core", muscleGroups: ["Core", "Obliques"], difficulty: "Intermediate", equipment: "None", caloriesBurned: 7, sets: 3, reps: "20", instructions: ["Sit with feet off floor", "Lean back slightly", "Twist torso side to side", "Touch floor beside each hip"] },
  { id: "e011", name: "Dead Bug", category: "Core", muscleGroups: ["Core", "Lower Back"], difficulty: "Intermediate", equipment: "None", caloriesBurned: 4, sets: 3, reps: "10 each side", instructions: ["Lie on back, arms up, knees at 90°", "Slowly lower opposite arm and leg", "Keep lower back pressed to floor", "Return and repeat other side"] },
  { id: "e012", name: "Side Plank", category: "Core", muscleGroups: ["Obliques", "Core"], difficulty: "Intermediate", equipment: "None", caloriesBurned: 4, sets: 3, duration: "20-30 sec each", instructions: ["Side lying, one forearm on floor", "Lift hips to form straight line", "Keep core braced", "Hold, then switch sides"] },
  // Lower Body
  { id: "e013", name: "Bodyweight Squats", category: "Lower Body", muscleGroups: ["Quads", "Glutes", "Hamstrings"], difficulty: "Beginner", equipment: "None", caloriesBurned: 8, sets: 3, reps: "15-20", instructions: ["Stand feet shoulder-width", "Sit back and down", "Thighs parallel to floor", "Drive through heels to stand"] },
  { id: "e014", name: "Reverse Lunges", category: "Lower Body", muscleGroups: ["Quads", "Glutes", "Hamstrings"], difficulty: "Beginner", equipment: "None", caloriesBurned: 8, sets: 3, reps: "12 each leg", instructions: ["Stand tall", "Step one foot back", "Lower back knee to floor", "Push front foot to return"] },
  { id: "e015", name: "Glute Bridges", category: "Lower Body", muscleGroups: ["Glutes", "Hamstrings"], difficulty: "Beginner", equipment: "None", caloriesBurned: 6, sets: 3, reps: "15-20", instructions: ["Lie on back, knees bent", "Drive hips up squeezing glutes", "Hold 2 seconds at top", "Lower with control"] },
  { id: "e016", name: "Jump Squats", category: "Lower Body", muscleGroups: ["Quads", "Glutes", "Cardio"], difficulty: "Intermediate", equipment: "None", caloriesBurned: 12, sets: 3, reps: "10-12", instructions: ["Squat down", "Explode upward jumping", "Land softly", "Immediately go into next rep"] },
  { id: "e017", name: "Single-Leg Deadlift", category: "Lower Body", muscleGroups: ["Hamstrings", "Glutes", "Balance"], difficulty: "Intermediate", equipment: "None", caloriesBurned: 5, sets: 3, reps: "10 each leg", instructions: ["Stand on one leg", "Hinge at hip, extending other leg back", "Keep back flat", "Return to standing"] },
  { id: "e018", name: "Wall Sit", category: "Lower Body", muscleGroups: ["Quads", "Glutes"], difficulty: "Beginner", equipment: "Wall", caloriesBurned: 5, duration: "30-60 sec", instructions: ["Back against wall", "Slide down to 90° knee bend", "Hold position", "Keep feet flat on floor"] },
  // Cardio
  { id: "e019", name: "Jumping Jacks", category: "Cardio", muscleGroups: ["Full Body", "Cardio"], difficulty: "Beginner", equipment: "None", caloriesBurned: 8, sets: 3, duration: "30 sec", instructions: ["Stand feet together", "Jump spreading feet wide while raising arms", "Jump back to start", "Maintain rhythm"] },
  { id: "e020", name: "High Knees", category: "Cardio", muscleGroups: ["Legs", "Core", "Cardio"], difficulty: "Beginner", equipment: "None", caloriesBurned: 10, sets: 3, duration: "30 sec", instructions: ["Run in place", "Drive knees up to hip height", "Pump arms opposite to legs", "Land on balls of feet"] },
  { id: "e021", name: "Burpees", category: "Cardio", muscleGroups: ["Full Body", "Cardio"], difficulty: "Intermediate", equipment: "None", caloriesBurned: 15, sets: 3, reps: "8-10", instructions: ["Stand, then squat and place hands on floor", "Jump feet back to push-up position", "Do one push-up", "Jump feet to hands, then jump up with arms overhead"] },
  { id: "e022", name: "Box Step-Ups", category: "Cardio", muscleGroups: ["Legs", "Glutes", "Cardio"], difficulty: "Beginner", equipment: "Step/Chair", caloriesBurned: 9, sets: 3, reps: "15 each leg", instructions: ["Stand in front of step", "Step up with one foot", "Bring other foot up", "Step back down alternating"] },
];

export const workoutPlans: WorkoutPlan[] = [
  {
    id: "wp001", name: "Beginner Fat Burn", description: "Perfect for starting your fitness journey. Focus on building habit and burning calories.",
    duration: "4 weeks", daysPerWeek: 4, level: "Beginner",
    schedule: [
      { day: "Monday", focus: "Upper Body + Core", exercises: ["e001", "e003", "e007", "e008", "e019"] },
      { day: "Tuesday", focus: "Lower Body", exercises: ["e013", "e014", "e015", "e018", "e020"] },
      { day: "Wednesday", focus: "Rest Day", exercises: [], restDay: true },
      { day: "Thursday", focus: "Full Body Circuit", exercises: ["e001", "e013", "e007", "e019", "e020"] },
      { day: "Friday", focus: "Core + Cardio", exercises: ["e007", "e008", "e009", "e019", "e021"] },
      { day: "Saturday", focus: "Active Recovery", exercises: [], restDay: true },
      { day: "Sunday", focus: "Rest Day", exercises: [], restDay: true }
    ]
  },
  {
    id: "wp002", name: "Intermediate HIIT", description: "High-intensity training to maximize calorie burn and build lean muscle.",
    duration: "6 weeks", daysPerWeek: 5, level: "Intermediate",
    schedule: [
      { day: "Monday", focus: "Push Day", exercises: ["e001", "e002", "e004", "e006", "e007"] },
      { day: "Tuesday", focus: "Legs + HIIT", exercises: ["e013", "e014", "e016", "e017", "e021"] },
      { day: "Wednesday", focus: "Core Intensive", exercises: ["e007", "e008", "e009", "e010", "e011", "e012"] },
      { day: "Thursday", focus: "Pull + Upper", exercises: ["e005", "e003", "e019", "e020", "e022"] },
      { day: "Friday", focus: "Full Body Burn", exercises: ["e021", "e016", "e001", "e009", "e020"] },
      { day: "Saturday", focus: "Active Recovery / Walk", exercises: [], restDay: true },
      { day: "Sunday", focus: "Rest Day", exercises: [], restDay: true }
    ]
  }
];

export const weightLossProgram = {
  title: "90-Day Rapid Weight Loss Program",
  phases: [
    {
      phase: 1,
      name: "Foundation & Detox",
      weeks: "Weeks 1-4",
      goal: "Establish habits, reduce inflammation, initial weight loss",
      calorieTarget: 1500,
      proteinTarget: 120,
      carbTarget: 120,
      fatTarget: 55,
      keyPrinciples: [
        "Eliminate processed foods and added sugars",
        "Drink 8-10 glasses of water daily",
        "Eat within an 8-hour window (intermittent fasting 16:8)",
        "Walk at least 8,000 steps per day",
        "Sleep 7-9 hours nightly"
      ],
      weeklyGoals: [
        { week: 1, weightLossTarget: "2-3 lbs", focus: "Hydration and sugar detox" },
        { week: 2, weightLossTarget: "1-2 lbs", focus: "Meal timing and portion control" },
        { week: 3, weightLossTarget: "1-2 lbs", focus: "Adding structured exercise" },
        { week: 4, weightLossTarget: "1-2 lbs", focus: "Habit consolidation" }
      ]
    },
    {
      phase: 2,
      name: "Acceleration",
      weeks: "Weeks 5-8",
      goal: "Increase metabolic rate, add muscle, accelerate fat loss",
      calorieTarget: 1400,
      proteinTarget: 140,
      carbTarget: 100,
      fatTarget: 50,
      keyPrinciples: [
        "Add strength training 3-4x per week",
        "Cycle calories (lower on rest days, higher on workout days)",
        "Include 2 high-intensity cardio sessions per week",
        "Track all food intake meticulously",
        "Add supplements: protein powder, omega-3, vitamin D"
      ],
      weeklyGoals: [
        { week: 5, weightLossTarget: "1.5-2 lbs", focus: "Strength training introduction" },
        { week: 6, weightLossTarget: "1-1.5 lbs", focus: "HIIT cardio addition" },
        { week: 7, weightLossTarget: "1-1.5 lbs", focus: "Calorie cycling" },
        { week: 8, weightLossTarget: "1-2 lbs", focus: "Midpoint assessment" }
      ]
    },
    {
      phase: 3,
      name: "Transformation",
      weeks: "Weeks 9-12",
      goal: "Maximum fat loss, muscle definition, establish long-term habits",
      calorieTarget: 1350,
      proteinTarget: 150,
      carbTarget: 90,
      fatTarget: 48,
      keyPrinciples: [
        "Compound lifting 4x per week",
        "3-4 cardio sessions (mix HIIT and steady-state)",
        "Strict meal prep every Sunday",
        "Body recomposition focus",
        "Stress management and recovery priority"
      ],
      weeklyGoals: [
        { week: 9, weightLossTarget: "1-1.5 lbs", focus: "Peak intensity training" },
        { week: 10, weightLossTarget: "1-1.5 lbs", focus: "Nutrient timing optimization" },
        { week: 11, weightLossTarget: "0.5-1 lb", focus: "Deload and recovery week" },
        { week: 12, weightLossTarget: "1-1.5 lbs", focus: "Final push and celebration" }
      ]
    }
  ]
};
