const mongoose = require("mongoose");

const favoriteSchema = new mongoose.Schema({
  name: String,
  street: String,
  city: String,
  state: String
});

module.exports = mongoose.model("Favorite", favoriteSchema);