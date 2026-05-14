const express = require("express");

const router = express.Router();

const Favorite = require("../models/Favorite");

router.post("/add", async (req, res) => {

  try {

    await Favorite.create({
      name: req.body.name,
      street: req.body.street,
      city: req.body.city,
      state: req.body.state
    });

    res.redirect("/favorites");

  } catch (err) {
    console.log(err);
  }
});

router.get("/", async (req, res) => {

  const favorites = await Favorite.find();

  res.render("favorites", {
    favorites
  });
});

module.exports = router;