function isValidPNR(pnr) {
  return /^\d{10}$/.test(pnr);
}

module.exports = { isValidPNR };
