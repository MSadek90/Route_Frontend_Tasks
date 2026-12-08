



/*1- data structure for each meal*/
var array_meals = [
    {
        "name": "Creamy Spaghetti Carbonara",
        "description": "A classic Italian pasta dish with eggs, cheese, and pancetta",
        "image": "gourmet spaghetti carbonara pasta dish, professional food photography, appetizing",
        "imgCover": "https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=800&auto=format&fit=crop",
        "prepTime": "15 min",
        "cookTime": "20 min",
        "totalTime": 35,
        "servings": "4 people",
        "difficulty": "Easy",
        "category": "Italian",
        "ratingsAverage": 4.8,
        "ratingsQuantity": 234,
        "ingredients": [
            "400g spaghetti pasta",
            "200g pancetta or guanciale, diced",
            "4 large eggs",
            "100g Pecorino Romano cheese, grated",
            "50g Parmesan cheese, grated",
            "Freshly ground black pepper",
            "Salt for pasta water"
        ],
        "instructions": [
            "Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
            "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
            "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.",
            "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.",
            "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.",
            "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!"
        ],
        "nutrition": {
            "calories": "520 kcal",
            "protein": "28g",
            "carbs": "62g",
            "fat": "18g",
            "fiber": "3g",
            "sodium": "680mg"
        },
        "chefTips": [
            "Use room temperature eggs for a smoother sauce consistency",
            "Work quickly when mixing eggs with hot pasta to avoid scrambling",
            "Reserve extra pasta water - it's the secret to perfect creaminess",
            "Freshly grated cheese makes all the difference in flavor",
            "Never add cream - authentic carbonara is made with eggs only"
        ]
    },
    {
        "name": "Honey Garlic Salmon",
        "description": "Pan-seared salmon with a sweet and savory glaze",
        "image": "honey garlic salmon with vegetables, gourmet presentation, food photography",
        "imgCover": "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=800&auto=format&fit=crop",
        "prepTime": "10 min",
        "cookTime": "15 min",
        "totalTime": 25,
        "servings": "2 people",
        "difficulty": "Easy",
        "category": "Seafood",
        "ratingsAverage": 4.9,
        "ratingsQuantity": 187,
        "ingredients": [
            "2 salmon fillets (6oz each)",
            "3 tablespoons honey",
            "2 tablespoons soy sauce",
            "4 cloves garlic, minced",
            "1 tablespoon olive oil",
            "1 teaspoon fresh ginger, grated",
            "Sesame seeds for garnish",
            "Green onions, sliced"
        ],
        "instructions": [
            "Pat salmon fillets dry with paper towels. Season with salt and pepper.",
            "In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.",
            "Heat olive oil in a large skillet over medium-high heat.",
            "Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden.",
            "Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes.",
            "Garnish with sesame seeds and sliced green onions. Serve with steamed vegetables or rice."
        ],
        "nutrition": {
            "calories": "380 kcal",
            "protein": "35g",
            "carbs": "28g",
            "fat": "14g",
            "fiber": "0g",
            "sodium": "720mg"
        },
        "chefTips": [
            "Don't overcook salmon - it should be slightly pink in the center",
            "Use wild-caught salmon for best flavor and nutrition",
            "Let the sauce caramelize slightly for deeper flavor",
            "Pair with steamed broccoli or asparagus for a complete meal"
        ]
    },
    {
        "name": "Thai Green Curry",
        "description": "Vibrant and aromatic curry with vegetables and coconut milk",
        "image": "thai green curry with vegetables, vibrant and aromatic, asian cuisine, food photography",
        "imgCover": "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?q=80&w=800&auto=format&fit=crop",
        "prepTime": "15 min",
        "cookTime": "25 min",
        "totalTime": 40,
        "servings": "4 people",
        "difficulty": "Intermediate",
        "category": "Asian",
        "ratingsAverage": 4.7,
        "ratingsQuantity": 312,
        "ingredients": [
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
        "instructions": [
            "Heat a large pot or wok over medium heat. Add curry paste and cook for 1 minute until fragrant.",
            "Add half the coconut milk and stir to combine with the curry paste.",
            "Add sliced chicken and cook until no longer pink, about 5 minutes.",
            "Add remaining coconut milk, vegetables, fish sauce, and palm sugar.",
            "Simmer for 15-20 minutes until vegetables are tender and sauce has thickened.",
            "Stir in fresh Thai basil leaves. Serve hot with jasmine rice."
        ],
        "nutrition": {
            "calories": "420 kcal",
            "protein": "26g",
            "carbs": "22g",
            "fat": "26g",
            "fiber": "5g",
            "sodium": "890mg"
        },
        "chefTips": [
            "Adjust spice level by using more or less curry paste",
            "Add vegetables in stages based on cooking time needed",
            "Fresh Thai basil is essential for authentic flavor",
            "Use full-fat coconut milk for richest, creamiest sauce"
        ]
    },
    {
        "name": "Classic Beef Burger",
        "description": "Juicy homemade burger with all the fixings",
        "image": "gourmet beef burger with lettuce tomato cheese, professional food photography",
        "imgCover": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop",
        "prepTime": "15 min",
        "cookTime": "20 min",
        "totalTime": 35,
        "servings": "4 people",
        "difficulty": "Easy",
        "category": "American",
        "ratingsAverage": 4.6,
        "ratingsQuantity": 421,
        "ingredients": [
            "500g ground beef (80/20)",
            "4 burger buns",
            "4 slices cheddar cheese",
            "Lettuce leaves",
            "Tomato slices",
            "Red onion, sliced",
            "Pickles",
            "Burger sauce or condiments"
        ],
        "instructions": [
            "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
            "Season patties generously with salt and pepper on both sides.",
            "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
            "Add cheese slices in the last minute of cooking and cover to melt.",
            "Toast burger buns lightly on the grill or in a pan.",
            "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce."
        ],
        "nutrition": {
            "calories": "650 kcal",
            "protein": "38g",
            "carbs": "42g",
            "fat": "35g",
            "fiber": "2g",
            "sodium": "920mg"
        },
        "chefTips": [
            "Don't press down on burgers while cooking - keeps them juicy",
            "Make indent in center to prevent burger from puffing up",
            "Let patties rest for 2-3 minutes before serving",
            "Toast buns for better texture and flavor"
        ]
    },
];



/*2- Variables */
var index_meals = 0;
var ingredientsTab = document.querySelector(".hero-ingredients ul");
var instructionsTab = document.querySelector(".hero-steps");
var nutritionTab = document.getElementById("nutrition-pane");
var chefInfoTab = document.querySelector(".hero-tips");
var mealimg = document.querySelector(".hero-image img");
var mealName = document.querySelector(".hero-title");
var mealDescription = document.querySelector(".hero-description");
var mealDifficulty = document.querySelector(".hero-badge-easy");
var mealCategory = document.querySelector(".hero-badge-category");




/*3- Function to try button*****/
function trybutton() {
    index_meals++;
    if (index_meals == array_meals.length) {
        index_meals = 0;
    }

    displayMeal(index_meals);
}




/*4- Function disply meals*****/
function displayMeal(index) {

    var meal = array_meals[index];


    /**img */
    mealimg.src = meal.imgCover;

    /*name*/
    mealName.textContent = meal.name;

    /*description*/
    mealDescription.textContent = meal.description;

    /*difficulty*/
    mealDifficulty.textContent = meal.difficulty;

    /*category*/
    mealCategory.textContent = meal.category;

    

    /*****IngredientsCartona* */
    var ingredientsCartona = "";
    for (var i = 0; i < meal.ingredients.length; i++) {
        ingredientsCartona += `<li class="d-flex align-items-start">
                                        <span
                                            class="hero-ingredient-number rounded-circle d-flex justify-content-center align-items-center flex-shrink-0 me-3">1</span>
                                        <span class="hero-ingredient-text">${meal.ingredients[i]}</span>
                                    </li>`;
    }

    ingredientsTab.innerHTML = ingredientsCartona;



    /*Instructions Cartona */


    var instructionsCartona = "";
    for (var i = 0; i < meal.instructions.length; i++) {
        instructionsCartona += `<div class="d-flex align-items-start">
            <span class="hero-step-number rounded-4 d-flex justify-content-center align-items-center flex-shrink-0 me-3">${i + 1}</span>
            <p class="hero-step-text mb-0 pt-2">${meal.instructions[i]}</p>
        </div>`;
    }

    instructionsTab.innerHTML = instructionsCartona;

    /*Nutrition Cartona */



    nutritionTab.innerHTML = `
        <div class="row g-3">
            <div class="col-12 col-md-6">
                <div class="hero-nutrition-item d-flex justify-content-between align-items-center p-3 rounded-3">
                    <div class="d-flex align-items-center">
                        <span class="hero-nutrition-icon hero-nutrition-calories rounded-2 d-flex justify-content-center align-items-center me-3"><i class="fa-solid fa-fire"></i></span>
                        <span class="hero-nutrition-label">Calories</span>
                    </div>
                    <span class="hero-nutrition-value">${meal.nutrition.calories}</span>
                </div>
            </div>
            <div class="col-12 col-md-6">
                <div class="hero-nutrition-item d-flex justify-content-between align-items-center p-3 rounded-3">
                    <div class="d-flex align-items-center">
                        <span class="hero-nutrition-icon hero-nutrition-protein rounded-2 d-flex justify-content-center align-items-center me-3"><i class="fa-solid fa-dumbbell"></i></span>
                        <span class="hero-nutrition-label">Protein</span>
                    </div>
                    <span class="hero-nutrition-value">${meal.nutrition.protein}</span>
                </div>
            </div>
            <div class="col-12 col-md-6">
                <div class="hero-nutrition-item d-flex justify-content-between align-items-center p-3 rounded-3">
                    <div class="d-flex align-items-center">
                        <span class="hero-nutrition-icon hero-nutrition-carbs rounded-2 d-flex justify-content-center align-items-center me-3"><i class="fa-solid fa-wheat-awn"></i></span>
                        <span class="hero-nutrition-label">Carbohydrates</span>
                    </div>
                    <span class="hero-nutrition-value">${meal.nutrition.carbs}</span>
                </div>
            </div>
            <div class="col-12 col-md-6">
                <div class="hero-nutrition-item d-flex justify-content-between align-items-center p-3 rounded-3">
                    <div class="d-flex align-items-center">
                        <span class="hero-nutrition-icon hero-nutrition-fat rounded-2 d-flex justify-content-center align-items-center me-3"><i class="fa-solid fa-droplet"></i></span>
                        <span class="hero-nutrition-label">Fat</span>
                    </div>
                    <span class="hero-nutrition-value">${meal.nutrition.fat}</span>
                </div>
            </div>
            <div class="col-12 col-md-6">
                <div class="hero-nutrition-item d-flex justify-content-between align-items-center p-3 rounded-3">
                    <div class="d-flex align-items-center">
                        <span class="hero-nutrition-icon hero-nutrition-fiber rounded-2 d-flex justify-content-center align-items-center me-3"><i class="fa-solid fa-seedling"></i></span>
                        <span class="hero-nutrition-label">Fiber</span>
                    </div>
                    <span class="hero-nutrition-value">${meal.nutrition.fiber}</span>
                </div>
            </div>
            <div class="col-12 col-md-6">
                <div class="hero-nutrition-item d-flex justify-content-between align-items-center p-3 rounded-3">
                    <div class="d-flex align-items-center">
                        <span class="hero-nutrition-icon hero-nutrition-sodium rounded-2 d-flex justify-content-center align-items-center me-3"><i class="fa-solid fa-cube"></i></span>
                        <span class="hero-nutrition-label">Sodium</span>
                    </div>
                    <span class="hero-nutrition-value">${meal.nutrition.sodium}</span>
                </div>
            </div>
        </div>`;

    /*Chef Tips */

    var chefTipsCartona = "";
    for (var i = 0; i < meal.chefTips.length; i++) {
        chefTipsCartona += `
           <div class="hero-tip d-flex align-items-start p-3 rounded-3">
               <i class="fa-solid fa-circle-check me-3 mt-1"></i>
               <p class="hero-tip-text mb-0">${meal.chefTips[i]}</p>
           </div>`;
    }
    chefInfoTab.innerHTML = chefTipsCartona;

}

displayMeal(index_meals);