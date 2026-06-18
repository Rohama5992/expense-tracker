// models/Income.js

const mongoose = require("mongoose");

const incomeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    source: {
      type: String,
      default: "General",
      trim: true,
      index: true,
    },

    paymentMethod: {
      type: String,
      enum: ["Cash", "Bank", "Card", "E-Wallet"],
      default: "Bank",
    },

    date: {
      type: Date,
      default: Date.now,
      index: true,
    },

    month: {
      type: Number,
      min: 1,
      max: 12,
      index: true,
    },

    year: {
      type: Number,
      index: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },
  },
  { timestamps: true }
);

/**
 * Auto-set month and year before saving
 */
incomeSchema.pre("save", function (next) {
  if (this.date) {
    const d = new Date(this.date);
    this.month = d.getMonth() + 1;
    this.year = d.getFullYear();
  }
  next();
});

module.exports = mongoose.model("Income", incomeSchema);