const { ok } = require("../utils/response");

function health(req, res) {
  return ok(res, {
    status: "UP",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
}

module.exports = { health };
