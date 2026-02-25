const { Goal, Task } = require("../../models");

const calculateProgress = async (goalId) => {
  const tasks = await Task.findAll({ where: { goalId } });

  const total = tasks.length;
  const completed = tasks.filter((t) => t.isCompleted).length;

  const progress = total === 0 ? 0 : (completed / total) * 100;

  await Goal.update(
    { progress: progress.toFixed(2) },
    {
      where: {
        id: goalId,
      },
    },
  );
};

const createTask = async (data, userId) => {
  const goal = await Goal.findOne({
    where: {
      id: data.goalId,
      userId,
    },
  });

  if (!goal) {
    throw new Error("هدفی پیدا نشد 🫠");
  }

  const task = await Task.create(data);
  await calculateProgress(data.goalId);

  return task;
};

const getGoalTasks = async (goalId, userId) => {
  const goal = await Goal.findOne({
    where: {
      id: goalId,
      userId,
    },
  });
  if (!goal) {
    throw new Error("هدفی یافته نشد");
  }

  return await Task.findAll({ where: { goalId } });
};

const toggleTask = async (taskId, userId) => {
  const task = await Task.findOne({ where: { id: taskId } });
  if (!task) throw new Error("تسکی یافته نشد");

  const goal = await Goal.findOne({
    where: { id: task.goalId, userId },
  });

  if (!goal) throw new Error("هدفی یافته نشد");

  task.isCompleted = !task.isCompleted;
  await task.save();

  await calculateProgress(task.goalId);

  return task;
};

const deleteTask = async (taskId, userId) => {
  const task = await Task.findOne({
    where: {
      id: taskId,
    },
  });
  if (!task) throw new Error("تسکی یافته نشد");

  const goal = await Goal.findOne({
    where: {
      id: task.goalId,
      userId,
    },
  });

  if (!goal) throw new Error("هدفی یافته نشد");

  await task.destroy();
  await calculateProgress(task.goalId);

  return true;
};

module.exports = {
  createTask,
  getGoalTasks,
  toggleTask,
  deleteTask,
};
