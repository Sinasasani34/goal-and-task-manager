const taskService = require("./task.service");

const create = async (req, res) => {
  try {
    const task = await taskService.createTask(req.body, req.user.id);
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getByGoal = async (req, res) => {
  try {
    const tasks = await taskService.getGoalTasks(
      req.params.goalId,
      req.user.id,
    );
    res.json(tasks);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const toggle = async (req, res) => {
  try {
    const task = await taskService.toggleTask(req.params.id, req.user.id);
    res.json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    await taskService.deleteTask(req.params.id, req.user.id);
    res.json({ message: "Task deleted" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = { create, getByGoal, toggle, remove };
