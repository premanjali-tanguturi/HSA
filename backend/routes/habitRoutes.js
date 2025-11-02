const express = require('express');
const router = express.Router();
const Habit = require('../models/Habit');

// Get all habits
router.get('/', async (req, res) => {
  const habits = await Habit.find().sort({ createdAt: -1 });
  res.json(habits);
});

// Add a new habit
router.post('/', async (req, res) => {
  try {
    const habit = new Habit(req.body);
    const saved = await habit.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Mark habit as completed (update streak)
router.post('/:id/complete', async (req, res) => {
  try {
    const habit = await Habit.findById(req.params.id);
    if (!habit) return res.status(404).json({ error: 'Habit not found' });

    const today = new Date();
    const normalize = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const last = habit.lastCompleted ? normalize(new Date(habit.lastCompleted)) : null;
    const yesterday = normalize(new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1));

    if (last && last.getTime() === yesterday.getTime()) {
      habit.streak += 1;
    } else if (!last || last.getTime() !== normalize(today).getTime()) {
      habit.streak = 1;
    }

    habit.lastCompleted = today;
    await habit.save();
    res.json(habit);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete habit
router.delete('/:id', async (req, res) => {
  await Habit.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;
