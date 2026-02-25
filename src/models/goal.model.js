const { DataTypes, UUIDV4, Model } = require("sequelize");
const { sequelize } = require("../config/db");

const Goal = sequelize.define("goal", {
  id: {
    type: DataTypes.UUID,
    defaultValue: UUIDV4,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  description: {
    type: DataTypes.TEXT,
  },
  deadline: {
    type: DataTypes.DATE,
  },
  progress: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
});

module.exports = {
  Goal,
};
