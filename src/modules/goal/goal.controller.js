const goalService = require("./goal.service");

const create = async (req, res) => {
  try {
    const goal = await goalService.createGoal(req.body, req.user.id);
    res.status(201).json(goal);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getAll = async (req, res) => {
  try {
    const goals = await goalService.getUserGoals(req.user.id);
    res.json(goals);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getOne = async (req, res) => {
  try {
    const goal = await goalService.getGoalById(req.params.id, req.user.id);
    res.json(goal);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const goal = await goalService.updateGoal(
      req.params.id,
      req.body,
      req.user.id,
    );
    res.json(goal);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    await goalService.deleteGoal(req.params.id, req.user.id);
    res.json({ message: "Goal deleted successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = { create, getAll, getOne, update, remove };
