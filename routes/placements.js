const express = require("express");
const fs = require("fs");
const csv = require("csv-parser");
const path = require("path");

const router = express.Router();

const CSV_PATH = path.join(__dirname, "../data/placements_with_cpi.csv");

// ---------- GET PLACEMENTS AS JSON ----------
router.get("/", (req, res) => {
  const results = [];

  fs.createReadStream(CSV_PATH)
    .pipe(csv())
    .on("data", (data) => {
      results.push(data);
    })
    .on("end", () => {
      res.status(200).json({
        status: "success",
        count: results.length,
        data: results
      });
    })
    .on("error", (err) => {
      res.status(500).json({
        status: "error",
        message: "Failed to read placement data",
        error: err.message
      });
    });
});

// ---------- DOWNLOAD CSV ----------
router.get("/download", (req, res) => {
  res.download(CSV_PATH, "placements_with_cpi.csv");
});

module.exports = router;
