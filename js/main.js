var  random;

// Array of random recipes
var recipes = [
    {
        title: "Greek Moussaka",
        desc: "Traditional layered eggplant casserole with lamb",
        prepTime: 30 ,
        cookTime: 60 ,
        servings: "4 people",
        rating: "4.8",
        reviews: 234,
        level: "Intermediate",
        cuisine: "Mediterranean",
        img: "images/photo-6.avif",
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
            "Slice eggplants and salt for 30 minutes.",
            "Brush eggplant slices with olive oil and grill.",
            "Cook lamb with onion and garlic. Add tomatoes and spices.",
            "Preheat oven to 180°C.",
            "Layer eggplant and meat sauce. Top with béchamel.",
            "Bake 45 minutes."
        ],
        nutrition: [
            { name: "Calories", value: "580 kcal" ,class_name:"fa-solid fa-fire"},
            { name: "Protein", value: "36g",class_name:"fa-solid fa-dumbbell",color:"blue-span" },
            { name: "Carbohydrates", value: "18g",class_name:"fa-solid fa-wheat-awn",color:"yellow-span"  },
            { name: "Fat", value: "12g",class_name:"fa-solid fa-droplet",color:"red-span" },
        ],
        tips: [
            "Salt eggplant to remove bitterness.",
            "Let rest 15 minutes before serving.",
            "Replace lamb with beef if needed.",
            
        ]
    },

    // Recipe 2
    {
        title: "French Onion Soup",
        desc: "Classic French soup made with caramelized onions and beef broth",
        prepTime: 15 ,
        cookTime: 30 ,
        servings: "2 people",
        rating: "4.7",
        reviews: 188,
        level: "Easy",
        cuisine: "French",
        img: "images/photo-3.avif",
        ingredients: [
            "2 large onions, thinly sliced",
            "1 tbsp butter",
            "1 tsp sugar",
            "2 cups beef broth",
            "1 garlic clove, minced",
            "Salt and black pepper",
            "Toasted bread",
            "Grated cheese (optional)"
        ],
        instructions: [
            "Melt butter and caramelize onions with sugar.",
            "Add garlic and cook for 1 minute.",
            "Pour beef broth and simmer 10–12 minutes.",
            "Season with salt and black pepper.",
            "Serve with toasted bread and cheese on top."
        ],
        nutrition: [
            { name: "Calories", value: "220 kcal" ,class_name:"fa-solid fa-fire"},
            { name: "Protein", value: "7g",class_name:"fa-solid fa-dumbbell",color:"blue-span" }
                 , { name: "Carbohydrates", value: "10g",class_name:"fa-solid fa-wheat-awn",color:"yellow-span"  },
            { name: "Fat", value: "30g",class_name:"fa-solid fa-droplet",color:"red-span" },
        ],
        tips: [
            "Slow caramelization gives a richer flavor.",
            "Use chicken broth if beef broth isn't available.",
            "Add thyme for a deeper aroma.",
            "Best served immediately."
        ]
    },

    // resipe 3
    {
        title: "Chicken Stir-Fry",
        desc: "Quick Asian-style stir-fry with vegetables and tender chicken",
        prepTime: 10 ,
        cookTime: 15 ,
        servings: "3 people",
        rating: "4.6",
        reviews: 201,
        level: "Easy",
        cuisine: "Asian",
        img: "images/photo-1.avif",
        ingredients: [
            "250g chicken breast, sliced",
            "1 cup mixed vegetables",
            "1 tbsp soy sauce",
            "1 tbsp oyster sauce",
            "1 tsp garlic, minced",
            "1 tbsp oil"
        ],
        instructions: [
            "Cook chicken until lightly browned.",
            "Add garlic and sauté for 30 seconds.",
            "Add vegetables and stir-fry 3–4 minutes.",
            "Add sauces and cook 2 more minutes.",
            "Serve hot with rice or noodles."
        ],
        nutrition: [
            { name: "Calories", value: "310 kcal",class_name:"fa-solid fa-fire" },
            { name: "Protein", value: "28g",class_name:"fa-solid fa-dumbbell",color:"blue-span" },
                  { name: "Carbohydrates", value: "28g",class_name:"fa-solid fa-wheat-awn",color:"yellow-span"  },
            { name: "Fat", value: "40g",class_name:"fa-solid fa-droplet",color:"red-span" },
        ],
        tips: [
            "Cut chicken evenly to cook faster.",
            "Add chili for a spicy version.",
            "Don’t overcook vegetables to keep them crunchy.",
            
        ]
    },

    // recipe 4
    {
        title: "Beef Tacos",
        desc: "Mexican-style tacos filled with seasoned beef and fresh vegetables",
        prepTime: 12 ,
        cookTime: 10,
        servings: "4 people",
        rating: "4.9",
        reviews: 310,
        level: "Easy",
        cuisine: "Mexican",
        img: "images/photo-4.avif",
        ingredients: [
            "200g ground beef",
            "1 tsp taco seasoning",
            "1 small onion, chopped",
            "1 tomato, diced",
            "Lettuce, shredded",
            "Tortilla wraps"
        ],
        instructions: [
            "Cook beef until browned.",
            "Add onion and taco seasoning.",
            "Warm tortillas.",
            "Fill with beef, lettuce, and tomato.",
            "Serve immediately."
        ],
        nutrition: [
            { name: "Calories", value: "430 kcal",class_name:"fa-solid fa-fire" },
            { name: "Protein", value: "22g",class_name:"fa-solid fa-dumbbell",color:"blue-span" },
                  { name: "Carbohydrates", value: "50g",class_name:"fa-solid fa-wheat-awn",color:"yellow-span"  },
            { name: "Fat", value: "15g",class_name:"fa-solid fa-droplet",color:"red-span" },
        ],
        tips: [
            "Toast tortillas for extra flavor.",
            "Add cheese or sour cream if desired.",
            "Use chicken instead of beef for a lighter version.",
            "Don’t overfill tacos—they break easily."
        ]
    },
    //  recipe 5
    {
        title: "Vegetable Curry",
        desc: "Creamy vegetable curry cooked with coconut milk and spices",
        prepTime: 15 ,
        cookTime: 20,
        servings: "2 people",
        rating: "4.5",
        reviews: 156,
        level: "Easy",
        cuisine: "Indian",
        img: "images/photo-5.avif",
        ingredients: [
            "1 potato, diced",
            "1 carrot, sliced",
            "1/2 cup peas",
            "1 small onion, chopped",
            "1 tbsp curry powder",
            "1 cup coconut milk",
            "1 tbsp oil"
        ],
        instructions: [
            "Sauté onions until soft.",
            "Add potatoes, carrots, and peas.",
            "Add curry powder and mix well.",
            "Pour coconut milk and simmer 10–12 minutes.",
            "Serve with rice or naan bread."
        ],
        nutrition: [
            { name: "Calories", value: "350 kcal",class_name:"fa-solid fa-fire" },
            { name: "Protein", value: "9g",class_name:"fa-solid fa-dumbbell",color:"blue-span" },
                  { name: "Carbohydrates", value: "19g",class_name:"fa-solid fa-wheat-awn",color:"yellow-span"  },
            { name: "Fat", value: "16g",class_name:"fa-solid fa-droplet",color:"red-span" },
        ],
        tips: [
            "Add chili if you want it spicy.",
            "Use sweet potato for thicker consistency.",
            "Coconut milk must not boil too hard.",
            "Perfect with basmati rice.",
            "Use sweet potato for thicker consistency."
        ]
    },
    {
    title: "Caprese Sandwich",
    desc: "Fresh Italian sandwich made with tomato, mozzarella, and basil.",
    prepTime: 10,
    cookTime: 0,
    servings: "1 person",
    rating: "4.6",
    reviews: 158,
    level: "Easy",
    cuisine: "Italian",
    img: "images/photo-10.avif",
    ingredients: [
        "2 slices ciabatta bread",
        "Fresh mozzarella",
        "Tomato slices",
        "Fresh basil leaves",
        "Olive oil",
        "Balsamic glaze",
        "Salt & black pepper"
    ],
    instructions: [
        "Slice the bread and drizzle with olive oil.",
        "Layer tomato, mozzarella, and basil.",
        "Season with salt and pepper.",
        "Add balsamic glaze.",
        "Toast lightly if desired and serve."
    ],
    nutrition: [
        { name: "Calories", value: "420 kcal", class_name:"fa-solid fa-fire" },
        { name: "Protein", value: "18g", class_name:"fa-solid fa-dumbbell", color:"blue-span" },
        { name: "Carbohydrates", value: "44g", class_name:"fa-solid fa-wheat-awn", color:"yellow-span" },
        { name: "Fat", value: "16g", class_name:"fa-solid fa-droplet", color:"red-span" }
    ],
    tips: [
        "Use fresh buffalo mozzarella for the best flavor.",
        "You can toast the bread for extra crunch.",
        "Add pesto for a richer taste."
    ]
}
,
{
    title: "BBQ Pulled Pork",
    desc: "Slow-cooked shredded pork mixed with smoky BBQ sauce.",
    prepTime: 20,
    cookTime: 240,
    servings: "4 people",
    rating: "4.9",
    reviews: 301,
    level: "Intermediate",
    cuisine: "American",
    img: "images/photo-11.avif",
    ingredients: [
        "1 kg pork shoulder (or beef alternative)",
        "1 cup BBQ sauce",
        "1 onion, sliced",
        "1 tsp paprika",
        "1 tsp garlic powder",
        "Salt & black pepper",
        "Burger buns"
    ],
    instructions: [
        "Season the meat with paprika, salt, and garlic powder.",
        "Slow-cook for 3–4 hours until tender.",
        "Shred the meat using two forks.",
        "Mix with BBQ sauce.",
        "Serve inside toasted buns."
    ],
    nutrition: [
        { name: "Calories", value: "680 kcal", class_name:"fa-solid fa-fire" },
        { name: "Protein", value: "40g", class_name:"fa-solid fa-dumbbell", color:"blue-span" },
        { name: "Carbohydrates", value: "28g", class_name:"fa-solid fa-wheat-awn", color:"yellow-span" },
        { name: "Fat", value: "38g", class_name:"fa-solid fa-droplet", color:"red-span" }
    ],
    tips: [
        "For a smoky flavor, add liquid smoke.",
        "Use beef if pork isn’t available.",
        "Great with coleslaw on top."
    ]
}
,

