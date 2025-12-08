const { getLiveTrainStatus } = require("../services/service_LIVE_TRAIN_STATUS");
const { formatLiveTrainStatus } = require("../templates/template_LIVE_TRAIN_STATUS");
const twilio = require("twilio");
const MessagingResponse = twilio.twiml.MessagingResponse;
const { isValidTrainNo } = require("../utility/validate");

async function handleLiveTrainStatus(req, res, from, incomingMsg, sessions) {
    const twiml = new MessagingResponse();

    if (!isValidTrainNo(incomingMsg)) {
        twiml.message("❌ Invalid train number. Send a 5-digit train number:");
        respond(res, twiml);
        return;
    }

    const liveData = await getLiveTrainStatus(incomingMsg);

    // API total fail
    if (!liveData.ok || !liveData.data) {
        twiml.message("⚠️ Live Train Status not found or API error.");
        sessions[from].step = "menu";
        respond(res, twiml);
        return;
    }

    // SEND ACTUAL MESSAGE
    const formatted = formatLiveTrainStatus(liveData.data);
    twiml.message(formatted);

    sessions[from].step = "menu";
    respond(res, twiml);
}

// clean response wrapper
function respond(res, twiml) {
    res.writeHead(200, { "Content-Type": "text/xml" });
    res.end(twiml.toString());
    console.log("SERVER: Response sent ✔️");
}

module.exports = { handleLiveTrainStatus };
