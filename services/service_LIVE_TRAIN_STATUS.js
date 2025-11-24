const axios = require("axios");
async function getLiveTrainStatus ( trainNo, startday = 0){
    try {
        const options = {
            method: 'GET',
            url: 'https://irctc1.p.rapidapi.com/api/v1/liveTrainStatus',
            params: {
                trainNo, startday
            },
            headers: {
                'X-RapidAPI-Key': process.env.RAPID_API_KEY,
                'x-rapidapi-host': 'irctc1.p.rapidapi.com'     
            }

        }
        const response = await axios.request(options);
        if (response.data && response.status && response.data.data){
            return response.data.data;
        } else {
            throw new Error ('INVALID API RESPONSE')
        }
    } catch (error) {
        console.error("Error fetching live train status", error.message);
        throw error;
    }
}
module.exports = { getLiveTrainStatus };