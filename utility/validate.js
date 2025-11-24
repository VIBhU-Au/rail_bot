// utility/validate.js

function isValidPNR(pnr) {
  return /^\d{10}$/.test(pnr);
}

function isValidTrainNo(trainNo) {
  return /^\d{5}$/.test(trainNo);
}

module.exports = { isValidPNR, isValidTrainNo };
