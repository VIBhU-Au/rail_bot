// controllers/controller_LIVE_TRAIN_STATUS.js

const fetchLiveTrainStatus = require('../services/service_LIVE_TRAIN_STATUS');
const formatLiveTrainStatus = require('../templates/template_LIVE_TRAIN_STATUS');

async function handleLiveTrainStatus(req, res) {
    try {
        // Expect trainNo from user input
        const { trainNo } = req.body;

        if (!trainNo || trainNo.length !== 5) {
            return res.json({ message: '⚠️ Please enter a valid 5-digit train number.' });
        }

        // Call service to fetch live train status
        const trainData = await fetchLiveTrainStatus(trainNo);

        if (!trainData || !trainData.data) {
            return res.json({ message: '⚠️ Could not fetch live train status. Try again later.' });
        }

        // Format message for WhatsApp
        const formattedMessage = formatLiveTrainStatus(trainData.data);

        // Send response
        return res.json({ message: formattedMessage });
    } catch (error) {
        console.error('LIVE TRAIN STATUS ERROR:', error);
        return res.json({ message: '⚠️ Something went wrong while fetching train status.' });
    }
}

module.exports = handleLiveTrainStatus;
