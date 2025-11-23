const twilio = require("twilio");
const MessagingResponse = twilio.twiml.MessagingResponse;

const { isValidPNR } = require("../utility/validate");
const { getPNRStatus } = require("../services/service_PNR");
const { formatPNR } = require("../templates/template_PNR");
const { getTrainsBetweenStations } = require("../services/service_TRAIN_BETWEEN_STATION");
const { formatTrainList } = require("../templates/template_TRAIN_BETWEEN_STATION");

const menuOptions = ["Check PNR", "Trains Between Stations"];
const sessions = {};

async function handleWhatsAppMessage(req, res) {
  const from = req.body.From.trim();
  const incomingMsg = (req.body.Body || "").trim();
  console.log("CLIENT:", incomingMsg);

  if (!sessions[from]) sessions[from] = { step: "menu" };

  const twiml = new MessagingResponse();

  // Map numbers to menu options
  let userInput = incomingMsg;
  if (/^[1-2]$/.test(incomingMsg)) {
    userInput = menuOptions[parseInt(incomingMsg) - 1];
  }

  const step = sessions[from].step;

  if (step === "menu") {
    if (menuOptions.includes(userInput)) {
      if (userInput === "Check PNR") {
        twiml.message("Please send your 10-digit PNR number:");
        sessions[from].step = "pnr";
      } else if (userInput === "Trains Between Stations") {
        twiml.message("Please enter source station code (from):");
        sessions[from].step = "train_src";
      }
    } else {
      // Show menu
      const menuText = `Hello! 👋 I'm here to assist you with bookings.\nPlease choose an option:\n`;
      const buttonsText = menuOptions.map((opt, i) => `${i + 1}. ${opt}`).join("\n");
      twiml.message(`${menuText}${buttonsText}`);
      sessions[from].step = "menu";
    }
  }
  else if (step === "pnr") {
    if (!/^\d{10}$/.test(incomingMsg) || !isValidPNR(incomingMsg)) {
      twiml.message("❌ Invalid PNR. Please enter a 10-digit PNR number:");
    } else {
      const pnrData = await getPNRStatus(incomingMsg);
      if (!pnrData) twiml.message("⚠️ PNR not found or API error.");
      else twiml.message(formatPNR(pnrData));
      sessions[from].step = "menu";
    }
  }
  else if (step === "train_src") {
    sessions[from].src = incomingMsg.toUpperCase();
    twiml.message("Please enter destination station code (to):");
    sessions[from].step = "train_dst";
  }
  else if (step === "train_dst") {
    sessions[from].dst = incomingMsg.toUpperCase();
    twiml.message("Please enter journey date (YYYY-MM-DD):");
    sessions[from].step = "train_date";
  }
  else if (step === "train_date") {
    sessions[from].date = incomingMsg;
    const trains = await getTrainsBetweenStations(
      sessions[from].src,
      sessions[from].dst,
      sessions[from].date
    );
    twiml.message(formatTrainList(trains));
    sessions[from].step = "menu"; // go back to main menu
  }

  res.writeHead(200, { "Content-Type": "text/xml" });
  res.end(twiml.toString());
  console.log("SERVER: Message sent ✅");
}

module.exports = { handleWhatsAppMessage };
