const bcrypt = require("bcryptjs");
const User = require("../repositories/users.repo");
const { signAccessToken } = require("../utils/jwt");

async function register(data) {
  const exists = await User.findOne({ email: data.email });
  if (exists) throw new Error("Email already registered");

  const hashed = await bcrypt.hash(data.password, 10);
  const user = await User.create({
    ...data,
    password: hashed,
  });

  return user;
}

async function login(email, password) {
  const user = await User.findOne({ email });
  if (!user) throw new Error("Invalid credentials");

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new Error("Invalid credentials");

  const token = signAccessToken({
    id: user._id,
    role: user.role,
  });

  return { user, token };
}

module.exports = { register, login };
