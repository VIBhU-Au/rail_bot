const axios = require("axios");

async function getTrainsBetweenStations(from, to, date) {
  const response = await axios.get(
    "https://irctc1.p.rapidapi.com/api/v3/trainBetweenStations",
    {
      headers: {
        "x-rapidapi-key": process.env.RAPID_API_KEY,
        "x-rapidapi-host": "irctc1.p.rapidapi.com",
      },
      params: {
        fromStationCode: from.toUpperCase(),
        toStationCode: to.toUpperCase(),
        dateOfJourney: date,
      },
    }
  );

  if (response.data?.status) return response.data.data;
  return null;
}

module.exports = { getTrainsBetweenStations };
