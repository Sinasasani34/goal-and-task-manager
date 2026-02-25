const { Model } = require("sequelize");
const { registerUser, loginUser } = require("./auth.service");

const register = async (req, res) => {
  try {
    const user = await registerUser(req.body);
    res.status(201).json({
      message: "ثبت نام با موفقیت انجام شد",
      user,
    });
  } catch (error) {
    res.status(400).json({
      error: error.message,
    });
  }
};

const login = async (req, res) => {
  try {
    const result = await loginUser(req.body);
    res.json({
      message: "ورود با موفقیت انجام شد",
      token: result.token,
    });
  } catch (error) {
    res.status(400).json({
      error: error.message,
    });
  }
};

module.exports = {
  register,
  login,
};
