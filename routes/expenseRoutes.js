const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense");

// ✅ TEST ROUTE
router.get("/test", (req, res) => {
  res.send("Expense route working 💸");
});

// ➕ POST Add Expense
router.post("/", async (req, res) => {
  try {
    const { title, amount, category, date } = req.body;
    if (!title || !amount || !category) {
      return res.status(400).json({ message: "Please fill all required fields" });
    }
    const expense = new Expense({ title, amount, category, date });
    const savedExpense = await expense.save();
    res.status(201).json(savedExpense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 📄 GET all expenses
router.get("/", async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 }); // latest first
    res.status(200).json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

// GET total amount of all expenses
router.get("/total", async (req, res) => {
  try {
    const result = await Expense.aggregate([
      {
        $group: {
          _id: null,
          totalAmount: { $sum: "$amount" }
        }
      }
    ]);

    const totalAmount = result[0] ? result[0].totalAmount : 0;
    res.status(200).json({ totalAmount });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// GET total per category
router.get("/category-totals", async (req, res) => {
  try {
    const result = await Expense.aggregate([
      {
        $group: {
          _id: "$category",
          totalAmount: { $sum: "$amount" }
        }
      }
    ]);

    res.status(200).json(result); 
    // Example: [{ "_id": "Food", "totalAmount": 250 }, { "_id": "Travel", "totalAmount": 100 }]
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// GET total per month
router.get("/monthly-totals", async (req, res) => {
  try {
    const result = await Expense.aggregate([
      {
        $group: {
          _id: { $month: "$date" },
          totalAmount: { $sum: "$amount" }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    res.status(200).json(result); 
    // Example: [{ "_id": 1, "totalAmount": 500 }, { "_id": 2, "totalAmount": 300 }]
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// UPDATE expense by ID
router.put("/:id", async (req, res) => {
  try {
    const { title, amount, category, date } = req.body;

    // Find the expense
    const expense = await Expense.findById(req.params.id);
    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    // Update fields if provided
    if (title) expense.title = title;
    if (amount) expense.amount = amount;
    if (category) expense.category = category;
    if (date) expense.date = date;

    const updatedExpense = await expense.save();
    res.status(200).json(updatedExpense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// DELETE expense by ID
router.delete("/:id", async (req, res) => {
  try {
    const deletedExpense = await Expense.findByIdAndDelete(req.params.id);
    if (!deletedExpense) {
      return res.status(404).json({ message: "Expense not found" });
    }
    res.status(200).json({ message: "Expense deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

