function formatTrainList(trains) {
  if (!trains || trains.length === 0) return "No trains found for your search 🚫";

  let text = "Here are the train options for your search:\n\n";
  trains.slice(0, 10).forEach((t, i) => {
    text += `${i + 1}. 🚆 ${t.train_name} (${t.train_number}) (${t.train_date})\n`;
    text += `   ⏰ Departure: ${t.from_std} | Arrival: ${t.to_std}\n`;
    text += `   ⏱️ Duration: ${t.duration}\n\n`;
  });
  text += "End of train list.\nReply 'more' to see more options.";
  return text;
}

module.exports = { formatTrainList };
