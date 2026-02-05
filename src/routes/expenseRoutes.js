const express = require("express");
const auth = require("../middleware/authMiddleware");
const {
  addExpense,
  getExpenses,
  summary
} = require("../controllers/expenseController");

const router = express.Router();

router.post("/", auth, addExpense);
router.get("/", auth, getExpenses);
router.get("/summary", auth, summary);

module.exports = router;
