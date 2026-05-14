const express = require("express");
const axios = require("axios");

const router = express.Router();

router.post("/nearby", async (req, res) => {

  const { lat, lng } = req.body;

  try {

    const response = await axios.get(
      "https://www.refugerestrooms.org/api/v1/restrooms/by_location",
      {
        params: {
          lat,
          lng,
          per_page: 10,
          ada: true,
          unisex: true
        }
      }
    );

    res.render("results", {
      restrooms: response.data
    });

  } catch (err) {

    console.log(err);

    res.send("API Error");
  }
});

module.exports = router;