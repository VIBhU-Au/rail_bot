const axios = require("axios");
const fs = require("fs");
const path = require("path");

async function getLiveTrainStatus(trainNo, startday = 1) {
    try {
        const options = {
            method: "GET",
            url: "https://irctc1.p.rapidapi.com/api/v1/liveTrainStatus",
            params: { trainNo, startday },
            headers: {
                "X-RapidAPI-Key": process.env.RAPID_API_KEY,
                "x-rapidapi-host": "irctc1.p.rapidapi.com",
            },
            timeout: 15000,
        };

        // LOG SMALL STUFF ONLY
        console.log("API PARAMS:", options.params);

        const response = await axios.request(options);

        console.log(`API ${response.status} | Train: ${trainNo}`);

        // write trimmed data to file
        const file = path.join(__dirname, "..", "logs", "lastTrainResponse.json");
        fs.writeFileSync(file, JSON.stringify(response.data, null, 2));

        if (!response.data || !response.data.data) {
            return { ok: false, error: "Invalid API response" };
        }

        return { ok: true, data: response.data.data };

    } catch (error) {
        console.error("API ERROR:", error.message);
        return { ok: false, error: error.message };
    }
}

module.exports = { getLiveTrainStatus };
