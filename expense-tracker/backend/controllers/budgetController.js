// controllers/budgetController.js

const Budget = require("../models/Budget");
const Expense = require("../models/Expense");

/**
 * @desc Create or Set Monthly Budget
 * @route POST /api/budget
 */
const setBudget = async (req, res) => {
  try {
    const userId = req.user.id;
    const { month, year, amount } = req.body;

    if (!month || !year || !amount) {
      return res.status(400).json({
        success: false,
        message: "Month, year and amount are required",
      });
    }

    // Check if budget already exists for this month
    const existingBudget = await Budget.findOne({
      user: userId,
      month,
      year,
    });

    if (existingBudget) {
      // Update existing budget instead of duplicate
      existingBudget.amount = amount;
      await existingBudget.save();

      return res.status(200).json({
        success: true,
        message: "Budget updated successfully",
        budget: existingBudget,
      });
    }

    // Create new budget
    const budget = await Budget.create({
      user: userId,
      month,
      year,
      amount,
    });

    res.status(201).json({
      success: true,
      message: "Budget created successfully",
      budget,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};

/**
 * @desc Get Current Month Budget + Expenses Summary
 * @route GET /api/budget/current
 */
const getCurrentBudget = async (req, res) => {
  try {
    const userId = req.user.id;

    const date = new Date();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();

    const budget = await Budget.findOne({
      user: userId,
      month,
      year,
    });

    const expenses = await Expense.find({
      user: userId,
      month,
      year,
    });

    const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);

    const remaining = budget ? budget.amount - totalSpent : 0;

    res.status(200).json({
      success: true,
      budget: budget ? budget.amount : 0,
      totalSpent,
      remaining,
      expensesCount: expenses.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};

/**
 * @desc Get Budget History
 * @route GET /api/budget/history
 */
const getBudgetHistory = async (req, res) => {
  try {
    const userId = req.user.id;

    const budgets = await Budget.find({ user: userId }).sort({
      year: -1,
      month: -1,
    });

    res.status(200).json({
      success: true,
      count: budgets.length,
      budgets,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};

/**
 * @desc Delete Budget
 * @route DELETE /api/budget/:id
 */
const deleteBudget = async (req, res) => {
  try {
    const budget = await Budget.findById(req.params.id);

    if (!budget) {
      return res.status(404).json({
        success: false,
        message: "Budget not found",
      });
    }

    await budget.deleteOne();

    res.status(200).json({
      success: true,
      message: "Budget deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};

module.exports = {
  setBudget,
  getCurrentBudget,
  getBudgetHistory,
  deleteBudget,
};