const jwt = require("jsonwebtoken");
const {
  jwtAccessSecret,
  jwtAccessExpires,
} = require("../config/env");

function signAccessToken(payload) {
  return jwt.sign(payload, jwtAccessSecret, {
    expiresIn: jwtAccessExpires,
  });
}

function verifyToken(token) {
  return jwt.verify(token, jwtAccessSecret);
}

module.exports = { signAccessToken, verifyToken };
