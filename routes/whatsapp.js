const express = require("express");
const router = express.Router();

// Import the new menu controller
const { handleWhatsAppMessage } = require("../controllers/controller_MENU");

// Use the new handler
router.post("/whatsapp", handleWhatsAppMessage);

module.exports = router;
