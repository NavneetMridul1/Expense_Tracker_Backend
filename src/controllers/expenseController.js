const Expense = require("../models/Expense");
const mongoose = require("mongoose");

exports.addExpense = async (req, res) => {
  const { amount, category, description, date } = req.body;

  const expense = await Expense.create({
    userId: req.user.userId,
    amount,
    category,
    description,
    date
  });

  res.status(201).json(expense);
};

exports.getExpenses = async (req, res) => {
  const { month, year } = req.query;

  const start = new Date(year, month - 1, 1);
  const end = new Date(year, month, 1);

  const expenses = await Expense.find({
    userId: req.user.userId,
    date: { $gte: start, $lt: end }
  }).sort({ date: -1 });

  res.json(expenses);
};

exports.summary = async (req, res) => {
  const userObjectId = new mongoose.Types.ObjectId(req.user.userId);

  const summary = await Expense.aggregate([
    { $match: { userId: userObjectId } },
    {
      $group: {
        _id: "$category",
        total: { $sum: "$amount" }
      }
    }
  ]);

  const totalExpense = summary.reduce((sum, s) => sum + s.total, 0);

  res.json({ totalExpense, breakdown: summary });
};
