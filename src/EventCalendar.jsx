import React, { useState } from "react";

export default function EventCalendar() {
  const [events] = useState([
    { name: "mechanical fest", date: "7-10-2025", place: "ap" },
    { name: "science expo", date: "16-10-2025", place: "hyd" },
    { name: "ece fest", date: "20-10-2025", place: "goa" },
    
  ]);

  return (
    <div style={{ textAlign: "center" }}>
      <h3>Select the Event</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {events.map((event, idx) => (
          <li key={idx}>
            <b>{event.name}</b> - {event.date} at {event.place}
          </li>
        ))}
      </ul>
    </div>
  );
}
