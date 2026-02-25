const { Goal } = require("../../models");

const createGoal = async (data, userId) => {
  return await Goal.create({
    ...data,
    userId,
  });
};

const getUserGoals = async (userId) => {
  return await Goal.findAll({
    where: { userId },
    order: [["createdAt", "DESC"]],
  });
};

const getGoalById = async (id, userId) => {
  const goal = await Goal.findOne({
    where: { id, userId },
  });
  if (!goal) {
    throw new Error("همچین هدفی وجود نداره🫡");
  }

  return goal;
};

const updateGoal = async (id, data, userId) => {
  const goal = await getGoalById(id, userId);
  return await goal.update(data);
};

const deleteGoal = async (id, userId) => {
  const goal = await getGoalById(id, userId);
  await goal.destroy();
  return true;
};

module.exports = {
  createGoal,
  getUserGoals,
  getGoalById,
  updateGoal,
  deleteGoal,
};
