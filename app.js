"use strict";

const path = require("path");
require("dotenv").config({
   path: path.resolve(__dirname, "credentialsDontPost/.env"),
});
const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const portNumber = process.env.PORT || 3000;

const recipes = require("./routes/recipes");
const saved = require("./routes/saved");

app.set("view engine", "ejs");
app.set("views", path.resolve(__dirname, "templates"));

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.resolve(__dirname, "public")));

app.get("/", (request, response) => {
   response.render("index");
});

app.use("/recipes", recipes);
app.use("/saved", saved);

(async () => {
   try {
      await mongoose.connect(process.env.MONGO_CONNECTION_STRING);
      app.listen(portNumber);
      console.log(`Server started on port ${portNumber}`);
   } catch (err) {
      console.error(err);
   }
})();
