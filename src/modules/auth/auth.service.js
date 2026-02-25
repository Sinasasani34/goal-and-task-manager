const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { User } = require("../../models");
const { Model } = require("sequelize");

const registerUser = async (data) => {
  const { name, email, password } = data;

  const existUser = await User.findOne({ where: { email } });
  if (existUser) {
    throw new Error("کاربر با این ایمیل وجود دارد");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  return user;
};

const loginUser = async (data) => {
  const { email, password } = data;
  const user = await User.findOne({ where: { email } });
  if (!user) {
    throw new Error("نام کاربری یا رمز عبور نادرست میباشد");
  }
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error("ایمیل یا رمز عبور نادرست میباشد");
  }

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });
  return {
    user,
    token,
  };
};

module.exports = {
  registerUser,
  loginUser,
};