{
    title: "Honey Garlic Salmon",
    desc: "Pan-seared salmon glazed with sweet honey garlic sauce.",
    prepTime: 10,
    cookTime: 15,
    servings: "2 people",
    rating: "4.7",
    reviews: 192,
    level: "Easy",
    cuisine: "Asian",
    img: "images/photo-12.avif",
    ingredients: [
        "2 salmon fillets",
        "2 tbsp honey",
        "1 tbsp soy sauce",
        "2 cloves garlic, minced",
        "1 tbsp lemon juice",
        "Salt and pepper"
    ],
    instructions: [
        "Mix honey, soy sauce, garlic, and lemon.",
        "Season salmon with salt and pepper.",
        "Sear salmon until golden.",
        "Pour sauce and simmer until thick.",
        "Serve with rice or veggies."
    ],
    nutrition: [
        { name: "Calories", value: "360 kcal", class_name:"fa-solid fa-fire" },
        { name: "Protein", value: "34g", class_name:"fa-solid fa-dumbbell", color:"blue-span" },
        { name: "Carbohydrates", value: "12g", class_name:"fa-solid fa-wheat-awn", color:"yellow-span" },
        { name: "Fat", value: "18g", class_name:"fa-solid fa-droplet", color:"red-span" }
    ],
    tips: [
        "Don’t overcook salmon to keep it tender.",
        "Add chili flakes for a spicy kick.",
        "Use fresh lemon for a better glaze."
    ]
}
,
{
    title: "Caesar Salad",
    desc: "Classic crispy romaine salad with chicken and creamy dressing.",
    prepTime: 15,
    cookTime: 10,
    servings: "2 people",
    rating: "4.5",
    reviews: 140,
    level: "Easy",
    cuisine: "American",
    img: "images/photo-13.avif",
    ingredients: [
        "Romaine lettuce",
        "Grilled chicken breast",
        "Parmesan cheese",
        "Croutons",
        "2 tbsp mayonnaise",
        "1 tsp Dijon mustard",
        "1 clove garlic",
        "1 tbsp lemon juice"
    ],
    instructions: [
        "Chop lettuce into large pieces.",
        "Mix mayo, lemon, mustard, and garlic.",
        "Add chicken slices to the lettuce.",
        "Pour dressing and toss.",
        "Top with parmesan and croutons."
    ],
    nutrition: [
        { name: "Calories", value: "310 kcal", class_name:"fa-solid fa-fire" },
        { name: "Protein", value: "24g", class_name:"fa-solid fa-dumbbell", color:"blue-span" },
        { name: "Carbohydrates", value: "14g", class_name:"fa-solid fa-wheat-awn", color:"yellow-span" },
        { name: "Fat", value: "18g", class_name:"fa-solid fa-droplet", color:"red-span" }
    ],
    tips: [
        "Add anchovy paste for true Caesar flavor.",
        "Toast your own croutons for crispiness.",
        "Use grilled shrimp instead of chicken."
    ]
}
,
{
    title: "Chicken Tikka Masala",
    desc: "Indian spiced chicken cooked in creamy tomato sauce.",
    prepTime: 25,
    cookTime: 35,
    servings: "3 people",
    rating: "4.9",
    reviews: 410,
    level: "Intermediate",
    cuisine: "Indian",
    img: "images/photo-14.avif",
    ingredients: [
        "500g chicken breast",
        "1 cup yogurt",
        "Tikka masala spice mix",
        "1 tbsp grated ginger",
        "400g tomato sauce",
        "1/2 cup cooking cream"
    ],
    instructions: [
        "Marinate chicken in yogurt, tikka spice, and ginger.",
        "Sear chicken pieces halfway.",
        "Add tomato sauce and simmer.",
        "Pour cream and cook until thick.",
        "Serve with basmati rice."
    ],
    nutrition: [
        { name: "Calories", value: "520 kcal", class_name:"fa-solid fa-fire" },
        { name: "Protein", value: "42g", class_name:"fa-solid fa-dumbbell", color:"blue-span" },
        { name: "Carbohydrates", value: "22g", class_name:"fa-solid fa-wheat-awn", color:"yellow-span" },
        { name: "Fat", value: "28g", class_name:"fa-solid fa-droplet", color:"red-span" }
    ],
    tips: [
        "Marinate overnight for stronger flavor.",
        "Use ghee instead of oil for richness.",
        "Add chili for extra heat."
    ]
}
,
{
    title: "Thai Green Curry",
    desc: "Creamy coconut-based curry with chicken and aromatic herbs.",
    prepTime: 20,
    cookTime: 25,
    servings: "3 people",
    rating: "4.8",
    reviews: 267,
    level: "Intermediate",
    cuisine: "Thai",
    img: "images/photo-15.avif",
    ingredients: [
        "Chicken strips",
        "2 tbsp green curry paste",
        "1 can coconut milk",
        "Bell peppers",
        "Onion slices",
        "Thai basil leaves"
    ],
    instructions: [
        "Sauté curry paste in a spoon of oil.",
        "Add chicken and cook until white.",
        "Pour coconut milk and bring to boil.",
        "Add vegetables and simmer.",
        "Serve with jasmine rice."
    ],
    nutrition: [
        { name: "Calories", value: "450 kcal", class_name:"fa-solid fa-fire" },
        { name: "Protein", value: "32g", class_name:"fa-solid fa-dumbbell", color:"blue-span" },
        { name: "Carbohydrates", value: "18g", class_name:"fa-solid fa-wheat-awn", color:"yellow-span" },
        { name: "Fat", value: "26g", class_name:"fa-solid fa-droplet", color:"red-span" }
    ],
    tips: [
        "Use fresh Thai basil for best aroma.",
        "Add kaffir lime leaves for authentic flavor.",
        "Adjust spiciness by adding more paste."
    ]
}

];



