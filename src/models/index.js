const { User } = require("./user.model");
const { Goal } = require("./goal.model");
const { Task } = require("./task.model");

User.hasMany(Goal, { foreignKey: "userId", onDelete: "CASCADE" });
Goal.belongsTo(User, { foreignKey: "userId" });

Goal.hasMany(Task, { foreignKey: "goalId", onDelete: "CASCADE" });
Task.belongsTo(Goal, { foreignKey: "goalId" });

module.exports = {
  User,
  Goal,
  Task,
};
