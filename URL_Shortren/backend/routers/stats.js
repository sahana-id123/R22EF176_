const express = require("express");
const router = express.Router();
const Url = require("../models/urlModel");

// Fetch stats
router.get("/stats/:code", async (req, res) => {
  try {
    const url = await Url.findOne({ shortCode: req.params.code });
    if (!url) return res.status(404).json({ error: "Not found" });
    res.json(url);
  } catch (err) {
    res.status(500).send("Server Error");
  }
});

module.exports = router;
