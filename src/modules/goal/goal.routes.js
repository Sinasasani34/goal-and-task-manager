const express = require("express");
const router = express.Router();
const authMiddleware = require("../../middlewares/auth.middleware");
const goalController = require("./goal.controller");

router.use(authMiddleware);

router.post("/", goalController.create);
router.get("/", goalController.getAll);
router.get("/:id", goalController.getOne);
router.put("/:id", goalController.update);
router.delete("/:id", goalController.remove);

module.exports = router;
