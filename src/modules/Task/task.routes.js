const express = require("express");
const router = express.Router();
const authMiddleware = require("../../middlewares/auth.middleware");
const taskController = require("./task.controller");

router.use(authMiddleware);

router.post("/", taskController.create);
router.get("/:goalId", taskController.getByGoal);
router.patch("/toggle/:id", taskController.toggle);
router.delete("/:id", taskController.remove);

module.exports = router;
