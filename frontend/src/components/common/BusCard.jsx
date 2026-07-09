import { useNavigate } from "react-router-dom";

function BusCard({ trip }) {
  const navigate = useNavigate();

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        borderRadius: "8px",
        marginBottom: "15px",
      }}
    >
      <h2>{trip.bus.busNumber}</h2>

      <p>
        <strong>Route:</strong>{" "}
        {trip.bus.route.source} → {trip.bus.route.destination}
      </p>

      <p>
        <strong>Bus Type:</strong> {trip.bus.busType}
      </p>

      <p>
        <strong>Travel Date:</strong>{" "}
        {trip.travelDate.substring(0, 10)}
      </p>

      <p>
        <strong>Departure:</strong>{" "}
        {new Date(trip.departureTime).toLocaleTimeString()}
      </p>

      <p>
        <strong>Arrival:</strong>{" "}
        {new Date(trip.arrivalTime).toLocaleTimeString()}
      </p>

      <button onClick={() => navigate(`/seats/${trip.id}`)}>
        Select Seat
      </button>
    </div>
  );
}

export default BusCard;