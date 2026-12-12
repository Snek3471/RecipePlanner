const express = require("express");
const router = express.Router();
const SavedRecipe = require("../models/SavedRecipe.js");

// http://localhost:3000/saved
router.get("/", async (request, response) => {
   const recipes = await SavedRecipe.find({});

   let table = "<table border='1'><tr><th>Recipe</th><th>Notes</th><th>Remove</th></tr>";
   recipes.forEach(recipe => {
      table += `<tr><td><a href="/recipes/${recipe.mealId}">${recipe.name}</a></td>`;
      table += `<td>${recipe.notes}</td>`;
      table += `<td><form action="/saved/delete/${recipe.mealId}" method="post">`;
      table += `<input type="submit" value="Remove"></form></td></tr>`;
   });
   table += "</table>";

   response.render("saved", { table: table });
});

router.post("/delete/:id", async (request, response) => {
   await SavedRecipe.deleteOne({ mealId: request.params.id });
   response.redirect("/saved");
});

/* getting the name of the recipe from the api using the id */
router.post("/:id", async (request, response) => {
   const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${request.params.id}`);
   const json = await res.json();
   const meal = json.meals[0];

   await SavedRecipe.create({ mealId: meal.idMeal, name: meal.strMeal, notes: request.body.notes });
   response.redirect("/saved");
});

module.exports = router;
