// routes/budgetRoutes.js

const express = require("express");
const router = express.Router();

const {
  setBudget,
  getCurrentBudget,
  getBudgetHistory,
  deleteBudget,
} = require("../controllers/budgetController");

const { protect } = require("../middleware/authMiddleware");

/**
 * BUDGET ROUTES (Protected)
 */

// @route   POST /api/budget
// @desc    Create or update monthly budget
router.post("/", protect, setBudget);

// @route   GET /api/budget/current
// @desc    Get current month budget + spending summary
router.get("/current", protect, getCurrentBudget);

// @route   GET /api/budget/history
// @desc    Get all budget history
router.get("/history", protect, getBudgetHistory);

// @route   DELETE /api/budget/:id
// @desc    Delete budget by ID
router.delete("/:id", protect, deleteBudget);

module.exports = router;