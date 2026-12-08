
const recipes = [
  {
    id: 1,
    name: "Avocado Toast",
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=700",
    rating: 4.8,
    time: "15 mins",
    difficulty: "Easy",
    description: "Creamy avocado on crispy toasted bread with fresh toppings.",
    ingredients: [
      "2 slices of bread",
      "1 ripe avocado",
      "1 tbsp lemon juice",
      "Salt and pepper",
      "Chilli flakes"
    ],
    instructions: [
      "Toast the bread slices until golden and crispy.",
      "Mash the avocado with lemon juice, salt and pepper.",
      "Spread the avocado mixture over the toast.",
      "Add chilli flakes and serve fresh."
    ]
  },
  {
    id: 2,
    name: "Creamy Pasta",
    category: "Lunch",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700",
    rating: 4.9,
    time: "25 mins",
    difficulty: "Medium",
    description: "Delicious creamy pasta tossed with herbs and fresh vegetables.",
    ingredients: [
      "200g pasta",
      "1 cup fresh cream",
      "3 garlic cloves",
      "1 tbsp butter",
      "Mixed herbs",
      "Salt and pepper"
    ],
    instructions: [
      "Boil pasta in salted water until cooked.",
      "Heat butter in a pan and sauté chopped garlic.",
      "Add fresh cream, herbs, salt and pepper.",
      "Mix in the cooked pasta and serve warm."
    ]
  },
  {
    id: 3,
    name: "Veggie Buddha Bowl",
    category: "Healthy",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700",
    rating: 4.7,
    time: "20 mins",
    difficulty: "Easy",
    description: "A colourful bowl packed with nutritious vegetables and goodness.",
    ingredients: [
      "1 cup cooked quinoa",
      "1/2 avocado",
      "1 cup broccoli",
      "1 carrot",
      "1/2 cucumber",
      "Olive oil and lemon juice"
    ],
    instructions: [
      "Cook quinoa according to package instructions.",
      "Steam broccoli and slice the fresh vegetables.",
      "Arrange quinoa and vegetables in a bowl.",
      "Drizzle olive oil and lemon juice before serving."
    ]
  },
  {
    id: 4,
    name: "Chocolate Pancakes",
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=700",
    rating: 4.9,
    time: "20 mins",
    difficulty: "Easy",
    description: "Fluffy chocolate pancakes perfect for a sweet morning.",
    ingredients: [
      "1 cup all-purpose flour",
      "2 tbsp cocoa powder",
      "1 egg",
      "3/4 cup milk",
      "2 tbsp sugar",
      "1 tsp baking powder"
    ],
    instructions: [
      "Mix flour, cocoa powder, sugar and baking powder.",
      "Add egg and milk to form a smooth batter.",
      "Pour small portions onto a heated pan.",
      "Flip when bubbles appear and cook the other side.",
      "Serve with chocolate syrup."
    ]
  },
  {
    id: 5,
    name: "Margherita Pizza",
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=700",
    rating: 4.8,
    time: "35 mins",
    difficulty: "Medium",
    description: "Classic Italian pizza with mozzarella, tomato and fresh basil.",
    ingredients: [
      "1 pizza base",
      "1/2 cup tomato sauce",
      "1 cup mozzarella cheese",
      "Fresh basil leaves",
      "1 tbsp olive oil"
    ],
    instructions: [
      "Preheat the oven to 220°C.",
      "Spread tomato sauce over the pizza base.",
      "Add mozzarella cheese and basil leaves.",
      "Drizzle olive oil over the toppings.",
      "Bake until the crust is golden and cheese melts."
    ]
  },
  {
    id: 6,
    name: "Strawberry Cheesecake",
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=700",
    rating: 5.0,
    time: "45 mins",
    difficulty: "Medium",
    description: "A smooth and creamy cheesecake topped with fresh strawberries.",
    ingredients: [
      "200g cream cheese",
      "1 cup crushed biscuits",
      "1/2 cup fresh cream",
      "1/3 cup sugar",
      "Fresh strawberries",
      "3 tbsp melted butter"
    ],
    instructions: [
      "Mix crushed biscuits with melted butter.",
      "Press the mixture into a cake tin.",
      "Beat cream cheese, cream and sugar until smooth.",
      "Pour the mixture over the biscuit base.",
      "Chill until firm and decorate with strawberries."
    ]
  },
  {
    id: 7,
    name: "Mango Smoothie",
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1502741224143-90386d7f8c82?w=700",
    rating: 4.8,
    time: "5 mins",
    difficulty: "Easy",
    description: "A refreshing tropical mango smoothie for sunny days.",
    ingredients: [
      "1 ripe mango",
      "1 cup chilled milk",
      "1/2 cup yogurt",
      "1 tbsp honey",
      "Ice cubes"
    ],
    instructions: [
      "Peel and chop the mango.",
      "Add mango, milk and yogurt to a blender.",
      "Add honey and ice cubes.",
      "Blend until smooth and serve chilled."
    ]
  },
  {
    id: 8,
    name: "Grilled Sandwich",
    category: "Lunch",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=700",
    rating: 4.6,
    time: "15 mins",
    difficulty: "Easy",
    description: "A crispy grilled sandwich filled with cheese and fresh vegetables.",
    ingredients: [
      "4 bread slices",
      "2 cheese slices",
      "1 tomato",
      "1 cucumber",
      "Butter",
      "Salt and pepper"
    ],
    instructions: [
      "Spread butter on the bread slices.",
      "Layer cheese, tomato and cucumber.",
      "Season with salt and pepper.",
      "Grill until golden and crispy.",
      "Cut in half and serve."
    ]
  }
];

export default recipes;
