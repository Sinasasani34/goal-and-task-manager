const { User } = require("../../models");

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: ["id", "email", "streak", "lastActiveDate"],
    });

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
