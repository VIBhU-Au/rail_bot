const fs = require("fs");
const path = require("path");

const LOG_FILE_PATH = path.join(__dirname, "../logs/liveTrainAPI.json");

function logAPIResponse(data) {
    try {
        // Ensure logs folder exists
        const logsDir = path.dirname(LOG_FILE_PATH);
        if (!fs.existsSync(logsDir)) {
            fs.mkdirSync(logsDir, { recursive: true });
        }

        // Write/overwrite the file
        fs.writeFileSync(LOG_FILE_PATH, JSON.stringify(data, null, 2), "utf-8");
        console.log(`✅ API response logged to ${LOG_FILE_PATH}`);
    } catch (err) {
        console.error("❌ Failed to log API response:", err.message);
    }
}

module.exports = { logAPIResponse };
