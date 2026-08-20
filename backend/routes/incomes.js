const express = require('express');
const Income = require('../models/Income');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all incomes for a user
router.get('/', auth, async (req, res) => {
  try {
    const incomes = await Income.find({ user: req.user.id }).sort({ date: -1 });
    res.json(incomes);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// Add an income
router.post('/', auth, async (req, res) => {
  const { source, amount, date } = req.body;

  try {
    const newIncome = new Income({
      source,
      amount,
      date,
      user: req.user.id
    });

    const income = await newIncome.save();
    res.json(income);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// Delete an income
router.delete('/:id', auth, async (req, res) => {
  try {
    const income = await Income.findById(req.params.id);

    if (!income) return res.status(404).json({ message: 'Income not found' });

    if (income.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await income.deleteOne();

    res.json({ message: 'Income removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
