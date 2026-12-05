import { createRoot } from "react-dom/client";
import { useState, useEffect } from "react";
import logo from "../images/judgy_logo.png";
import closeupFridge from "../images/closeup_fridge.png";
import insideFridge from "../images/inside_fridge.png";
import kitchen from "../images/fridge_layout.jpg";
import board from "../images/board.png";
import hamPotato from "../images/ham_potato.jpg";
import mushroomPH from "../images/mushroom_potato_ham.jpg";
import tomatoES from "../images/tomato_egg_scallion.jpg";
import tomatoShrimp from "../images/tomato_shrimp.jpg";
// let loadingImages = [logo, closeupFridge, insideFridge];

let root = createRoot(document.getElementById("diary"));

import eggURL from "../public/brownegg.glb?url";
import onionURL from "../public/greenonion.glb?url";
import tomatoURL from "../public/tomato.glb?url";
import tofuURL from "../public/tofu.glb?url";
import potatoURL from "../public/potato.glb?url";
import hamURL from "../public/ham.glb?url";
import shrimpURL from "../public/shrimp.glb?url";
import mushroomURL from "../public/mushroom.glb?url";

root.render(<Diary />);
//add more groceries with name and src
let groceries = [
  {
    name: "egg",
    src: eggURL,
  },
  {
    name: "greenonion",
    src: onionURL,
  },
  { name: "tomato", src: tomatoURL },
  { name: "tofu", src: tofuURL },
  { name: "potato", src: potatoURL },
  { name: "ham", src: hamURL },
  { name: "shrimp", src: shrimpURL },
  { name: "mushroom", src: mushroomURL },
];

const recipe = [
  {
    name: "Tomato Egg Stirfry",
    image: tomatoES,
    ingredients: ["tomato", "egg", "greenonion"],
    instructions:
      "Prepare 3 eggs and 1 tomato, and 1 green onion. Beat the three eggs in one bowl and heat up the pan, add in oil. Pour the egg mixture into the pan, and as it solidifies chop the 1 tomato into wedges and the 1 green onion finely horizontally. Once the egg is half done transfer back into initial mixture bowl, and add in the scallions and tomatoes. Keep lid covered on medium heat until the tomatoes soften, and add a teaspoon of sugar. Next add in the half cook eggs and continue to stir with spoon. Add in splash of soy sauce and a teaspoon of black vinegar. Once the flavors are absorbed add in a squeeze of ketchup. Disclaimer: this is my own recipe.",
    },
  
  {
    name: "Tomato and Shrimp",
    image: tomatoShrimp,
    ingredients: ["tomato", "shrimp"],
    instructions:
      "Cut tomatoes into wedges, and remove shrimp lines. use ginger mince and garlic, and stiryfry in oil on medium heat. Pour shrimp into pot and quick stiryfry until color changes to red, then pour in cut tomatoes and other veggies to continue stir. Add a teaspoon of salt and half teaspoon of sugar, two teaspoons of soy sauce and half a teaspoon of vinegar, stir evenly and add in some water, add in a splash of ketchup at the end to enhance flavor.",

    link:
        "https://www.chinarecipes.com/tomato-shrimp-stir-fry-recipe-52701/"
    
  },
  {
    name: "Ham and Potato",
    image: hamPotato,
    ingredients: ["ham", "potato"],
    instructions:
      "Preheat oven to 190 degrees celcius and lightly greese baking dish with butter. Layer thin slices of potatoes, diced ham, and chopped onion in, alternating layers. Melt butter until bubbly in saucepan, and whisk in flour, salt, black peppers, garli powder, cooking for 1 minute. Gradually pour in cold milk whilst whisking constantly until mixture thickens about 5 minutes. remove saucepan from heat and stir in cheddar cheese until melted, pour cheese sauce evenly over layered ham and potatoes in the baking tray. Cover dish in alumnimum foil and bake for 45 minutes, let casserole stand for 5 minutes before serving.",
    link:"https://simplyfamilyrecipes.com/ham-and-potato-recipes/#google_vignette"
  },
  {
    name: "Mushroom, Potato and Ham",
    image: mushroomPH,
    ingredients: ["mushroom", "potato", "ham"],
    instructions:
      "Melt butter in large pot over medium heat until bubbles, and add finely chopped onion and saute for 3 minute. Stiryfry flour and whisk in whole milk and chicken broth, and add in diced potatoes and ham. Season with black pepper and salt, and simmer uncovered for 20 minutes. Serve with crusty bread for dipping.",
    link :"https://www.10000recipe.com/en/6934420/Simple_stir-fried_mushroom_potato_ham_with_mushroom"
  },
];

