const express = require("express");
const router = express.Router();
const Url = require("../models/urlModel");
const shortid = require("shortid");

// Create Short URL
router.post("/shorten", async (req, res) => {
  const { longUrl, validity, shortcode } = req.body;

  let code = shortcode ? shortcode : shortid.generate();
  let expiry = validity ? new Date(Date.now() + validity * 60000) : new Date(Date.now() + 30 * 60000);

  try {
    let url = new Url({ longUrl, shortCode: code, expiresAt: expiry });
    await url.save();
    res.json({ shortUrl: `http://localhost:3000/${code}`, expiresAt: expiry });
  } catch (err) {
    res.status(400).json({ error: "Shortcode already exists or invalid input." });
  }
});

// Redirect
router.get("/:code", async (req, res) => {
  try {
    const url = await Url.findOne({ shortCode: req.params.code });
    if (!url) return res.status(404).send("Not found or expired");

    // Track click
    url.clicks.push({
      timestamp: new Date(),
      source: req.headers["user-agent"],
      location: "Unknown",
    });
    await url.save();

    res.redirect(url.longUrl);
  } catch (err) {
    res.status(500).send("Server Error");
  }
});

module.exports = router;
