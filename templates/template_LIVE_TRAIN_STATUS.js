function formatLiveTrainStatus(data) {
    if (!data) return "No live status available.";

    const {
        train_name,
        train_number,
        source_stn_name,
        dest_stn_name,
        status_as_of,
        current_station_name,
        delay,
        train_start_date,
        upcoming_stations
    } = data;

    let message = `🚂 Live Train Status
━━━━━━━━━━━━━━━━━━━━━━━
🚂 ${train_name} (${train_number})
📅 Date: ${train_start_date}
🛤️ Route: ${source_stn_name} → ${dest_stn_name}

📍 Current Location: ${current_station_name || "N/A"}
⌛ Delay: ${delay || 0} minutes
⏰ Last Updated: ${status_as_of || "N/A"}

`;

// UPCOMING STATIONS
if (Array.isArray(upcoming_stations) && upcoming_stations.length > 1) {
    message += "🔜 Upcoming Stations:\n";

    // skip index 0 → always garbage from API
    upcoming_stations.slice(1).forEach((st, index) => {
        const pf = st.platform_number && st.platform_number > 0 ? st.platform_number : "N/A";

        message += `${index + 1}. ${st.station_name} – ${st.distance_from_source} km left (PF: ${pf})\n`;
        message += `⏰ ETA: ${st.eta || "N/A"} (Delay: ${st.arrival_delay || 0} mins)\n\n`;
    });
} else {
    message += "🔜 No upcoming stations info available.\n";
}
    return message.trim();
}

module.exports = { formatLiveTrainStatus };