const axios = require("axios");

async function getPNRStatus(pnr) {
  try {
    const response = await axios.get(
      `https://irctc1.p.rapidapi.com/api/v3/getPNRStatus`,
      {
        params: { pnrNumber: pnr },
        headers: {
          "X-RapidAPI-Key": process.env.RAPID_API_KEY,
          "X-RapidAPI-Host": "irctc1.p.rapidapi.com",
        },
        timeout: 10000,
      }
    );

    if (response.data && response.data.status && response.data.data) {
      console.log("API: PNR data fetched successfully");
      return response.data.data;
    } else {
      console.warn("API: PNR not found or API returned false status", response.data);
      return null;
    }
  } catch (err) {
    console.error("API ERROR:", err.message);
    return null;
  }
}

module.exports = { getPNRStatus };
