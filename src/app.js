const express = require("express");
const cors = require("cors");
const path = require("path");
const { connectDB, sequelize } = require("./config/db");
const authRouter = require("./modules/auth/auth.routes");
const goalRoutes = require("./modules/goal/goal.routes");
const taskRoutes = require("./modules/Task/task.routes");
const userRoutes = require("./modules/user/user.routes")

require("./models");
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "../public")));
// Data base connection
connectDB();

sequelize.sync({ alter: true });

// routes
app.use("/api/auth", authRouter);
app.use("/api/goals", goalRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("Goal tracker api is running...");
});

module.exports = app;
