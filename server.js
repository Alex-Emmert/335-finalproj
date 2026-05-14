require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const restroomRoutes = require("./routes/restroomRoutes");
const favoriteRoutes = require("./routes/favoriteRoutes");

const app = express();

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

app.use("/restrooms", restroomRoutes);
app.use("/favorites", favoriteRoutes);

app.get("/", (req, res) => {
  res.render("index");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Running on port ${PORT}`);
});