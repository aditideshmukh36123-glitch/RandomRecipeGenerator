// Complete recipes covering Mood × Season × Time combinations
const recipes = [
  // Happy
  {name: "Happy Summer Breakfast Smoothie", mood:"happy", season:"summer", time:"breakfast", steps:["Blend banana, mango, and yogurt.", "Pour into a glass and serve chilled."]},
  {name: "Happy Summer Lunch Salad", mood:"happy", season:"summer", time:"lunch", steps:["Chop fresh veggies.", "Add olive oil and lemon dressing.", "Serve chilled."]},
  {name: "Happy Summer Dinner Pasta", mood:"happy", season:"summer", time:"dinner", steps:["Boil pasta.", "Toss with tomato sauce and veggies.", "Serve hot."]},
  {name: "Happy Summer Snack Fruit Bowl", mood:"happy", season:"summer", time:"snack", steps:["Chop seasonal fruits.", "Mix and serve immediately."]},

  {name: "Happy Winter Breakfast Porridge", mood:"happy", season:"winter", time:"breakfast", steps:["Cook oats with milk.", "Add honey and nuts.", "Serve warm."]},
  {name: "Happy Winter Lunch Veg Soup", mood:"happy", season:"winter", time:"lunch", steps:["Chop veggies.", "Boil with broth.", "Blend and serve hot."]},
  {name: "Happy Winter Dinner Baked Chicken", mood:"happy", season:"winter", time:"dinner", steps:["Marinate chicken.", "Bake at 180°C for 30 mins.", "Serve hot."]},
  {name: "Happy Winter Snack Cookies", mood:"happy", season:"winter", time:"snack", steps:["Mix flour, sugar, and butter.", "Bake for 15 mins.", "Cool and serve."]},

  {name: "Happy Monsoon Breakfast Poha", mood:"happy", season:"monsoon", time:"breakfast", steps:["Rinse poha.", "Cook with spices and veggies.", "Serve hot."]},
  {name: "Happy Monsoon Lunch Khichdi", mood:"happy", season:"monsoon", time:"lunch", steps:["Cook rice and lentils.", "Add spices and veggies.", "Serve hot."]},
  {name: "Happy Monsoon Dinner Veg Curry", mood:"happy", season:"monsoon", time:"dinner", steps:["Cook veggies with spices.", "Add coconut milk.", "Serve with rice."]},
  {name: "Happy Monsoon Snack Pakoras", mood:"happy", season:"monsoon", time:"snack", steps:["Mix gram flour and veggies.", "Deep fry until golden.", "Serve hot."]},

  // Relaxed
  {name: "Relaxed Summer Breakfast Smoothie Bowl", mood:"relaxed", season:"summer", time:"breakfast", steps:["Blend fruits.", "Pour into bowl and add toppings.", "Serve chilled."]},
  {name: "Relaxed Summer Lunch Quinoa Salad", mood:"relaxed", season:"summer", time:"lunch", steps:["Cook quinoa.", "Add veggies and dressing.", "Serve cold."]},
  {name: "Relaxed Summer Dinner Grilled Fish", mood:"relaxed", season:"summer", time:"dinner", steps:["Marinate fish.", "Grill for 10 mins.", "Serve with lemon."]},
  {name: "Relaxed Summer Snack Veg Wrap", mood:"relaxed", season:"summer", time:"snack", steps:["Fill wrap with veggies and hummus.", "Roll and serve."]},

  {name: "Relaxed Winter Breakfast Hot Chocolate", mood:"relaxed", season:"winter", time:"breakfast", steps:["Heat milk.", "Add cocoa powder and sugar.", "Serve warm."]},
  {name: "Relaxed Winter Lunch Tomato Soup", mood:"relaxed", season:"winter", time:"lunch", steps:["Boil tomatoes.", "Blend with spices.", "Serve hot."]},
  {name: "Relaxed Winter Dinner Veg Lasagna", mood:"relaxed", season:"winter", time:"dinner", steps:["Layer pasta, veggies, and sauce.", "Bake 25 mins.", "Serve hot."]},
  {name: "Relaxed Winter Snack Roasted Nuts", mood:"relaxed", season:"winter", time:"snack", steps:["Roast assorted nuts.", "Add a pinch of salt.", "Serve warm."]},

  {name: "Relaxed Monsoon Breakfast Idli", mood:"relaxed", season:"monsoon", time:"breakfast", steps:["Steam idli batter for 10 mins.", "Serve with chutney."]},
  {name: "Relaxed Monsoon Lunch Vegetable Pulao", mood:"relaxed", season:"monsoon", time:"lunch", steps:["Cook rice with spices and veggies.", "Serve hot."]},
  {name: "Relaxed Monsoon Dinner Dosa", mood:"relaxed", season:"monsoon", time:"dinner", steps:["Prepare dosa batter.", "Cook on skillet until crisp.", "Serve with chutney."]},
  {name: "Relaxed Monsoon Snack Samosa", mood:"relaxed", season:"monsoon", time:"snack", steps:["Prepare dough.", "Fill with potato mixture.", "Deep fry and serve."]},

  // Energetic
  {name: "Energetic Summer Breakfast Oats", mood:"energetic", season:"summer", time:"breakfast", steps:["Cook oats with milk.", "Add fruits and nuts.", "Serve cold or warm."]},
  {name: "Energetic Summer Lunch Chicken Salad", mood:"energetic", season:"summer", time:"lunch", steps:["Grill chicken.", "Mix with salad veggies.", "Serve chilled."]},
  {name: "Energetic Summer Dinner Stir Fry", mood:"energetic", season:"summer", time:"dinner", steps:["Stir fry veggies and tofu.", "Add soy sauce.", "Serve hot."]},
  {name: "Energetic Summer Snack Protein Bar", mood:"energetic", season:"summer", time:"snack", steps:["Mix oats, nuts, and honey.", "Press into bar shape.", "Serve immediately."]},

  {name: "Energetic Winter Breakfast Pancakes", mood:"energetic", season:"winter", time:"breakfast", steps:["Mix flour, milk, and eggs.", "Cook on skillet.", "Serve with syrup."]},
  {name: "Energetic Winter Lunch Lentil Soup", mood:"energetic", season:"winter", time:"lunch", steps:["Cook lentils with spices.", "Blend until smooth.", "Serve hot."]},
  {name: "Energetic Winter Dinner Chicken Stir Fry", mood:"energetic", season:"winter", time:"dinner", steps:["Stir fry chicken and veggies.", "Add soy sauce.", "Serve hot."]},
  {name: "Energetic Winter Snack Trail Mix", mood:"energetic", season:"winter", time:"snack", steps:["Mix nuts, dried fruits, and chocolate chips.", "Serve immediately."]},

  {name: "Energetic Monsoon Breakfast Upma", mood:"energetic", season:"monsoon", time:"breakfast", steps:["Roast semolina.", "Add veggies and water.", "Cook until fluffy.", "Serve hot."]},
  {name: "Energetic Monsoon Lunch Masala Rice", mood:"energetic", season:"monsoon", time:"lunch", steps:["Cook rice with spices.", "Add vegetables.", "Serve hot."]},
  {name: "Energetic Monsoon Dinner Paneer Curry", mood:"energetic", season:"monsoon", time:"dinner", steps:["Cook paneer with spices.", "Add tomato gravy.", "Serve with rice."]},
  {name: "Energetic Monsoon Snack Corn Chaat", mood:"energetic", season:"monsoon", time:"snack", steps:["Boil corn.", "Add spices, lemon, and herbs.", "Serve hot."]}
];
const generateBtn = document.getElementById("generate");

