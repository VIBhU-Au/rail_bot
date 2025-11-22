const express = require("express");
const router = express.Router();
const { handlePNRMessage } = require("../controllers/controller_PNR");

router.post("/whatsapp", handlePNRMessage);

module.exports = router;
