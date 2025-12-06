
  
        // 1. هيكل البيانات (Array of Objects)
        const recipes = [
            {
                id: "Recipe1",
                title: "Caesar Salad",
                subtitle: "Classic salad with crispy romaine and creamy dressing",
                image: "images/salad.avif", 
                rating: 4.4, reviews: 198,
                tags: [
                    { name: "Easy", class: "bg-green" },
                    { name: "Mediterranean", class: "bg-blue" }
                ],
                stats: { prepTime: "15 min", cookTime: "0 min", servings: "2 people" },
                ingredients: [
                    "1 large romaine lettuce", "1/2 cup Caesar dressing", "1/2 cup parmesan cheese, shaved", 
                    "1 cup croutons", "2 anchovy fillets (optional)", "Lemon wedges", "Black pepper"
                ],
               instructions: [ 
        "Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.", 
        "Place lettuce in a large salad bowl.",
        "Add Caesar dressing and toss until evenly coated.", 
        "Add croutons and half the parmesan cheese. Toss gently.",
        "Top with remaining parmesan shavings and anchovies if using.",
        "Serve immediately with lemon wedges and fresh black pepper."
    ],
    
  
    Nutrition: [
        { name: "Calories", value: "320", unit: "kcal", icon: "fa-fire" }, 
        { name: "Protein", value: "12", unit: "g", icon: "fa-dumbbell" }, 
        { name: "Carbohydrates", value: "18", unit: "g", icon: "fa-seedling" },
        { name: "Fat", value: "22", unit: "g", icon: "fa-tint" },
        { name: "Fiber", value: "3", unit: "g", icon: "fa-leaf" },
        { name: "Sodium", value: "680", unit: "mg", icon: "fa-salt" }
    ],
    
  
    chefTips:[
        "Use cold, crisp lettuce for best texture",
        "Make homemade croutons for better flavor",
        "Add grilled chicken for a complete meal",
        "Don't dress salad until ready to serve"
    ] 
},
       
{
    id: "Recipe2",
    title: "Chicken Tikka Masala",
    subtitle: "Rich and creamy Indian curry with tender chicken pieces",
    image: "images/Chicken Tikka Masala.avif", 
    rating: 4.7, reviews: 589,
    tags: [
        { name: "Intermediate", class: "bg-danger-subtle text-danger" },
        { name: "Asian", class: "bg-primary-subtle text-primary" }
    ],
    stats: { prepTime: "30 min", cookTime: "45 min", servings: "4 people" },
    ingredients: [
        "600g chicken breast, cubed", "1 cup plain yogurt", "2 tablespoons tikka masala paste", 
        "400ml coconut cream", "1 onion, diced", "4 cloves garlic, minced", 
        "2 tablespoons ginger, grated", "400g canned tomatoes", "Fresh cilantro for garnish"
    ],
    
    instructions: [ 
        "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.", 
        "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
        "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.", 
        "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
        "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
        "Garnish with fresh cilantro and serve with rice or naan bread."
    ],
  
    Nutrition: [
        { name: "Calories", value: "450", unit: "kcal", icon: "fa-fire" }, 
        { name: "Protein", value: "38", unit: "g", icon: "fa-dumbbell" }, 
        { name: "Carbohydrates", value: "24", unit: "g", icon: "fa-seedling" },
        { name: "Fat", value: "22", unit: "g", icon: "fa-tint" },
        { name: "Fiber", value: "4", unit: "g", icon: "fa-leaf" },
        { name: "Sodium", value: "760", unit: "mg", icon: "fa-salt" }
    ],
 
    chefTips:[
        "Marinate chicken overnight for deeper flavor",
        "Use full-fat coconut cream for richest sauce",
        "Adjust spice level by varying the tikka paste amount",
        "Serve with naan bread and basmati rice"
    ] 
},
{
        id: "Recipe3",
        title: "BBQ Pulled Pork",
        subtitle: "Slow-cooked tender pork in smoky barbecue sauce",
        image: "images/BBQ Pulled Pork.avif",
        rating: 4.7, reviews: 412,
        tags: [
            { name: "Easy", class: "bg-green" },
            { name: "American", class: "bg-blue" }
        ],
        stats: { prepTime: "15 min", cookTime: "240 min", servings: "4 people" },
        ingredients: [
            "1kg pork shoulder", "1 cup BBQ sauce", "1/2 cup apple cider vinegar", 
            "2 tablespoons brown sugar", "1 tablespoon paprika", "1 tablespoon garlic powder", 
            "Burger buns", "Coleslaw for serving"
        ],
        instructions: [ 
            "Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.", 
            "Place pork in slow cooker with apple cider vinegar and 1/2 cup water.",
            "Cook on low for 8 hours or high for 4 hours until meat is very tender.", 
            "Remove pork and shred with two forks. Discard excess fat.",
            "Return shredded pork to slow cooker, mix with BBQ sauce.",
            "Serve on toasted buns with coleslaw on top."
        ],
        Nutrition: [
            { name: "Calories", value: "620", unit: "kcal", icon: "fa-fire" }, 
            { name: "Protein", value: "48", unit: "g", icon: "fa-dumbbell" }, 
            { name: "Carbohydrates", value: "52", unit: "g", icon: "fa-seedling" },
            { name: "Fat", value: "22", unit: "g", icon: "fa-tint" },
            { name: "Fiber", value: "3", unit: "g", icon: "fa-leaf" },
            { name: "Sodium", value: "1180", unit: "mg", icon: "fa-salt" }
        ],
        chefTips:[
            "Use pork shoulder for best results - it stays moist",
            "Let pork rest before shredding for juicier meat",
            "Make your own BBQ sauce for better flavor",
            "Leftovers freeze well for up to 3 months"
        ] 
    },
    {
        id: "Recipe4",
        title: "Caprese Sandwich",
        subtitle: "Fresh Italian sandwich with mozzarella, tomato, and basil",
        image: "images/Caprese Sandwich.avif", 
        rating: 4.5, reviews: 189,
        tags: [
            { name: "Easy", class: "bg-green" },
            { name: "Italian", class: "bg-blue" }
        ],
        stats: { prepTime: "10 min", cookTime: "5 min", servings: "2 people" },
        ingredients: [
            "1 ciabatta bread", "200g fresh mozzarella, sliced", "2 large tomatoes, sliced", 
            "Fresh basil leaves", "3 tablespoons pesto", "2 tablespoons balsamic glaze", 
            "Olive oil", "Salt and pepper"
        ],
        instructions: [ 
            "Slice ciabatta bread in half horizontally.", 
            "Toast bread lightly until just crispy.",
            "Spread pesto on both sides of bread.", 
            "Layer mozzarella slices, tomato slices, and fresh basil leaves.",
            "Drizzle with olive oil and balsamic glaze. Season with salt and pepper.",
            "Close sandwich, cut in half, and serve immediately."
        ],
        Nutrition: [
            { name: "Calories", value: "480", unit: "kcal", icon: "fa-fire" }, 
            { name: "Protein", value: "22", unit: "g", icon: "fa-dumbbell" }, 
            { name: "Carbohydrates", value: "48", unit: "g", icon: "fa-seedling" },
            { name: "Fat", value: "22", unit: "g", icon: "fa-tint" },
            { name: "Fiber", value: "3", unit: "g", icon: "fa-leaf" },
            { name: "Sodium", value: "680", unit: "mg", icon: "fa-salt" }
        ],
        chefTips:[
            "Use ripe, in-season tomatoes for best flavor",
            "Buffalo mozzarella is traditional but harder to slice",
            "Toast bread lightly - not too crispy",
            "Add prosciutto or salami for a heartier sandwich"
        ] 
    },
    {
        id: "Recipe5",
        title: `Mediterranean Quinoa`,
        subtitle: "Healthy bowl with quinoa, vegetables, and tahini dressing",
        image: "images/Mediterranean Quinoa Bowl.avif", 
        rating: 4.5, reviews: 156,
        tags: [
            { name: "Easy", class: "bg-green" },
            { name: "Mediterranean", class: "bg-blue" }
        ],
        stats: { prepTime: "20 min", cookTime: "35 min", servings: "2 people" },
        ingredients: [
            "1 cup quinoa", "Cherry tomatoes, halved", "Cucumber, diced", 
            "Red onion, sliced", "Kalamata olives", "Feta cheese, crumbled", 
            "Fresh parsley", "Tahini dressing"
        ],
        instructions: [ 
            "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.", 
            "While quinoa cooks, prepare all vegetables and set aside.",
            "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.", 
            "Fluff cooked quinoa with a fork and let cool slightly.",
            "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
            "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing."
        ],
        Nutrition: [
            { name: "Calories", value: "480", unit: "kcal", icon: "fa-fire" }, 
            { name: "Protein", value: "18", unit: "g", icon: "fa-dumbbell" }, 
            { name: "Carbohydrates", value: "58", unit: "g", icon: "fa-seedling" },
            { name: "Fat", value: "20", unit: "g", icon: "fa-tint" },
            { name: "Fiber", value: "10", unit: "g", icon: "fa-leaf" },
            { name: "Sodium", value: "540", unit: "mg", icon: "fa-salt" }
        ],
        chefTips:[
            "Rinse quinoa well to remove bitter coating",
            "Let quinoa cool before adding fresh ingredients",
            "Make extra tahini dressing - it keeps well in the fridge",
            "Add grilled chicken or chickpeas for extra protein"
        ] 
    },{
        id: "Recipe6",
        title: "Vegetable Curry",
        subtitle: "Hearty vegetarian curry with coconut milk",
        image: "images/Vegetable Curry.avif", 
        rating: 4.6, reviews: 289,
        tags: [
            { name: "Easy", class: "bg-green" },
            { name: "Asian", class: "bg-blue" }
        ],
        stats: { prepTime: "20 min", cookTime: "30 min", servings: "4 people" },
        ingredients: [
            "2 potatoes, cubed", "1 cauliflower, florets", "2 carrots, sliced", 
            "1 can chickpeas", "400ml coconut milk", "3 tablespoons curry powder", 
            "1 onion, diced", "3 cloves garlic, minced", "Fresh spinach"
        ],
        instructions: [ 
            "Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.", 
            "Add potatoes and carrots, cook for 5 minutes.",
            "Pour in coconut milk and 1 cup water. Bring to simmer.", 
            "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
            "Stir in fresh spinach and cook until wilted.",
            "Serve hot over basmati rice or with naan bread.",
            
        ],
        Nutrition: [
            { name: "Calories", value: "380", unit: "kcal", icon: "fa-fire" }, 
            { name: "Protein", value: "14", unit: "g", icon: "fa-dumbbell" }, 
            { name: "Carbohydrates", value: "48", unit: "g", icon: "fa-seedling" },
            { name: "Fat", value: "16", unit: "g", icon: "fa-tint" },
            { name: "Fiber", value: "12", unit: "g", icon: "fa-leaf" },
            { name: "Sodium", value: "480", unit: "mg", icon: "fa-salt" }
        ],
        chefTips:[
            "Add vegetables in order of cooking time needed",
            "Adjust curry powder amount to taste",
            "Use full-fat coconut milk for creamier curry",
            "Add protein like tofu or paneer if desired"
        ] 
    },{
        id: "Recipe7",
        title: "Margherita Pizza",
        subtitle: "Classic Italian pizza with fresh mozzarella and basil",
        image: "images/Margherita Pizza.avif", 
        rating: 4.9, 
        reviews: 512, 
        tags: [
            { name: "Intermediate", class: "bg-green" }, 
            { name: "Italian", class: "bg-blue" } 
        ],
        stats: { 
            prepTime: "90 min", 
            cookTime: "12 min", 
            servings: "2 people" 
        },
        ingredients: [ 
            "300g pizza dough", 
            "200g crushed tomatoes", 
            "250g fresh mozzarella", 
            "Fresh basil leaves", 
            "2 tablespoons olive oil", 
            "2 cloves garlic, minced", 
            "Salt and pepper to taste", 
            "Parmesan cheese for topping"
        ],
        instructions: [ 
            "Let pizza dough come to room temperature and rest for 1 hour.", 
            "Preheat oven to maximum temperature (usually 250°C/480°F).",
            "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.", 
            "Roll out dough on a floured surface to desired thickness.",
            "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.",
            "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan."
        ],
        Nutrition: [ 
            { name: "Calories", value: "580", unit: "kcal", icon: "fa-fire" }, 
            { name: "Protein", value: "24", unit: "g", icon: "fa-dumbbell" }, 
            { name: "Carbohydrates", value: "68", unit: "g", icon: "fa-seedling" },
            { name: "Fat", value: "22", unit: "g", icon: "fa-tint" },
            { name: "Fiber", value: "4", unit: "g", icon: "fa-leaf" },
            { name: "Sodium", value: "920", unit: "mg", icon: "fa-salt" }
        ],
        chefTips:[ 
            "Use a pizza stone for crispier crust",
            "Don't overload with toppings - less is more",
            "Add basil after baking to keep it fresh",
            "Let dough rest properly for best texture"
        ] 
    },{
        id: "Recipe8",
        title: "Lasagna Bolognese",
        subtitle: "Layered Italian pasta with rich meat sauce and béchamel",
        image: "images/Lasagna Bolognese.avif", 
        rating: 4.9, 
        reviews: 478, 
        tags: [
            { name: "Intermediate", class: "bg-green" }, 
            { name: "Italian", class: "bg-blue" } 
        ],
        stats: { 
            prepTime: "30 min", 
            cookTime: "90 min", 
            servings: "4 people" 
        },
        ingredients: [ 
            "12 lasagna sheets", 
            "500g ground beef", 
            "400g canned tomatoes", 
            "1 onion, diced", 
            " 2 carrots, diced", 
            "500ml béchamel sauce", 
            "200g mozzarella, grated", 
            "100g parmesan cheese",
            "Fresh basil"
        ],
        instructions: [ 
            "Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.", 
            "Cook lasagna sheets according to package directions. Drain and set aside.",
            "Preheat oven to 180°C (350°F).", 
            " In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.",
            "Top final layer with béchamel, mozzarella, and parmesan cheese.",
            " Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving."
        ],
        Nutrition: [ 
            { name: "Calories", value: "680", unit: "kcal", icon: "fa-fire" }, 
            { name: "Protein", value: "42", unit: "g", icon: "fa-dumbbell" }, 
            { name: "Carbohydrates", value: "58", unit: "g", icon: "fa-seedling" },
            { name: "Fat", value: "28", unit: "g", icon: "fa-tint" },
            { name: "Fiber", value: "6", unit: "g", icon: "fa-leaf" },
            { name: "Sodium", value: "920", unit: "mg", icon: "fa-salt" }
        ],
        chefTips:[ 
            "Make bolognese sauce a day ahead for better flavor",
            "Don't skip the resting time after baking",
            "Use fresh pasta sheets for best texture",
            "Freeze leftovers in individual portions"
        ] 
    },{
        id: "Recipe9",
        title: "Honey Garlic Salmon",
        subtitle: "Pan-seared salmon with a sweet and savory glaze",
        image: "images/Honey Garlic Salmon.avif", 
        rating: 4.9, 
        reviews: 187, 
        tags: [
            { name: "Easy", class: "bg-green" }, 
            { name: "Seafood", class: "bg-blue" } 
        ],
        stats: { 
            prepTime: "10 min", 
            cookTime: "15 min", 
            servings: "2 people" 
        },
        ingredients: [ 
            "2 salmon fillets (6oz each)", 
            "3 tablespoons honey", 
            "2 tablespoons soy sauce", 
            "4 cloves garlic, minced", 
            "1 tablespoon olive oil ", 
            "1 teaspoon fresh ginger, grated", 
            "Sesame seeds for garnish", 
            "Green onions, sliced"
            
        ],
        instructions: [ 
            "Pat salmon fillets dry with paper towels. Season with salt and pepper.", 
            "In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.",
            "Heat olive oil in a large skillet over medium-high heat.", 
            "Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden. ",
            "Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes.",
            "Garnish with sesame seeds and sliced green onions. Serve with steamed vegetables or rice. "
        ],
        Nutrition: [ 
            { name: "Calories", value: "380", unit: "kcal" }, 
            { name: "Protein", value: "35", unit: "g" }, 
            { name: "Carbohydrates", value: "28", unit: "g"},
            { name: "Fat", value: "14", unit: "g"},
            { name: "Fiber", value: "0", unit: "g" },
            { name: "Sodium", value: "720", unit: "mg" }
        ],
        chefTips:[ 
            "Don't overcook salmon - it should be slightly pink in the center",
            "Use wild-caught salmon for best flavor and nutrition",
            "Let the sauce caramelize slightly for deeper flavor",
            "Pair with steamed broccoli or asparagus for a complete meal"
        ] 
    },{
        id: "Recipe10",
        title: "Teriyaki Chicken Bowl",
        subtitle: "Sweet and savory chicken over rice with vegetables",
        image: "images/Teriyaki Chicken Bowl.avif", 
        rating: 4.7, 
        reviews: 367, 
        tags: [
            { name: "Easy", class: "bg-green" }, 
            { name: "Asian", class: "bg-blue" } 
        ],
        stats: { 
            prepTime: "15 min", 
            cookTime: "20 min", 
            servings: "2 people" 
        },
        ingredients: [ 
            "400g chicken thighs, sliced", 
            "1/2 cup teriyaki sauce", 
            "2 cups cooked rice", 
            "1 broccoli head, florets", 
            "1 carrot, julienned", 
            "Sesame seeds", 
            "Green onions, sliced", 
            "1 tablespoon sesame oil"
            
        ],
        instructions: [ 
            "Heat sesame oil in a pan. Cook chicken until browned on all sides.", 
            "Add teriyaki sauce to chicken, simmer for 5 minutes until sauce thickens.",
            "Meanwhile, steam broccoli and carrots until tender-crisp.", 
            "Divide rice between bowls. ",
            "Top with teriyaki chicken and steamed vegetables.",
            "Garnish with sesame seeds and green onions. Serve hot. "
        ],
        Nutrition: [ 
            { name: "Calories", value: "540", unit: "kcal" }, 
            { name: "Protein", value: "42", unit: "g" }, 
            { name: "Carbohydrates", value: "58", unit: "g"},
            { name: "Fat", value: "14", unit: "g"},
            { name: "Fiber", value: "4", unit: "g" },
            { name: "Sodium", value: "1240", unit: "mg" }
        ],
        chefTips:[ 
            "Use chicken thighs for juicier meat",
            "Make homemade teriyaki sauce for better flavor control",
            "Add edamame for extra protein",
            "Meal prep by cooking rice and chicken ahead"
        ] 
    },{
        id: "Recipe11",
        title: "Shrimp Scampi",
        subtitle: "Garlicky shrimp in white wine butter sauce",
        image: "images/Shrimp Scampi.avif", 
        rating: 4.8, 
        reviews: 356, 
        tags: [
            { name: "Easy", class: "bg-green" }, 
            { name: "Seafood", class: "bg-blue" } 
        ],
        stats: { 
            prepTime: "10 min", 
            cookTime: "15 min", 
            servings: "2 people" 
        },
        ingredients: [ 
            "400g large shrimp, peeled", 
            "300g linguine pasta", 
            "6 cloves garlic, minced", 
            "1/2 cup white wine", 
            "4 tablespoons butter", 
            "2 tablespoons olive oil", 
            "Fresh parsley, chopped", 
            "Lemon juice and zest",
            "Red pepper flakes"
            
        ],
        instructions: [ 
            "Cook linguine according to package directions. Reserve 1 cup pasta water.",
            "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.", 
            "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
            "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.", 
            "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
            "Top with teriyaki chicken and steamed vegetables.",
            "Garnish with parsley, lemon zest, and serve immediately. "
        ],
        Nutrition: [ 
            { name: "Calories", value: "520", unit: "kcal" }, 
            { name: "Protein", value: "36", unit: "g" }, 
            { name: "Carbohydrates", value: "54", unit: "g"},
            { name: "Fat", value: "18", unit: "g"},
            { name: "Fiber", value: "3", unit: "g" },
            { name: "Sodium", value: "620", unit: "mg" }
        ],
        chefTips:[ 
            "Don't overcook shrimp - they cook very quickly",
            "Use good quality white wine for best flavor",
            "Toss pasta in sauce for maximum flavor absorption",
            "Add extra lemon for bright, fresh taste"
        ] 
    },{
        id: "Recipe12",
        title: "French Onion Soup",
        subtitle: "Rich beef broth with caramelized onions and melted cheese",
        image: "images/French Onion Soup.avif", 
        rating: 4.7, 
        reviews: 367, 
        tags: [
            { name: "Intermediate", class: "bg-green" }, 
            { name: "Mediterranean", class: "bg-blue" } 
        ],
        stats: { 
            prepTime: "15 min", 
            cookTime: "60 min", 
            servings: "4 people" 
        },
        ingredients: [ 
            "4 large onions, thinly sliced", 
            "4 tablespoons butter", 
            "1 liter beef broth", 
            "1/2 cup white wine", 
            "2 bay leaves", 
            "Fresh thyme", 
            "Baguette slices", 
            "200g Gruyère cheese, grated"
            
        ],
        instructions: [ 
            "Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring occasionally until caramelized.", 
            "Add white wine and deglaze the pot, scraping up brown bits.",
            "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.", 
            "Meanwhile, toast baguette slices until golden. ",
            "Ladle soup into oven-safe bowls. Top with toasted bread and cheese.",
            "Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot. "
        ],
        Nutrition: [ 
            { name: "Calories", value: "580", unit: "kcal" }, 
            { name: "Protein", value: "18", unit: "g" }, 
            { name: "Carbohydrates", value: "36", unit: "g"},
            { name: "Fat", value: "18", unit: "g"},
            { name: "Fiber", value: "4", unit: "g" },
            { name: "Sodium", value: "980", unit: "mg" }
        ],
        chefTips:[ 
            "Patience is key - don't rush the onion caramelization",
            "Use good quality beef broth for best flavor",
            "Gruyère can be substituted with Swiss cheese",
            "Watch carefully when broiling to avoid burning"
        ] 
    },{
        id: "Recipe13",
        title: "Classic Beef Burger",
        subtitle: "Juicy homemade burger with all the fixings",
        image: "images/Classic Beef Burger.avif", 
        rating: 4.6, 
        reviews: 421, 
        tags: [
            { name: "Easy", class: "bg-green" }, 
            { name: "American", class: "bg-blue" } 
        ],
        stats: { 
            prepTime: "15 min", 
            cookTime: "20 min", 
            servings: "4 people" 
        },
        ingredients: [ 
            "500g ground beef (80/20)", 
            "4 burger buns", 
            "4 slices cheddar cheese", 
            "Lettuce leaves", 
            "Tomato slices", 
            "Red onion, sliced", 
            "Pickles", 
            "Burger sauce or condiments"
            
        ],
        instructions: [ 
            "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.", 
            "Season patties generously with salt and pepper on both sides.",
            "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.", 
            "Add cheese slices in the last minute of cooking and cover to melt.",
            "Toast burger buns lightly on the grill or in a pan.",
            "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce. "
        ],
        Nutrition: [ 
            { name: "Calories", value: "650", unit: "kcal" }, 
            { name: "Protein", value: "38", unit: "g" }, 
            { name: "Carbohydrates", value: "42", unit: "g"},
            { name: "Fat", value: "35", unit: "g"},
            { name: "Fiber", value: "2", unit: "g" },
            { name: "Sodium", value: "920", unit: "mg" }
        ],
        chefTips:[ 
            "Don't press down on burgers while cooking - keeps them juicy",
            "Make indent in center to prevent burger from puffing up",
            "Let patties rest for 2-3 minutes before serving",
            "Toast buns for better texture and flavor"
        ] 
    },{
        id: "Recipe14",
        title: "Creamy Spaghetti ",
        subtitle: "A classic Italian pasta dish with eggs, cheese, and pancetta",
        image: "images/Creamy Spaghetti Carbonara.avif", 
        rating: 4.8, 
        reviews: 234, 
        tags: [
            { name: "Easy", class: "bg-green" }, 
            { name: "Italian", class: "bg-blue" } 
        ],
        stats: { 
            prepTime: "15 min", 
            cookTime: "20 min", 
            servings: "4 people" 
        },
        ingredients: [ 
            "400g spaghetti pasta", 
            "200g pancetta or guanciale, diced", 
            "4 large eggs", 
            "100g Pecorino Romano cheese, grated", 
            "50g Parmesan cheese, grated", 
            "Freshly ground black pepper", 
            "Salt for pasta water", 
           
            
        ],
        instructions: [ 
            "Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.", 
            "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
            "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.", 
            "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.",
            "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.",
            "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara! "
        ],
        Nutrition: [ 
            { name: "Calories", value: "520", unit: "kcal" }, 
            { name: "Protein", value: "28", unit: "g" }, 
            { name: "Carbohydrates", value: "62", unit: "g"},
            { name: "Fat", value: "18", unit: "g"},
            { name: "Fiber", value: "3", unit: "g" },
            { name: "Sodium", value: "680", unit: "mg" }
        ],
        chefTips:[ 
            "Use room temperature eggs for a smoother sauce consistency",
            "Work quickly when mixing eggs with hot pasta to avoid scrambling",
            "Reserve extra pasta water - it's the secret to perfect creaminess",
            "Freshly grated cheese makes all the difference in flavor",
            "Never add cream - authentic carbonara is made with eggs only"
        ] 
    },{
        id: "Recipe15",
        title: "Greek Moussaka",
        subtitle: "Traditional layered eggplant casserole with lamb",
        image: "images/Greek Moussaka.avif", 
        rating: 4.8, 
        reviews: 234, 
        tags: [
            { name: "Intermediate", class: "bg-green" }, 
            { name: "Mediterranean", class: "bg-blue" } 
        ],
        stats: { 
            prepTime: "30 min", 
            cookTime: "60 min", 
            servings: "4 people" 
        },
        ingredients: [ 
            "3 large eggplants, sliced", 
            "500g ground lamb", 
            "400g canned tomatoes", 
            "1 onion, diced", 
            "3 cloves garlic, minced", 
            "500ml béchamel sauce", 
            "100g parmesan cheese", 
            "Cinnamon and oregano", 
            "Olive oil"
            
        ],
        instructions: [ 
            "Slice eggplants, salt them, and let sit for 30 minutes. Rinse and pat dry.", 
            "Brush eggplant slices with olive oil, grill or bake until softened.",
            "Cook ground lamb with onion and garlic. Add tomatoes, cinnamon, oregano. Simmer 20 minutes.", 
            "Preheat oven to 180°C (350°F).",
            "Layer in baking dish: eggplant, meat sauce, eggplant, meat sauce. Top with béchamel and parmesan.",
            "Bake for 45 minutes until golden. Let rest 15 minutes before serving. "
        ],
        Nutrition: [ 
            { name: "Calories", value: "580", unit: "kcal" }, 
            { name: "Protein", value: "36", unit: "g" }, 
            { name: "Carbohydrates", value: "32", unit: "g"},
            { name: "Fat", value: "32", unit: "g"},
            { name: "Fiber", value: "8", unit: "g" },
            { name: "Sodium", value: "820", unit: "mg" }
        ],
        chefTips:[ 
            "Salt eggplant to remove bitterness",
            "Don't skip the resting time - it helps set the layers",
            "Use ground beef if lamb is unavailable",
            "Make ahead and reheat for easier serving"
        ] 
    },{
        id: "Recipe16",
        title: "Chicken Stir-Fry",
        subtitle: "Quick and healthy stir-fry with colorful vegetables",
        image: "images/Chicken Stir-Fry.avif", 
        rating: 4.5, 
        reviews: 324, 
        tags: [
            { name: "Easy", class: "bg-green" }, 
            { name: "Asian", class: "bg-blue" } 
        ],
        stats: { 
            prepTime: "15 min", 
            cookTime: "15 min", 
            servings: "4 people" 
        },
        ingredients: [ 
            "500g chicken breast, sliced", 
            "2 bell peppers, sliced", 
            "1 broccoli head, florets", 
            "2 carrots, julienned", 
            "3 tablespoons soy sauce", 
            "2 tablespoons oyster sauce", 
            "1 tablespoon sesame oil", 
            "2 cloves garlic, minced", 
            "Fresh ginger, grated"
            
        ],
        instructions: [ 
            "Mix soy sauce, oyster sauce, and sesame oil for the sauce.", 
            "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
            "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.", 
            "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
            "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
            "Serve immediately over steamed rice or noodles. "
        ],
        Nutrition: [ 
            { name: "Calories ", value: "320", unit: "kcal" }, 
            { name: "Protein", value: "34", unit: "g" }, 
            { name: "Carbohydrates ", value: "18", unit: "g"},
            { name: "Fat", value: "12", unit: "g"},
            { name: "Fiber", value: "5", unit: "g" },
            { name: "Sodium", value: "840", unit: "mg" }
        ],
        chefTips:[ 
            "Cut all ingredients before starting to cook",
            "Keep heat high for authentic stir-fry texture",
            "Don't overcrowd the wok or vegetables will steam",
            "Add cashews or peanuts for extra crunch"
        ] 
    },{
        id: "Recipe17",
        title: "Pad Thai",
        subtitle: "Popular Thai stir-fried noodles with shrimp and peanuts",
        image: "images/Pad Thai.avif", 
        rating: 4.8, 
        reviews: 445, 
        tags: [
            { name: "Intermediate", class: "bg-green" }, 
            { name: "Asian", class: "bg-blue" } 
        ],
        stats: { 
            prepTime: "20 min", 
            cookTime: "15 min", 
            servings: "2 people" 
        },
        ingredients: [ 
            "200g rice noodles", 
            "200g shrimp, peeled", 
            "2 eggs", 
            "3 tablespoons tamarind paste", 
            "2 tablespoons fish sauce", 
            "1 tablespoon palm sugar", 
            "Bean sprouts", 
            "Crushed peanuts", 
            "Lime wedges and cilantro"
            
        ],
        instructions: [ 
            "Soak rice noodles in warm water for 30 minutes. Drain and set aside.", 
            "Mix tamarind paste, fish sauce, and palm sugar to make the sauce.",
            "Heat wok over high heat. Scramble eggs and set aside.", 
            "Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.",
            "Add scrambled eggs and bean sprouts. Toss everything together.",
            "Serve topped with crushed peanuts, lime wedges, and cilantro."
        ],
        Nutrition: [ 
            { name: "Calories ", value: "540", unit: "kcal" }, 
            { name: "Protein", value: "32", unit: "g" }, 
            { name: "Carbohydrates ", value: "62", unit: "g"},
            { name: "Fat", value: "16", unit: "g"},
            { name: "Fiber", value: "4", unit: "g" },
            { name: "Sodium", value: "1120", unit: "mg" }
        ],
        chefTips:[ 
            "Don't oversoak noodles or they'll be mushy",
            "Cook on high heat for authentic wok flavor",
            "Balance sweet, sour, and salty flavors",
            "Prepare all ingredients before starting to cook"
        ] 
    },{
        id: "Recipe18",
        title: "Thai Green Curry",
        subtitle: "Vibrant and aromatic curry with vegetables and coconut milk",
        image: "images/Thai Green Curry.avif", 
        rating: 4.7, 
        reviews: 312, 
        tags: [
            { name: "Intermediate", class: "bg-green" }, 
            { name: "Asian", class: "bg-blue" } 
        ],
        stats: { 
            prepTime: "15 min", 
            cookTime: "25 min", 
            servings: "4 people" 
        },
        ingredients: [ 
            "2 tablespoons green curry paste", 
            "400ml coconut milk", 
            "300g chicken breast, sliced", 
            "1 red bell pepper, sliced", 
            "100g green beans", 
            "1 eggplant, cubed", 
            "2 tablespoons fish sauce", 
            "1 tablespoon palm sugar", 
            "Fresh Thai basil leaves"
            
        ],
        instructions: [ 
            "Heat a large pot or wok over medium heat. Add curry paste and cook for 1 minute until fragrant.", 
            "Add half the coconut milk and stir to combine with the curry paste.",
            "Add sliced chicken and cook until no longer pink, about 5 minutes.", 
            "Add remaining coconut milk, vegetables, fish sauce, and palm sugar.",
            "Simmer for 15-20 minutes until vegetables are tender and sauce has thickened.",
            "Stir in fresh Thai basil leaves. Serve hot with jasmine rice. "
        ],
        Nutrition: [ 
            { name: "Calories ", value: "420", unit: "kcal" }, 
            { name: "Protein", value: "26", unit: "g" }, 
            { name: "Carbohydrates ", value: "22", unit: "g"},
            { name: "Fat", value: "26", unit: "g"},
            { name: "Fiber", value: "5", unit: "g" },
            { name: "Sodium", value: "890", unit: "mg" }
        ],
        chefTips:[ 
            "Adjust spice level by using more or less curry paste",
            "Add vegetables in stages based on cooking time needed",
            "Fresh Thai basil is essential for authentic flavor",
            "Use full-fat coconut milk for richest, creamiest sauce"
        ] 
    },





];
        

        let currentRecipeIndex = -1; 

        // 2. وظيفة عرض الوصفة
        function displayRecipe(recipe) {
            document.getElementById('recipe-image').src = recipe.image;
            document.getElementById('recipe-imageLG').src = recipe.image;
            document.getElementById('recipe-title').textContent = recipe.title;
            document.getElementById('recipe-subtitle').textContent = recipe.subtitle;
            document.getElementById('recipe-rating').textContent = recipe.rating;
            document.getElementById('recipe-reviews').textContent = `(${recipe.reviews} reviews)`;
            
            // الإحصائيات
            document.getElementById('stat-prep').textContent = recipe.stats.prepTime;
            document.getElementById('stat-cook').textContent = recipe.stats.cookTime;
            document.getElementById('stat-servings').textContent = recipe.stats.servings;

            // التاجات
            const tagsContainer = document.getElementById('recipe-tags');
            tagsContainer.innerHTML = '';
            recipe.tags.forEach(tag => {
                const span = document.createElement('span');
                span.className = `badge rounded-pill p-2 me-2 fw-normal ${tag.class}`;
                span.textContent = tag.name;
                tagsContainer.appendChild(span);
            });

            // قائمة المكونات (استخدام list-group-item لتبسيط التنسيق)
            const ingredientsList = document.getElementById('ingredients-list');
            ingredientsList.innerHTML = '';
            recipe.ingredients.forEach(item => {
                const li = document.createElement('li');
                li.className = 'custom-numbered'; 
                li.textContent = item;
                ingredientsList.appendChild(li);
            });
          
        




//instructions-datainner
// ... (ملء قائمة المكونات) ...

// كود ملء قائمة التعليمات (Instructions List) بنمط "نصائح الشيف"
const instructionslist = document.getElementById('instructions-list');
instructionslist.innerHTML = '';

recipe.instructions.forEach(item => { 
    const li = document.createElement('li');
  
    li.className = 'instruction-tip';

    const textSpan = document.createElement('span');
    textSpan.textContent = item;
    li.appendChild(textSpan);
    instructionslist.appendChild(li);
});



//nutrition-datainner
const nutritionContainer = document.getElementById('nutrition-content');
nutritionContainer.innerHTML = '<div id="nutrition-data-container" class="row"></div>'; 
const dataContainer = document.getElementById('nutrition-data-container');




recipe.Nutrition.forEach(item => { 


    const col = document.createElement('div');
  
    col.className = 'col-6 mb-2 '; 
    
    col.innerHTML = `
        <div class="nutrition-card d-flex justify-content-between  p-3 rounded-3 ">
            <div class=" mb-2 ">
            <span class=" fs-small text-secondary">${item.name}</span>
            </div>
            <div class="fw-bolder fs-value text-dark">
            ${item.value}${item.unit}
            </div>
        </div>
    `;
    dataContainer.appendChild(col);
});


//chefTips-datainner
const tipsContainer = document.getElementById('chefTips-content');
tipsContainer.innerHTML = '';
    
recipe.chefTips.forEach(tip => {
    const tipDiv = document.createElement('div');
   
    tipDiv.className = 'p-3 mb-3 bg-chefTips rounded-3 d-flex align-items-start '; 
    tipDiv.innerHTML = `
        <i class="fa-solid fa-circle-check me-2 mt-1" style="color: #E17100;"></i>
        <p class="mb-0 text-dark">${tip}</p>
    `;
    tipsContainer.appendChild(tipDiv);
});


// ===================================
// 💡 إضافة تنبيه وقت التحضير الطويل (Extended Preparation Time Alert)
// ===================================

const alertContainer = document.getElementById('recipe-alert-container');


// دالة مساعدة لتحويل الوقت إلى دقائق للمقارنة (تترك كما هي)
function timeToMinutes(timeStr) {
    if (!timeStr) return 0;
    const match = timeStr.match(/(\d+)\s*(min|hr)/i);
    if (match) {
        const value = parseInt(match[1]);
        const unit = match[2].toLowerCase();
        if (unit === 'hr') return value * 60;
        return value;
    }
    return 0;
}

// 💡 التعديل: نحسب الوقت الإجمالي
const prepTimeMinutes = timeToMinutes(recipe.stats.prepTime);
const cookTimeMinutes = timeToMinutes(recipe.stats.cookTime);
const totalTimeMinutes = prepTimeMinutes + cookTimeMinutes;

const EXTENDED_TIME_THRESHOLD = 45; // 45 دقيقة

if (totalTimeMinutes > EXTENDED_TIME_THRESHOLD) {
    alertContainer.innerHTML = `
        <div class="alert alert-danger alert-msg bg-danger-subtle rounded-3 p-3 mb-3 d-flex align-items-center" role="alert" id="extended-time-alert">
            <i class="fa-solid fa-triangle-exclamation text-danger fs-5 me-3"></i>
            <div>
                <strong class="text-danger">Extended Preparation Time</strong>
                <p class="mb-0 text-danger fs-small">
                    This recipe requires more than ${EXTENDED_TIME_THRESHOLD} minutes to prepare. Plan accordingly!
                </p>
            </div>
        </div>
    `;
} else {
    // إزالة التنبيه إذا كانت الوصفة لا تحتاج لوقت طويل
    alertContainer.innerHTML = '';
}

      
           
            const firstTabButton = document.getElementById('ingredients-tab');
            const firstTab = new bootstrap.Tab(firstTabButton);
            firstTab.show(); 
        }

      
        function changeRecipe() {
            let newIndex;
            do {
                newIndex = Math.floor(Math.random() * recipes.length);
            } while (newIndex === currentRecipeIndex && recipes.length > 1);

            currentRecipeIndex = newIndex;
            displayRecipe(recipes[currentRecipeIndex]);
        }
        
        // 4. التشغيل الأولي
        changeRecipe(); 
   
