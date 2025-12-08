function formatPNR(data) {
   const pnr = data.Pnr;
   const train = `${data.TrainNo} - ${data.TrainName}`;
   const doj = data.Doj;
   const bookingDate = data.BookingDate;
   const from = `${data.FromDetails.stationName} (${data.From})`;
   const to = `${data.ToDetails.stationName} (${data.To})`;
   const boarding = `${data.BoardingPointDetails.stationName}`;
   const departure = data.DepartureTime;
   const arrival = data.ArrivalTime;
   const duration = data.Duration;
   const platform = data.ExpectedPlatformNo;
   const fare = data.TicketFare;
   const quota = data.Quota;

   let passengerText = "";
   data.PassengerStatus.forEach((p, i) => {
      passengerText += `\n👤 Passenger ${i + 1}:\n   • Status: ${p.CurrentStatus}\n   • Coach: ${p.Coach}\n   • Berth: ${p.Berth}\n`;
   });

   const coachPosition = data.CoachPosition || "";

   return `🎫 PNR Details (${pnr})
━━━━━━━━━━━━━━━━━━━━━━━━
🚂 Train Information
   • Train: ${train}
   • Class: ${data.Class}
   • Date of Journey: ${doj}

📍 Station Details
   • From: ${from}
   • To: ${to}
   • Boarding: ${boarding}

⏰ Timing Information
   • Departure: ${departure}
   • Arrival: ${arrival}
   • Duration: ${duration}
   • Platform: ${platform}

💰 Fare Details
   • Ticket Fare: ₹${fare}

📅 Booking Date: ${bookingDate}
🎫 Quota: ${quota}

${passengerText}

Coach Position:🚂 ${coachPosition} 🔚`;
}

module.exports = { formatPNR };
