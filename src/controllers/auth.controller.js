const service = require("../services/auth.service");

async function register(req, res, next) {
  try {
    const user = await service.register(req.body);
    res.status(201).json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const result = await service.login(email, password);
    res.json({ success: true, data: result });
  } catch (err) {
    err.statusCode = 401;
    next(err);
  }
}

module.exports = { register, login };
