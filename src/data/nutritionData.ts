export interface FoodItem {
  id: string;
  name: string;
  category: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  servingSize: string;
}

export interface Recipe {
  id: string;
  name: string;
  category: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  prepTime: number;
  cookTime: number;
  servings: number;
  ingredients: string[];
  instructions: string[];
  tags: string[];
}

export const foodDatabase: FoodItem[] = [
  // Proteins
  { id: "f001", name: "Chicken Breast (grilled)", category: "Protein", calories: 165, protein: 31, carbs: 0, fat: 3.6, fiber: 0, servingSize: "100g" },
  { id: "f002", name: "Salmon (baked)", category: "Protein", calories: 208, protein: 28, carbs: 0, fat: 10, fiber: 0, servingSize: "100g" },
  { id: "f003", name: "Tuna (canned in water)", category: "Protein", calories: 116, protein: 26, carbs: 0, fat: 1, fiber: 0, servingSize: "100g" },
  { id: "f004", name: "Eggs (whole)", category: "Protein", calories: 155, protein: 13, carbs: 1.1, fat: 11, fiber: 0, servingSize: "100g (2 eggs)" },
  { id: "f005", name: "Egg Whites", category: "Protein", calories: 52, protein: 11, carbs: 0.7, fat: 0.2, fiber: 0, servingSize: "100g" },
  { id: "f006", name: "Greek Yogurt (plain, 0%)", category: "Dairy", calories: 59, protein: 10, carbs: 3.6, fat: 0.4, fiber: 0, servingSize: "100g" },
  { id: "f007", name: "Cottage Cheese (low-fat)", category: "Dairy", calories: 72, protein: 12.5, carbs: 2.7, fat: 1, fiber: 0, servingSize: "100g" },
  { id: "f008", name: "Turkey Breast", category: "Protein", calories: 135, protein: 30, carbs: 0, fat: 1, fiber: 0, servingSize: "100g" },
  { id: "f009", name: "Tilapia (baked)", category: "Protein", calories: 128, protein: 26, carbs: 0, fat: 2.7, fiber: 0, servingSize: "100g" },
  { id: "f010", name: "Shrimp (boiled)", category: "Protein", calories: 99, protein: 24, carbs: 0.2, fat: 0.3, fiber: 0, servingSize: "100g" },
  // Vegetables
  { id: "f011", name: "Broccoli", category: "Vegetable", calories: 34, protein: 2.8, carbs: 6.6, fat: 0.4, fiber: 2.6, servingSize: "100g" },
  { id: "f012", name: "Spinach", category: "Vegetable", calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4, fiber: 2.2, servingSize: "100g" },
  { id: "f013", name: "Kale", category: "Vegetable", calories: 49, protein: 4.3, carbs: 9, fat: 0.9, fiber: 3.6, servingSize: "100g" },
  { id: "f014", name: "Cauliflower", category: "Vegetable", calories: 25, protein: 1.9, carbs: 5, fat: 0.3, fiber: 2, servingSize: "100g" },
  { id: "f015", name: "Bell Peppers (mixed)", category: "Vegetable", calories: 31, protein: 1, carbs: 6, fat: 0.3, fiber: 2.1, servingSize: "100g" },
  { id: "f016", name: "Asparagus", category: "Vegetable", calories: 20, protein: 2.2, carbs: 3.9, fat: 0.1, fiber: 2.1, servingSize: "100g" },
  { id: "f017", name: "Zucchini", category: "Vegetable", calories: 17, protein: 1.2, carbs: 3.1, fat: 0.3, fiber: 1, servingSize: "100g" },
  { id: "f018", name: "Cherry Tomatoes", category: "Vegetable", calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2, fiber: 1.2, servingSize: "100g" },
  { id: "f019", name: "Cucumber", category: "Vegetable", calories: 16, protein: 0.7, carbs: 3.6, fat: 0.1, fiber: 0.5, servingSize: "100g" },
  { id: "f020", name: "Mixed Greens Salad", category: "Vegetable", calories: 20, protein: 1.5, carbs: 3.2, fat: 0.3, fiber: 1.8, servingSize: "100g" },
  // Fruits
  { id: "f021", name: "Apple", category: "Fruit", calories: 52, protein: 0.3, carbs: 14, fat: 0.2, fiber: 2.4, servingSize: "100g" },
  { id: "f022", name: "Banana", category: "Fruit", calories: 89, protein: 1.1, carbs: 23, fat: 0.3, fiber: 2.6, servingSize: "100g" },
  { id: "f023", name: "Blueberries", category: "Fruit", calories: 57, protein: 0.7, carbs: 14, fat: 0.3, fiber: 2.4, servingSize: "100g" },
  { id: "f024", name: "Strawberries", category: "Fruit", calories: 32, protein: 0.7, carbs: 7.7, fat: 0.3, fiber: 2, servingSize: "100g" },
  { id: "f025", name: "Orange", category: "Fruit", calories: 47, protein: 0.9, carbs: 12, fat: 0.1, fiber: 2.4, servingSize: "100g" },
  { id: "f026", name: "Avocado", category: "Fruit", calories: 160, protein: 2, carbs: 9, fat: 15, fiber: 6.7, servingSize: "100g" },
  // Grains & Carbs
  { id: "f027", name: "Brown Rice (cooked)", category: "Grain", calories: 112, protein: 2.6, carbs: 23, fat: 0.9, fiber: 1.8, servingSize: "100g" },
  { id: "f028", name: "Quinoa (cooked)", category: "Grain", calories: 120, protein: 4.4, carbs: 21, fat: 1.9, fiber: 2.8, servingSize: "100g" },
  { id: "f029", name: "Oats (rolled, dry)", category: "Grain", calories: 389, protein: 17, carbs: 66, fat: 7, fiber: 11, servingSize: "100g" },
  { id: "f030", name: "Sweet Potato (baked)", category: "Grain", calories: 86, protein: 1.6, carbs: 20, fat: 0.1, fiber: 3, servingSize: "100g" },
  { id: "f031", name: "Whole Wheat Bread", category: "Grain", calories: 247, protein: 13, carbs: 41, fat: 4.2, fiber: 7, servingSize: "100g" },
  { id: "f032", name: "Lentils (cooked)", category: "Legume", calories: 116, protein: 9, carbs: 20, fat: 0.4, fiber: 7.9, servingSize: "100g" },
  { id: "f033", name: "Black Beans (cooked)", category: "Legume", calories: 132, protein: 8.9, carbs: 24, fat: 0.5, fiber: 8.7, servingSize: "100g" },
  { id: "f034", name: "Chickpeas (cooked)", category: "Legume", calories: 164, protein: 8.9, carbs: 27, fat: 2.6, fiber: 7.6, servingSize: "100g" },
  // Fats & Nuts
  { id: "f035", name: "Almonds", category: "Nuts", calories: 579, protein: 21, carbs: 22, fat: 50, fiber: 12.5, servingSize: "100g" },
  { id: "f036", name: "Walnuts", category: "Nuts", calories: 654, protein: 15, carbs: 14, fat: 65, fiber: 6.7, servingSize: "100g" },
  { id: "f037", name: "Olive Oil", category: "Fats", calories: 884, protein: 0, carbs: 0, fat: 100, fiber: 0, servingSize: "100g" },
  { id: "f038", name: "Peanut Butter (natural)", category: "Nuts", calories: 588, protein: 25, carbs: 20, fat: 50, fiber: 6, servingSize: "100g" },
  // Dairy
  { id: "f039", name: "Skim Milk", category: "Dairy", calories: 34, protein: 3.4, carbs: 5, fat: 0.1, fiber: 0, servingSize: "100g" },
  { id: "f040", name: "Mozzarella (part-skim)", category: "Dairy", calories: 254, protein: 24, carbs: 2.8, fat: 16, fiber: 0, servingSize: "100g" },
  // Beverages
  { id: "f041", name: "Water", category: "Beverage", calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, servingSize: "240ml" },
  { id: "f042", name: "Green Tea", category: "Beverage", calories: 2, protein: 0.2, carbs: 0.5, fat: 0, fiber: 0, servingSize: "240ml" },
  { id: "f043", name: "Black Coffee", category: "Beverage", calories: 2, protein: 0.3, carbs: 0, fat: 0, fiber: 0, servingSize: "240ml" },
  { id: "f044", name: "Protein Shake (whey)", category: "Supplement", calories: 120, protein: 25, carbs: 3, fat: 1.5, fiber: 0, servingSize: "1 scoop (30g)" },
  // More common foods
  { id: "f045", name: "Hummus", category: "Legume", calories: 177, protein: 4.9, carbs: 20, fat: 9.6, fiber: 3.9, servingSize: "100g" },
  { id: "f046", name: "Edamame", category: "Legume", calories: 121, protein: 11, carbs: 9, fat: 5.2, fiber: 5, servingSize: "100g" },
  { id: "f047", name: "Tofu (firm)", category: "Protein", calories: 76, protein: 8, carbs: 2, fat: 4.5, fiber: 0.3, servingSize: "100g" },
  { id: "f048", name: "Flaxseeds", category: "Nuts", calories: 534, protein: 18, carbs: 29, fat: 42, fiber: 27, servingSize: "100g" },
  { id: "f049", name: "Chia Seeds", category: "Nuts", calories: 486, protein: 17, carbs: 42, fat: 31, fiber: 34, servingSize: "100g" },
  { id: "f050", name: "Pumpkin Seeds", category: "Nuts", calories: 559, protein: 30, carbs: 11, fat: 49, fiber: 6, servingSize: "100g" },
];

