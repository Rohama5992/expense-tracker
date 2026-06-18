// routes/expenseRoutes.js

const express = require("express");
const router = express.Router();

const {
  createExpense,
  getExpenses,
  getExpenseById,
  updateExpense,
  deleteExpense,
  getMonthlySummary,
} = require("../controllers/expenseController");

const { protect } = require("../middleware/authMiddleware");

/**
 * EXPENSE ROUTES (Protected)
 */

// @route   POST /api/expenses
// @desc    Create new expense
router.post("/", protect, createExpense);

// @route   GET /api/expenses
// @desc    Get all expenses (with filters)
router.get("/", protect, getExpenses);

// @route   GET /api/expenses/summary/monthly
// @desc    Get monthly expense summary (for charts/dashboard)
router.get("/summary/monthly", protect, getMonthlySummary);

// @route   GET /api/expenses/:id
// @desc    Get single expense by ID
router.get("/:id", protect, getExpenseById);

// @route   PUT /api/expenses/:id
// @desc    Update expense
router.put("/:id", protect, updateExpense);

// @route   DELETE /api/expenses/:id
// @desc    Delete expense
router.delete("/:id", protect, deleteExpense);

module.exports = router;