// Function to render recipe
function renderRecipe(recipe) {

    //ingredients

    var ingredientsHTML = "";
for (var i = 0; i < recipe.ingredients.length; i++) {
    ingredientsHTML += "<p><span>" + (i + 1) + "</span> " + recipe.ingredients[i] + "</p>";
}

//instructions

var instructionsHTML = "";
for (var i = 0; i < recipe.instructions.length; i++) {
    instructionsHTML += "<p><span>" + (i + 1) + "</span> " + recipe.instructions[i] + "</p>";
}

//nutrition

var nutritionHTML = "";
for (var i = 0; i < recipe.nutrition.length; i++) {
    var n = recipe.nutrition[i];
    nutritionHTML += `
        <div class="inner-box p-3 rounded-4 d-flex align-items-center justify-content-between">
            <div class="d-flex align-items-center justify-content-center">
                <div class="box-icon-2 ${n.color}">
                    <i class="${n.class_name}"></i>
                </div>
                <span>${n.name}</span>
            </div>
            <p>${n.value}</p>
        </div>
    `;
}

//tips

var tipsHTML = "";
for (var i = 0; i < recipe.tips.length; i++) {
    var t = recipe.tips[i];
    tipsHTML += `
        <div class="box-error bage rounded-4">
            <p><span><i class="special fa-solid fa-check"></i></span>${t}</p>
        </div>
    `;
}

    document.querySelector("main").innerHTML = `
        <div class="container">
            <div class="parent rounded-4 overflow-hidden d-flex flex-wrap">

                <div class="child-1 position-relative">
                    <img src="${recipe.img}" alt="photo">
                    <div class="raite position-absolute">
                        <i class="fa-solid fa-star"></i>
                        <p>${recipe.rating} <span>(${recipe.reviews} reviews)</span></p>
                    </div>

                    <div class="time-cook position-absolute px-5 py-4 rounded-4 d-flex justify-content-between align-items-center ">
                        <div class="child">
                            <i class="fa-solid fa-clock"></i>
                            <span>Prep Time</span>
                            <p>${recipe.prepTime} min</p>
                        </div>

                        <div class="child">
                            <i class="red fa-solid fa-fire-burner"></i>
                            <span>Cook Time</span>
                            <p>${recipe.cookTime} min</p>
                        </div>

                        <div class="child">
                            <i class="blue fa-solid fa-users"></i>
                            <span>Servings</span>
                            <p>${recipe.servings}</p>
                        </div>
                    </div>
                </div>

                <div class="child-2">
                    <span class="one">${recipe.level}</span>
                    <span class="two">${recipe.cuisine}</span>

                    <div class="box-text d-flex justify-content-between">
                        <div>
                            <h2>${recipe.title}</h2>
                            <p>${recipe.desc}</p>
                        </div>
                        <div class="d-flex">
                            <div class="box-icon-2">
                                <i class="fa-solid fa-bookmark"></i>
                            </div>
                            <div class="box-icon-2">
                                <i class="fa-solid fa-diagram-project"></i>
                            </div>
                        </div>
                    </div>
                        <div class="box-error rounded-4 ${recipe.cookTime+recipe.prepTime<45?"d-none":""} d-flex align-items-center">
                        <i class="fa-solid fa-triangle-exclamation"></i>
                        <div>
                            <h3>Extended Preparation Time</h3>
                            <p>This recipe requires more than 45 minutes to prepare. Plan accordingly!</p>
                        </div> 
                     </div>
                    <ul class="nav nav-tabs d-flex align-items-center justify-content-center" id="myTab" role="tablist">
                        <li class="nav-item">
                            <button class="nav-link active" data-bs-toggle="tab" data-bs-target="#ingredientsTab"><i class="fa-solid fa-list-check"></i>  Ingredients</button>
                        </li>
                        <li class="nav-item">
                            <button class="nav-link" data-bs-toggle="tab" data-bs-target="#instructionsTab"><i class="fa-solid fa-book-open"></i> Instructions</button>
                        </li>
                        <li class="nav-item">
                            <button class="nav-link" data-bs-toggle="tab" data-bs-target="#nutritionTab"><i class="fa-solid fa-chart-pie"></i> Nutrition</button>
                        </li>
                        <li class="nav-item">
                            <button class="nav-link" data-bs-toggle="tab" data-bs-target="#tipsTab"><i class="fa-solid fa-lightbulb"></i> Chef’s Tips</button>
                        </li>
                    </ul>

                    <div class="tab-content">
                        <div class="tab-pane fade show active" id="ingredientsTab">
                            <div class="box-grident rounded-4 p-4">
                                ${ingredientsHTML}
                            </div>
                        </div>

                        <div class="tab-pane fade" id="instructionsTab">
                            <div class="box-instructions rounded-4 p-4">
                                ${instructionsHTML}
                            </div>
                        </div>

                        <div class="tab-pane fade" id="nutritionTab">
                        <div class="box-nutrution flex-wrap  d-flex gap-3">
                            ${nutritionHTML}
                        </div>
                        </div>

                        <div class="tab-pane fade" id="tipsTab">
                            <div class="box-tips rounded-4 p-4">
                                ${tipsHTML}
                            </div>
                        </div>
                    </div>

                    <div class="parent-btn">
                        <button id="reloadBtn" class="btn rounded-4"><i class="fa-solid fa-repeat"></i> Try Another Recipe</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.getElementById("reloadBtn").addEventListener("click", () => loadRandomRecipe());
}

function loadRandomRecipe() {
   random = Math.floor(Math.random() * recipes.length);
    renderRecipe(recipes[random]);
    console.log( random);
}
window.onload = loadRandomRecipe;
