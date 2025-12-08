const twilio = require("twilio");
const MessagingResponse = twilio.twiml.MessagingResponse;
const { isValidPNR } = require("../utility/validate");
const { getPNRStatus } = require("../services/service_PNR");
const { formatPNR } = require("../templates/template_PNR");


async function handlePNRMessage(req, res) {
  const twiml = new MessagingResponse();
  const pnr = req.body.Body.trim();

  console.log("CLIENT:", pnr);  

  if (!isValidPNR(pnr)) {
    const msg = "Invalid PNR. It must be a 10-digit number.";
    twiml.message(msg);
    console.log("SERVER:", msg);
  } else {
    try {
      const data = await getPNRStatus(pnr);

      if (!data) {
        const errMsg = "PNR not found or API error ⚠️";
        twiml.message(errMsg);
        console.log("SERVER:", errMsg);
      } else {
        const formattedMsg = formatPNR(data);
        twiml.message(formattedMsg);
        console.log("SERVER:", formattedMsg);
      }
    } catch (err) {
      const errMsg = "Server error while fetching PNR ❌";
      twiml.message(errMsg);
      console.error("SERVER ERROR:", err.message);
      console.log("SERVER:", errMsg);
    }
  }

  res.writeHead(200, { "Content-Type": "text/xml" });
  res.end(twiml.toString());
}

module.exports = { handlePNRMessage };