generateBtn.addEventListener("click", () => {
  const mood = document.getElementById("mood").value;
  const season = document.getElementById("season").value;
  const time = document.getElementById("time").value;

  const filteredRecipes = recipes.filter(r => {
    if(mood && r.mood !== mood) return false;
    if(season && r.season !== season) return false;
    if(time && r.time !== time) return false;
    return true;
  });

  if(filteredRecipes.length === 0){
    alert("No recipe matches your selection!");
    return;
  }

  const randomRecipe = filteredRecipes[Math.floor(Math.random() * filteredRecipes.length)];

  // Open new screen with recipe flip card
  const recipeWindow = window.open("", "_blank");
  recipeWindow.document.write(`
    <html>
      <head>
        <title>${randomRecipe.name}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: Arial; background:#f4f4f4; display:flex; justify-content:center; align-items:center; min-height:100vh; margin:0; }
          .container { perspective: 1000px; }
          .card {
            width: 90vw;
            max-width: 450px;
            height: auto;
            background: white;
            border-radius: 15px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
            transition: transform 0.8s;
            transform-style: preserve-3d;
            cursor: pointer;
          }
          .card.flipped { transform: rotateY(180deg); }
          .card-front, .card-back {
            position: relative;
            backface-visibility: hidden;
            padding: 20px;
          }
          .card-front { 
            display:flex; 
            flex-direction: column; 
            align-items: center; 
            justify-content: center; 
          }
          .card-front h1 { color:#ff6347; text-align:center; font-size:24px; margin-bottom:10px; }
          .card-front p { margin:5px 0; font-weight:500; }
          .card-back { 
            position:absolute;
            top:0; left:0; 
            width:100%; height:100%; 
            transform: rotateY(180deg); 
            background:#fff; 
            overflow-y:auto; 
          }
          .card-back h3 { margin-top:0; color:#333; }
          .card-back ol { padding-left:20px; margin-top:10px; }
          .card-back li { margin-bottom:10px; }
          button {
            margin-top: 20px;
            padding: 10px 20px;
            border:none;
            border-radius:8px;
            background:#ff6347;
            color:white;
            font-size:16px;
            cursor:pointer;
          }
          button:hover { background:#ff3a1a; }
          @media(max-width:600px) {
            .card { width: 95vw; }
            .card-front h1 { font-size:20px; }
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="card" id="flipCard">
            <div class="card-front">
              <h1>${randomRecipe.name}</h1>
              <p><strong>Mood:</strong> ${randomRecipe.mood}</p>
              <p><strong>Season:</strong> ${randomRecipe.season}</p>
              <p><strong>Time:</strong> ${randomRecipe.time}</p>
              <p style="margin-top:15px; font-size:14px; color:#888;">Click card to see steps</p>
            </div>
            <div class="card-back">
              <h3>Steps:</h3>
              <ol>${randomRecipe.steps.map(step => `<li>${step}</li>`).join('')}</ol>
              <button onclick="window.close()">Back</button>
            </div>
          </div>
        </div>
        <script>
          const card = document.getElementById('flipCard');
          card.addEventListener('click', () => { card.classList.toggle('flipped'); });
        </script>
      </body>
    </html>
  `);
});