function Diary() {
  let [scene, setScene] = useState(0);
  let [ingredients, setIngredients] = useState([]);
  let [hovered, setHovered] = useState(null);
  let [selectedRecipe, setSelectedRecipe] = useState(null);
  //screen timer
  useEffect(() => {
    setTimeout(() => setScene(1), 2000);
    setTimeout(() => setScene(2), 4000);
    setTimeout(() => setScene(3), 6000);
    setTimeout(() => setScene(4), 8000);
  }, []);
  //logo
  if (scene == 0) {
    return (
      <img className="loading" src={logo} alt="Judgy apple looking at you" />
    );
  }
  //kitchen
  if (scene == 1) {
    return <img className="loading" src={kitchen} alt="layout of kitchen" />;
  }
  //closeup fridge pic
  if (scene == 2) {
    return (
      <img
        className="insideFridge"
        src={closeupFridge}
        alt="closeup of orange fridge"
      />
    );
  }
  //inside fridge
  if (scene == 3) {
    return (
      <img
        className="insideFridge"
        src={insideFridge}
        alt="inside the fridge layout drawing"
      />
    );
  }
  //referencing drag drop API
  function dragIngredient(event, grocery) {
    event.dataTransfer.setData("text/plain", grocery.name);
    setHovered(null);
  }
  //getting drop api
  function dropIngredient(event) {
    event.preventDefault();
    let name = event.dataTransfer.getData("text/plain");
//dupes 
    if (
      groceries.some((grocery) => grocery.name === name) &&
      !ingredients.includes(name)
    ) {
      setIngredients([...ingredients, name]);
    }
  }

  let avaliableRecipes = recipe.filter((dish) =>
    dish.ingredients.every((item) => ingredients.includes(item)),
  );

  return (
    <>
      <div className="recipeMenu">
        <h1 onClick={() => setSelectedRecipe(null)}>Menu</h1>
        {selectedRecipe == null ? (
          recipe.map((dish) => (
            <div
              className="recipeCard"
              key={dish.name}
              style={{ opacity: avaliableRecipes.includes(dish) ? 1 : 0.3 }}
            >
              <img
                src={dish.image}
                alt={dish.name}
                onClick={() => {
                  if (avaliableRecipes.includes(dish)) {
                    setSelectedRecipe(dish);
                  }
                }}
              />
              <div className="recipeText">
                <h3>{dish.name}</h3>
              </div>
            </div>
          ))
        ) : (
          <div className="recipeDetail">
            <img src={selectedRecipe.image} alt={selectedRecipe.name} />
            <h2>{selectedRecipe.name}</h2>
            <h3> Instructions</h3>
            <p>{selectedRecipe.instructions}</p>
            <p>{selectedRecipe.link}</p>
          </div>
        )}
      </div>
      <div className="groceries">
        <div className="groceries-grid">
          {groceries.map((grocery) => (
            <div
              className={grocery.name}
              key={grocery.name}
              //referencing drag drop API freeCodeCamp
              draggable={!ingredients.includes(grocery.name)}
              onDragStart={(event) => dragIngredient(event, grocery)}
              onMouseEnter={() => setHovered(grocery.name)}
              onMouseLeave={() => setHovered(null)}
            >
              {!ingredients.includes(grocery.name) && (
                <model-viewer
                  src={grocery.src}
                  auto-rotate={hovered === grocery.name}
                  auto-rotate-delay="0"
                  rotation-per-second="45deg"
                ></model-viewer>
              )}
            </div>
          ))}
        </div>
      </div>

      <div
           //referencing drag drop API freeCodeCamp
        className="cutting-board"
        onDragOver={(event) => event.preventDefault()}
        onDrop={dropIngredient}
      >
        <div className="board-grid">
          {groceries
            .filter((grocery) => ingredients.includes(grocery.name))
            .map((grocery) => (
              <div
                className="board-ingredient"
                key={grocery.name}
                onMouseEnter={() => setHovered(grocery.name)}
                onMouseLeave={() => setHovered(null)}
              >
                <model-viewer
                  src={grocery.src}
                  auto-rotate={hovered === grocery.name ? true : undefined}
                  auto-rotate-delay="0"
                  rotation-per-second="45deg"
                ></model-viewer>
              </div>
            ))}
        </div>
      </div>
    </>
  );
}
