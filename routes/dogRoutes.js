const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

// CREATE DOG (PROTECTED)
router.post("/add", protect, async (req, res) => {
  res.json({ message: "Dog created successfully" });
});

// GET ALL DOGS (PROTECTED)
router.get("/", protect, async (req, res) => {
  res.json({ message: "Dog list fetched successfully" });
});

// UPDATE DOG (PROTECTED)
router.put("/:id", protect, async (req, res) => {
  res.json({ message: "Dog updated successfully" });
});

// DELETE DOG (PROTECTED)
router.delete("/:id", protect, async (req, res) => {
  res.json({ message: "Dog deleted successfully" });
});

module.exports = router;