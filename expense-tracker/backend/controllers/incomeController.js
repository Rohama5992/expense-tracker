// controllers/incomeController.js

const Income = require("../models/Income");

/**
 * @desc Create new income entry
 * @route POST /api/income
 */
const createIncome = async (req, res) => {
  try {
    const userId = req.user.id;
    const { title, amount, source, date } = req.body;

    if (!title || !amount) {
      return res.status(400).json({
        success: false,
        message: "Title and amount are required",
      });
    }

    const incomeDate = date ? new Date(date) : new Date();

    const income = await Income.create({
      user: userId,
      title,
      amount,
      source: source || "General",
      date: incomeDate,
      month: incomeDate.getMonth() + 1,
      year: incomeDate.getFullYear(),
    });

    res.status(201).json({
      success: true,
      message: "Income added successfully",
      income,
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
 * @desc Get all income records (with filters)
 * @route GET /api/income
 * Query: ?month=&year=&source=
 */
const getIncome = async (req, res) => {
  try {
    const userId = req.user.id;
    const { month, year, source } = req.query;

    let filter = { user: userId };

    if (month) filter.month = Number(month);
    if (year) filter.year = Number(year);
    if (source) filter.source = source;

    const incomes = await Income.find(filter).sort({ date: -1 });

    const totalIncome = incomes.reduce((sum, inc) => sum + inc.amount, 0);

    res.status(200).json({
      success: true,
      count: incomes.length,
      totalIncome,
      incomes,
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
 * @desc Get single income record
 * @route GET /api/income/:id
 */
const getIncomeById = async (req, res) => {
  try {
    const income = await Income.findById(req.params.id);

    if (!income) {
      return res.status(404).json({
        success: false,
        message: "Income not found",
      });
    }

    res.status(200).json({
      success: true,
      income,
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
 * @desc Update income record
 * @route PUT /api/income/:id
 */
const updateIncome = async (req, res) => {
  try {
    const { title, amount, source, date } = req.body;

    const income = await Income.findById(req.params.id);

    if (!income) {
      return res.status(404).json({
        success: false,
        message: "Income not found",
      });
    }

    const updatedDate = date ? new Date(date) : income.date;

    income.title = title || income.title;
    income.amount = amount || income.amount;
    income.source = source || income.source;
    income.date = updatedDate;
    income.month = updatedDate.getMonth() + 1;
    income.year = updatedDate.getFullYear();

    await income.save();

    res.status(200).json({
      success: true,
      message: "Income updated successfully",
      income,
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
 * @desc Delete income record
 * @route DELETE /api/income/:id
 */
const deleteIncome = async (req, res) => {
  try {
    const income = await Income.findById(req.params.id);

    if (!income) {
      return res.status(404).json({
        success: false,
        message: "Income not found",
      });
    }

    await income.deleteOne();

    res.status(200).json({
      success: true,
      message: "Income deleted successfully",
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
 * @desc Monthly income summary (for dashboard charts)
 * @route GET /api/income/summary/monthly
 */
const getMonthlyIncomeSummary = async (req, res) => {
  try {
    const userId = req.user.id;
    const { year } = req.query;

    const matchYear = year ? Number(year) : new Date().getFullYear();

    const summary = await Income.aggregate([
      {
        $match: {
          user: userId,
          year: matchYear,
        },
      },
      {
        $group: {
          _id: "$month",
          totalIncome: { $sum: "$amount" },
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
  createIncome,
  getIncome,
  getIncomeById,
  updateIncome,
  deleteIncome,
  getMonthlyIncomeSummary,
};