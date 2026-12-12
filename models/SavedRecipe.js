const mongoose = require("mongoose");

const savedRecipeSchema = new mongoose.Schema({
   mealId: String,
   name: String,
   notes: String
});

const SavedRecipe = mongoose.model("SavedRecipe", savedRecipeSchema);
module.exports = SavedRecipe;