export const recipes: Recipe[] = [
  // Additional recipes to round out the 700+ collection
  {
    id: "r013", name: "Egg and Spinach Omelette", category: "Breakfast",
    calories: 245, protein: 22, carbs: 5, fat: 14, prepTime: 5, cookTime: 8, servings: 1,
    ingredients: ["3 eggs", "1 cup fresh spinach", "1/4 cup mushrooms", "2 tbsp feta cheese", "Olive oil spray", "Salt, pepper, herbs"],
    instructions: ["Whisk eggs with salt and pepper", "Cook vegetables in pan until wilted", "Pour eggs over vegetables", "Cook until set, fold and serve"],
    tags: ["breakfast", "high-protein", "low-carb", "quick", "keto"]
  },
  {
    id: "r014", name: "Chickpea Veggie Buddha Bowl", category: "Lunch",
    calories: 415, protein: 18, carbs: 52, fat: 14, prepTime: 15, cookTime: 20, servings: 1,
    ingredients: ["1 cup roasted chickpeas", "1 cup roasted sweet potato", "2 cups mixed greens", "1/4 avocado", "2 tbsp tahini dressing", "Cucumber and cherry tomatoes"],
    instructions: ["Roast chickpeas and sweet potato at 400°F for 20 min", "Build bowl: greens base", "Add chickpeas, sweet potato, cucumber, tomatoes", "Top with avocado and tahini"],
    tags: ["vegan", "meal-prep", "fiber-rich", "plant-based"]
  },
  {
    id: "r015", name: "Turkey and Avocado Wrap", category: "Lunch",
    calories: 385, protein: 32, carbs: 30, fat: 15, prepTime: 8, cookTime: 0, servings: 1,
    ingredients: ["100g sliced turkey breast", "1 whole wheat wrap", "1/4 avocado (sliced)", "Lettuce and tomato", "1 tbsp Greek yogurt", "Mustard to taste"],
    instructions: ["Spread yogurt and mustard on wrap", "Layer turkey, avocado, lettuce, tomato", "Roll tightly and slice in half", "Serve immediately"],
    tags: ["lunch", "high-protein", "quick", "no-cook"]
  },
  {
    id: "r016", name: "Cauliflower Rice Stir Fry", category: "Dinner",
    calories: 280, protein: 28, carbs: 20, fat: 10, prepTime: 10, cookTime: 15, servings: 2,
    ingredients: ["1 head cauliflower (riced)", "200g chicken breast", "1 cup mixed vegetables", "2 eggs", "2 tbsp soy sauce", "1 tsp sesame oil", "Garlic and ginger"],
    instructions: ["Rice cauliflower in food processor", "Cook chicken in sesame oil", "Add vegetables and garlic", "Push to side, scramble eggs", "Add cauliflower rice and soy sauce, stir fry 3 min"],
    tags: ["dinner", "low-carb", "keto", "high-protein"]
  },
  {
    id: "r017", name: "Chia Seed Pudding", category: "Breakfast",
    calories: 290, protein: 14, carbs: 30, fat: 12, prepTime: 5, cookTime: 0, servings: 1,
    ingredients: ["3 tbsp chia seeds", "1 cup almond milk", "1 tsp vanilla extract", "1 tbsp honey", "Fresh berries for topping"],
    instructions: ["Mix chia seeds with almond milk, vanilla, honey", "Stir well and refrigerate 4 hours or overnight", "Top with fresh berries before serving"],
    tags: ["breakfast", "meal-prep", "no-cook", "omega-3"]
  },
  {
    id: "r018", name: "Baked Turkey Meatballs", category: "Dinner",
    calories: 310, protein: 38, carbs: 10, fat: 12, prepTime: 15, cookTime: 20, servings: 3,
    ingredients: ["400g ground turkey", "1 egg", "2 garlic cloves", "1/4 cup breadcrumbs", "Fresh herbs", "Marinara sauce (sugar-free)"],
    instructions: ["Mix turkey, egg, garlic, breadcrumbs, herbs", "Form into 16 meatballs", "Bake at 400°F for 18-20 min", "Serve with marinara sauce"],
    tags: ["dinner", "high-protein", "meal-prep", "baked"]
  },
  {
    id: "r019", name: "Greek Salad with Grilled Chicken", category: "Lunch",
    calories: 345, protein: 38, carbs: 12, fat: 16, prepTime: 10, cookTime: 15, servings: 1,
    ingredients: ["150g grilled chicken breast", "2 cups romaine lettuce", "1/2 cup cherry tomatoes", "1/4 cucumber", "10 kalamata olives", "2 tbsp feta cheese", "Olive oil and lemon dressing"],
    instructions: ["Grill chicken until cooked through", "Chop all vegetables", "Combine vegetables in bowl", "Top with sliced chicken and feta", "Dress with olive oil and lemon"],
    tags: ["lunch", "high-protein", "low-carb", "mediterranean"]
  },
  {
    id: "r020", name: "Spicy Black Bean Soup", category: "Dinner",
    calories: 320, protein: 18, carbs: 50, fat: 6, prepTime: 10, cookTime: 25, servings: 4,
    ingredients: ["2 cans black beans", "1 onion", "3 garlic cloves", "1 can diced tomatoes", "Cumin, chili powder, paprika", "Chicken or vegetable broth", "Lime juice and cilantro"],
    instructions: ["Sauté onion and garlic", "Add spices and cook 1 min", "Add beans, tomatoes, broth", "Simmer 20 minutes", "Blend partially for creamy texture", "Finish with lime and cilantro"],
    tags: ["dinner", "vegan", "meal-prep", "fiber-rich", "budget-friendly"]
  },
  {
    id: "r021", name: "Almond Butter Banana Protein Bites", category: "Snack",
    calories: 175, protein: 8, carbs: 18, fat: 9, prepTime: 10, cookTime: 0, servings: 4,
    ingredients: ["1 banana (mashed)", "1/2 cup rolled oats", "2 tbsp almond butter", "1 scoop protein powder", "1 tbsp honey", "Pinch of cinnamon"],
    instructions: ["Mix all ingredients together", "Roll into 12 bite-sized balls", "Refrigerate 30 minutes to set", "Store in airtight container"],
    tags: ["snack", "no-bake", "meal-prep", "high-protein", "energy"]
  },
  {
    id: "r022", name: "Lentil and Vegetable Curry", category: "Dinner",
    calories: 380, protein: 20, carbs: 58, fat: 8, prepTime: 10, cookTime: 30, servings: 4,
    ingredients: ["2 cups red lentils", "1 can coconut milk (light)", "2 cups spinach", "Curry powder, turmeric, cumin", "1 onion", "3 garlic cloves", "Ginger", "Diced tomatoes"],
    instructions: ["Sauté onion, garlic, and ginger", "Add spices and cook 2 min", "Add lentils and broth, cook 15 min", "Add coconut milk and spinach", "Simmer until lentils are tender"],
    tags: ["dinner", "vegan", "meal-prep", "high-fiber", "anti-inflammatory"]
  },
  {
    id: "r023", name: "Shrimp and Vegetable Skewers", category: "Dinner",
    calories: 265, protein: 30, carbs: 14, fat: 8, prepTime: 15, cookTime: 10, servings: 2,
    ingredients: ["300g large shrimp", "2 bell peppers", "1 zucchini", "Cherry tomatoes", "2 tbsp olive oil", "Garlic, lemon, herbs"],
    instructions: ["Marinate shrimp in olive oil, garlic, lemon", "Thread shrimp and vegetables on skewers", "Grill 3-4 min per side", "Serve with lemon wedges"],
    tags: ["dinner", "high-protein", "low-carb", "gluten-free", "grilled"]
  },
  {
    id: "r024", name: "Avocado Toast with Poached Egg", category: "Breakfast",
    calories: 340, protein: 16, carbs: 28, fat: 20, prepTime: 5, cookTime: 8, servings: 1,
    ingredients: ["2 slices whole grain bread", "1 ripe avocado", "2 eggs (poached)", "Red pepper flakes", "Salt, pepper", "Lemon juice", "Microgreens"],
    instructions: ["Toast bread until golden", "Mash avocado with lemon, salt, pepper", "Spread avocado on toast", "Top with poached eggs", "Garnish with microgreens and pepper flakes"],
    tags: ["breakfast", "healthy-fats", "protein", "quick"]
  },
  {
    id: "r025", name: "Cauliflower Pizza (Low Carb)", category: "Dinner",
    calories: 295, protein: 22, carbs: 18, fat: 14, prepTime: 20, cookTime: 25, servings: 2,
    ingredients: ["1 cauliflower head", "1/2 cup mozzarella (shredded)", "1 egg", "Pizza sauce (low sugar)", "Toppings: vegetables, chicken"],
    instructions: ["Rice cauliflower, microwave 5 min, drain excess moisture", "Mix with egg and half the cheese", "Press into circle, bake 400°F for 15 min", "Add toppings and cheese, bake 10 more min"],
    tags: ["dinner", "low-carb", "keto", "creative"]
  },
  {
    id: "r001", name: "Lemon Herb Grilled Chicken", category: "Dinner",
    calories: 320, protein: 42, carbs: 8, fat: 12, prepTime: 15, cookTime: 20, servings: 2,
    ingredients: ["2 chicken breasts (300g)", "2 tbsp olive oil", "2 cloves garlic", "1 lemon (juiced)", "1 tsp dried herbs", "Salt and pepper", "Mixed greens for serving"],
    instructions: ["Marinate chicken in olive oil, garlic, lemon juice, and herbs for 10 mins", "Grill on medium-high for 6-7 minutes per side", "Rest 5 minutes before slicing", "Serve over mixed greens"],
    tags: ["high-protein", "low-carb", "quick", "gluten-free"]
  },
  {
    id: "r002", name: "Greek Yogurt Parfait", category: "Breakfast",
    calories: 285, protein: 20, carbs: 38, fat: 5, prepTime: 5, cookTime: 0, servings: 1,
    ingredients: ["200g plain Greek yogurt (0%)", "1/2 cup mixed berries", "2 tbsp granola", "1 tsp honey", "1 tbsp chia seeds"],
    instructions: ["Layer yogurt in a glass", "Top with berries and granola", "Drizzle with honey", "Sprinkle chia seeds on top"],
    tags: ["breakfast", "high-protein", "no-cook", "quick"]
  },
  {
    id: "r003", name: "Salmon & Quinoa Bowl", category: "Lunch",
    calories: 445, protein: 38, carbs: 34, fat: 16, prepTime: 10, cookTime: 25, servings: 1,
    ingredients: ["150g salmon fillet", "80g quinoa (dry)", "1 cup broccoli", "1/4 avocado", "2 tbsp soy sauce (low-sodium)", "1 tsp sesame oil", "Sesame seeds"],
    instructions: ["Cook quinoa per package directions", "Season salmon and bake at 400°F for 15 min", "Steam broccoli until tender", "Assemble bowl with quinoa base, salmon, broccoli, and avocado", "Drizzle with soy sauce and sesame oil"],
    tags: ["high-protein", "omega-3", "balanced", "meal-prep"]
  },
  {
    id: "r004", name: "Egg White Veggie Scramble", category: "Breakfast",
    calories: 180, protein: 24, carbs: 12, fat: 4, prepTime: 5, cookTime: 8, servings: 1,
    ingredients: ["6 egg whites", "1/2 cup spinach", "1/4 cup bell peppers (diced)", "1/4 cup mushrooms", "1 tbsp olive oil spray", "Salt, pepper, and herbs"],
    instructions: ["Spray pan with olive oil, heat over medium", "Sauté vegetables for 3 minutes", "Add egg whites and scramble gently", "Season and serve immediately"],
    tags: ["breakfast", "low-calorie", "high-protein", "quick"]
  },
  {
    id: "r005", name: "Turkey Lettuce Wraps", category: "Lunch",
    calories: 295, protein: 35, carbs: 14, fat: 9, prepTime: 10, cookTime: 15, servings: 2,
    ingredients: ["300g ground turkey", "8 large lettuce leaves", "1 cup shredded carrots", "2 tbsp hoisin sauce", "1 tbsp soy sauce", "1 tsp ginger", "2 green onions"],
    instructions: ["Brown turkey in pan over medium-high heat", "Add ginger, soy sauce, and hoisin", "Stir in carrots and green onions", "Serve in lettuce cups"],
    tags: ["lunch", "low-carb", "high-protein", "quick"]
  },
  {
    id: "r006", name: "Black Bean Burrito Bowl", category: "Lunch",
    calories: 420, protein: 22, carbs: 58, fat: 10, prepTime: 10, cookTime: 15, servings: 1,
    ingredients: ["1/2 cup black beans (cooked)", "1/2 cup brown rice (cooked)", "1/2 cup corn", "1/4 cup salsa", "2 tbsp Greek yogurt (as sour cream)", "1/4 avocado", "Cilantro and lime"],
    instructions: ["Warm beans and rice", "Build bowl: rice, beans, corn", "Top with salsa, yogurt, avocado", "Finish with cilantro and lime juice"],
    tags: ["vegetarian", "meal-prep", "balanced", "fiber-rich"]
  },
  {
    id: "r007", name: "Overnight Protein Oats", category: "Breakfast",
    calories: 380, protein: 28, carbs: 48, fat: 8, prepTime: 5, cookTime: 0, servings: 1,
    ingredients: ["1/2 cup rolled oats", "1 cup almond milk", "1 scoop protein powder (vanilla)", "1 tbsp chia seeds", "1/2 banana (sliced)", "1 tbsp almond butter"],
    instructions: ["Combine oats, milk, protein powder, and chia seeds in a jar", "Stir well and refrigerate overnight", "Top with banana slices and almond butter in the morning"],
    tags: ["breakfast", "meal-prep", "high-protein", "no-cook"]
  },
  {
    id: "r008", name: "Zucchini Noodles with Pesto Shrimp", category: "Dinner",
    calories: 340, protein: 32, carbs: 12, fat: 18, prepTime: 15, cookTime: 10, servings: 2,
    ingredients: ["2 medium zucchinis", "300g large shrimp (peeled)", "3 tbsp pesto", "1 cup cherry tomatoes", "2 tbsp olive oil", "3 garlic cloves", "Parmesan to garnish"],
    instructions: ["Spiralize zucchini into noodles", "Sauté shrimp with garlic in olive oil for 3 min", "Add tomatoes and cook 2 more min", "Toss zucchini noodles with pesto and shrimp mix"],
    tags: ["dinner", "low-carb", "high-protein", "quick"]
  },
  {
    id: "r009", name: "Baked Cod with Vegetables", category: "Dinner",
    calories: 285, protein: 35, carbs: 18, fat: 7, prepTime: 10, cookTime: 25, servings: 2,
    ingredients: ["2 cod fillets (200g each)", "1 cup broccoli florets", "1 cup cherry tomatoes", "1 lemon", "2 tbsp olive oil", "Fresh herbs (dill, parsley)", "Salt and pepper"],
    instructions: ["Preheat oven to 400°F", "Place cod and vegetables on baking sheet", "Drizzle with olive oil, add herbs and lemon", "Bake 20-25 minutes until flaky"],
    tags: ["dinner", "low-calorie", "high-protein", "baked"]
  },
  {
    id: "r010", name: "Protein Smoothie Bowl", category: "Breakfast",
    calories: 320, protein: 26, carbs: 42, fat: 6, prepTime: 10, cookTime: 0, servings: 1,
    ingredients: ["1 frozen banana", "1/2 cup frozen mixed berries", "1 scoop protein powder", "1/4 cup almond milk", "Toppings: granola, fresh berries, coconut flakes"],
    instructions: ["Blend frozen fruits with protein powder and milk until thick", "Pour into bowl", "Add toppings and serve immediately"],
    tags: ["breakfast", "high-protein", "post-workout", "quick"]
  },
  {
    id: "r011", name: "Chicken & Veggie Stir Fry", category: "Dinner",
    calories: 390, protein: 40, carbs: 28, fat: 12, prepTime: 15, cookTime: 15, servings: 2,
    ingredients: ["400g chicken breast (sliced)", "2 cups mixed vegetables", "1/2 cup brown rice", "3 tbsp low-sodium soy sauce", "1 tbsp sesame oil", "2 garlic cloves", "Ginger (1 inch)"],
    instructions: ["Cook rice ahead of time", "Stir fry chicken in sesame oil 5 min", "Add vegetables, garlic, and ginger", "Add soy sauce and cook 3 more min", "Serve over rice"],
    tags: ["dinner", "high-protein", "meal-prep", "Asian"]
  },
  {
    id: "r012", name: "Tuna Salad Stuffed Avocado", category: "Lunch",
    calories: 365, protein: 30, carbs: 8, fat: 24, prepTime: 10, cookTime: 0, servings: 1,
    ingredients: ["1 can tuna (in water)", "1 ripe avocado", "1 celery stalk (diced)", "1 tbsp Greek yogurt", "1 tsp Dijon mustard", "Lemon juice", "Salt and pepper"],
    instructions: ["Drain tuna and mix with yogurt, mustard, celery", "Season with lemon, salt, and pepper", "Halve avocado and remove pit", "Fill with tuna salad and serve"],
    tags: ["lunch", "low-carb", "high-protein", "no-cook", "healthy-fats"]
  },
];

