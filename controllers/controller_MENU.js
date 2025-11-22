const twilio = require("twilio");
const MessagingResponse = twilio.twiml.MessagingResponse;

const { isValidPNR } = require("../utility/validate");
const { getPNRStatus } = require("../services/service_PNR");
const { formatPNR } = require("../templates/template_PNR");

const menuOptions = ["Check PNR", "Live Train Status", "Trains Between Stations"];
const sessions = {};

async function handleWhatsAppMessage(req, res) {
  const from = req.body.From.trim(); // IMPORTANT: exact WhatsApp sender
  const incomingMsg = (req.body.Body || "").trim();
  console.log("CLIENT:", incomingMsg);

  if (!sessions[from]) sessions[from] = { step: "menu" };

  const twiml = new MessagingResponse();

  // Normalize number inputs to text
  let userInput = incomingMsg;
  if (/^[1-3]$/.test(incomingMsg)) {
    userInput = menuOptions[parseInt(incomingMsg) - 1];
  }

  if (sessions[from].step === "menu") {
    if (menuOptions.includes(userInput)) {
      if (userInput === "Check PNR") {
        twiml.message("Please send your 10-digit PNR number:");
        sessions[from].step = "pnr";
      } else if (userInput === "Live Train Status") {
        twiml.message("Live Train Status coming soon 🚂");
        sessions[from].step = "menu";
      } else if (userInput === "Trains Between Stations") {
        twiml.message("Trains Between Stations coming soon 🚉");
        sessions[from].step = "menu";
      }
    } else {
      // first-time or invalid input → show menu
      const menuText = `Hello! 👋 I'm here to assist you with bookings.\nPlease choose an option:\n`;
      const buttonsText = menuOptions.map((opt, i) => `${i + 1}. ${opt}`).join("\n");
      twiml.message(`${menuText}${buttonsText}`);
      sessions[from].step = "menu";
    }
  }
  else if (sessions[from].step === "pnr") {
    if (!/^\d{10}$/.test(incomingMsg) || !isValidPNR(incomingMsg)) {
      twiml.message("❌ Invalid PNR. Please enter a 10-digit PNR number:");
    } else {
      const pnrData = await getPNRStatus(incomingMsg);
      if (!pnrData) {
        twiml.message("⚠️ PNR not found or API error.");
      } else {
        twiml.message(formatPNR(pnrData));
      }
      sessions[from].step = "menu"; // back to menu after PNR
    }
  }

  res.writeHead(200, { "Content-Type": "text/xml" });
  res.end(twiml.toString());
  console.log("SERVER: Message sent ✅");
}

module.exports = { handleWhatsAppMessage };
