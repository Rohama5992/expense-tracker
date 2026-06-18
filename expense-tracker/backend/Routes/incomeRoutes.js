// routes/incomeRoutes.js

const express = require("express");
const router = express.Router();

const {
  createIncome,
  getIncome,
  getIncomeById,
  updateIncome,
  deleteIncome,
  getMonthlyIncomeSummary,
} = require("../controllers/incomeController");

const { protect } = require("../middleware/authMiddleware");

/**
 * INCOME ROUTES (Protected)
 */

// @route   POST /api/income
// @desc    Create new income
router.post("/", protect, createIncome);

// @route   GET /api/income
// @desc    Get all income records (with filters)
router.get("/", protect, getIncome);

// @route   GET /api/income/summary/monthly
// @desc    Get monthly income summary (for charts/dashboard)
router.get("/summary/monthly", protect, getMonthlyIncomeSummary);

// @route   GET /api/income/:id
// @desc    Get single income record
router.get("/:id", protect, getIncomeById);

// @route   PUT /api/income/:id
// @desc    Update income record
router.put("/:id", protect, updateIncome);

// @route   DELETE /api/income/:id
// @desc    Delete income record
router.delete("/:id", protect, deleteIncome);

module.exports = router;