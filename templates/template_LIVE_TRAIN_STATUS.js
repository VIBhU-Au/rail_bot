// working version

function formatLiveTrainStatus(data) {
    if (!data || typeof data !== "object") return "⚠️ No live status available.";

    const {
        train_name = "N/A",
        train_number = "N/A",
        train_start_date = "N/A",
        source_stn_name = "N/A",
        dest_stn_name = "N/A",
        current_location_info = [],
        upcoming_stations = []
    } = data;

    const safeLoc = Array.isArray(current_location_info) ? current_location_info : [];

    const type1 = safeLoc.find(x => x?.type === 1) || {}; // last checkpoint
    const type2 = safeLoc.filter(x => x?.type === 2) || []; // distance to next
    const type3 = safeLoc.filter(x => x?.type === 3) || []; // minor stops
    const type4 = safeLoc.find(x => x?.type === 4) || {}; // actual location

    const currentLocation = type4?.readable_message || "Unknown";
    const lastUpdated = type1?.label || "Unknown";
    const delay = type4?.hint || type1?.hint || "Unknown";
    const direction = type4?.hint?.includes("Travelling") ? type4.hint.replace("Travelling ", "🧭 ") : "";

    let message = `🚂 *${train_name}* (${train_number})
🗓️ *Date:* ${train_start_date}
🛤️ *Route:* ${source_stn_name} → ${dest_stn_name}

📍 *Current Location:* ${currentLocation}
⏰ *Last Update:* ${lastUpdated}
⌛ *Delay:* ${delay} ${direction}
`;

    // Upcoming stations (max 3)
    const nextStops = (upcoming_stations.length > 0 ? upcoming_stations : type2)
        .filter(st => st && (st.station_name || st.readable_message)) // <-- only keep valid stations
        .slice(0, 3);

    if (nextStops.length) {
        message += `\n🔜 *Next Stops:*\n`;
        nextStops.forEach((st, idx) => {
            const name = st.station_name || st.readable_message || "N/A";
            const distance = st.distance_from_source != null ? `${st.distance_from_source} km` : "? km";
            const eta = st.eta ? `⏰ ETA: ${st.eta}` : "";
            const stopDelay = st.arrival_delay ? `⚠️ Delay: ${st.arrival_delay}` : "";
            const platform = st.platform_number ? `🚉 Platform: ${st.platform_number}` : "";

            message += `${idx + 1}. ${name} → ${distance} ${eta} ${stopDelay} ${platform}\n`;
        });
    } else {
        message += `\n🔜 No upcoming stations available.\n`;
    }

    message += `\nℹ️ *Note:* Status & platform info are crowd-sourced. Always recheck at station for final confirmation.`;

    return message.trim();
}

module.exports = { formatLiveTrainStatus };

// working version