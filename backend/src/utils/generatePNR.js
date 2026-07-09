const crypto = require("crypto");

function generatePNR() {
  return "TN" + crypto.randomBytes(4).toString("hex").toUpperCase();
}

module.exports = generatePNR;