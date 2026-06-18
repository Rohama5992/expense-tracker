// controllers/expenseController.js

const Expense = require("../models/Expense");

/**
 * @desc Create new expense
 * @route POST /api/expenses
 */
const createExpense = async (req, res) => {
  try {
    const userId = req.user.id;
    const { title, amount, category, date } = req.body;

    if (!title || !amount) {
      return res.status(400).json({
        success: false,
        message: "Title and amount are required",
      });
    }

    const expenseDate = date ? new Date(date) : new Date();

    const expense = await Expense.create({
      user: userId,
      title,
      amount,
      category: category || "General",
      date: expenseDate,
      month: expenseDate.getMonth() + 1,
      year: expenseDate.getFullYear(),
    });

    res.status(201).json({
      success: true,
      message: "Expense created successfully",
      expense,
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
 * @desc Get all expenses (with filters)
 * @route GET /api/expenses
 * Query: ?month=&year=&category=
 */
const getExpenses = async (req, res) => {
  try {
    const userId = req.user.id;
    const { month, year, category } = req.query;

    let filter = { user: userId };

    if (month) filter.month = Number(month);
    if (year) filter.year = Number(year);
    if (category) filter.category = category;

    const expenses = await Expense.find(filter).sort({ date: -1 });

    const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);

    res.status(200).json({
      success: true,
      count: expenses.length,
      totalSpent: total,
      expenses,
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
 * @desc Get single expense
 * @route GET /api/expenses/:id
 */
const getExpenseById = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }

    res.status(200).json({
      success: true,
      expense,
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
 * @desc Update expense
 * @route PUT /api/expenses/:id
 */
const updateExpense = async (req, res) => {
  try {
    const { title, amount, category, date } = req.body;

    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }

    const updatedDate = date ? new Date(date) : expense.date;

    expense.title = title || expense.title;
    expense.amount = amount || expense.amount;
    expense.category = category || expense.category;
    expense.date = updatedDate;
    expense.month = updatedDate.getMonth() + 1;
    expense.year = updatedDate.getFullYear();

    await expense.save();

    res.status(200).json({
      success: true,
      message: "Expense updated successfully",
      expense,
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
 * @desc Delete expense
 * @route DELETE /api/expenses/:id
 */
const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }

    await expense.deleteOne();

    res.status(200).json({
      success: true,
      message: "Expense deleted successfully",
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
 * @desc Get monthly expense summary (for charts/dashboard)
 * @route GET /api/expenses/summary/monthly
 */
const getMonthlySummary = async (req, res) => {
  try {
    const userId = req.user.id;
    const { year } = req.query;

    const matchYear = year ? Number(year) : new Date().getFullYear();

    const summary = await Expense.aggregate([
      {
        $match: {
          user: userId,
          year: matchYear,
        },
      },
      {
        $group: {
          _id: "$month",
          totalSpent: { $sum: "$amount" },
          count: { $sum: 1 },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);

    res.status(200).json({
      success: true,
      year: matchYear,
      summary,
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
  createExpense,
  getExpenses,
  getExpenseById,
  updateExpense,
  deleteExpense,
  getMonthlySummary,
};