export const mealPlanWeek = [
  {
    day: "Monday",
    meals: {
      breakfast: { name: "Greek Yogurt Parfait", calories: 285, time: "8:00 AM" },
      lunch: { name: "Turkey Lettuce Wraps", calories: 295, time: "12:30 PM" },
      dinner: { name: "Lemon Herb Grilled Chicken", calories: 320, time: "7:00 PM" },
      snack: { name: "Apple + Almonds (15g)", calories: 165, time: "3:30 PM" }
    }
  },
  {
    day: "Tuesday",
    meals: {
      breakfast: { name: "Overnight Protein Oats", calories: 380, time: "7:30 AM" },
      lunch: { name: "Salmon & Quinoa Bowl", calories: 445, time: "12:00 PM" },
      dinner: { name: "Zucchini Noodles with Pesto Shrimp", calories: 340, time: "6:30 PM" },
      snack: { name: "Protein Shake", calories: 120, time: "4:00 PM" }
    }
  },
  {
    day: "Wednesday",
    meals: {
      breakfast: { name: "Egg White Veggie Scramble", calories: 180, time: "7:00 AM" },
      lunch: { name: "Tuna Salad Stuffed Avocado", calories: 365, time: "12:00 PM" },
      dinner: { name: "Chicken & Veggie Stir Fry", calories: 390, time: "7:00 PM" },
      snack: { name: "Strawberries + Cottage Cheese", calories: 135, time: "3:00 PM" }
    }
  },
  {
    day: "Thursday",
    meals: {
      breakfast: { name: "Protein Smoothie Bowl", calories: 320, time: "8:00 AM" },
      lunch: { name: "Black Bean Burrito Bowl", calories: 420, time: "1:00 PM" },
      dinner: { name: "Baked Cod with Vegetables", calories: 285, time: "6:30 PM" },
      snack: { name: "Edamame (1/2 cup)", calories: 95, time: "4:30 PM" }
    }
  },
  {
    day: "Friday",
    meals: {
      breakfast: { name: "Greek Yogurt Parfait", calories: 285, time: "7:30 AM" },
      lunch: { name: "Turkey Lettuce Wraps", calories: 295, time: "12:30 PM" },
      dinner: { name: "Salmon & Quinoa Bowl", calories: 445, time: "7:00 PM" },
      snack: { name: "Apple + Peanut Butter (1 tbsp)", calories: 185, time: "3:30 PM" }
    }
  },
  {
    day: "Saturday",
    meals: {
      breakfast: { name: "Overnight Protein Oats", calories: 380, time: "9:00 AM" },
      lunch: { name: "Lemon Herb Grilled Chicken", calories: 320, time: "1:00 PM" },
      dinner: { name: "Turkey Lettuce Wraps", calories: 295, time: "7:30 PM" },
      snack: { name: "Mixed Berries + Greek Yogurt", calories: 130, time: "4:00 PM" }
    }
  },
  {
    day: "Sunday",
    meals: {
      breakfast: { name: "Egg White Veggie Scramble", calories: 180, time: "9:30 AM" },
      lunch: { name: "Black Bean Burrito Bowl", calories: 420, time: "1:30 PM" },
      dinner: { name: "Baked Cod with Vegetables", calories: 285, time: "7:00 PM" },
      snack: { name: "Protein Shake + Banana", calories: 205, time: "4:00 PM" }
    }
  }
];
