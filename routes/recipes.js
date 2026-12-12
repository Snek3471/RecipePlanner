const express = require("express");
const router = express.Router();

/* API from https://www.themealdb.com/api.php */
const apiURL = "https://www.themealdb.com/api/json/v1/1";

// http://localhost:3000/recipes/search?name=chicken
router.get("/search", async (request, response) => {
   let results = "";
   try {
      const res = await fetch(`${apiURL}/search.php?s=${request.query.name}`);
      const json = await res.json();

      if (json.meals == null) {
         results = "No recipes found";
      } else {
         json.meals.forEach(meal => {
            results += `<li><a href="/recipes/${meal.idMeal}">${meal.strMeal}</a></li>`;
         });
      }
   } catch (error) {
      console.log(`Reporting error: ${error}`);
      results = "Error getting recipes";
   }
   response.render("results", { name: request.query.name, results: results });
});

// http://localhost:3000/recipes/52772
router.get("/:id", async (request, response) => {
   try {
      const res = await fetch(`${apiURL}/lookup.php?i=${request.params.id}`);
      const json = await res.json();
      const meal = json.meals[0];

      /* ingredients are in strIngredient1 to strIngredient20 */
      let ingredients = "";
      for (let i = 1; i <= 20; i++) {
         if (meal["strIngredient" + i]) {
            ingredients += `<li>${meal["strMeasure" + i]} ${meal["strIngredient" + i]}</li>`;
         }
      }

      const variables = {
         id: meal.idMeal,
         name: meal.strMeal,
         image: meal.strMealThumb,
         ingredients: ingredients,
         instructions: meal.strInstructions
      };
      response.render("recipe", variables);
   } catch (error) {
      console.log(`Reporting error: ${error}`);
      response.send("Recipe not found");
   }
});

module.exports = router;
