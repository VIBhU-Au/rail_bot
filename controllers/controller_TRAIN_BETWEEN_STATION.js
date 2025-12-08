const { getTrainsBetweenStations } = require("../services/service_TRAIN_BETWEEN_STATION");
const { formatTrainList } = require("../templates/template_TRAIN_BETWEEN_STATION");
const twilio = require("twilio");
const MessagingResponse = twilio.twiml.MessagingResponse;

async function handleTrainBetweenStations(req, res, from, incomingMsg, sessions) {
    const step = sessions[from].step;
    const twiml = new MessagingResponse();

    if (step === "train_src") {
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
        if (!trains || trains.length === 0) twiml.message("⚠️ No trains found.");
        else twiml.message(formatTrainList(trains));

        sessions[from].step = "menu";
    }

    res.writeHead(200, { "Content-Type": "text/xml" });
    res.end(twiml.toString());
}

module.exports = { handleTrainBetweenStations };
