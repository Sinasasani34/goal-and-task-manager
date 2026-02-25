const { DataTypes, UUIDV4 } = require("sequelize");
const { sequelize } = require("../config/db");

const Task = sequelize.define("task", {
  id: {
    type: DataTypes.UUID,
    defaultValue: UUIDV4,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  isCompleted: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
});

module.exports = {
    Task
}