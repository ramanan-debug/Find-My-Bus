import { useLocation } from "react-router-dom";

function Ticket() {
  const { state } = useLocation();

  if (!state) {
    return <h2>No Ticket Found</h2>;
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-green-600">
        🎫 Booking Successful
      </h1>

      <div className="mt-6 border rounded-lg p-6 shadow">
        <p><strong>PNR:</strong> {state.pnr}</p>
        <p><strong>User ID:</strong> {state.userId}</p>
        <p><strong>Trip ID:</strong> {state.tripId}</p>
        <p><strong>Seat ID:</strong> {state.seatId}</p>
        <p><strong>Status:</strong> {state.status}</p>
      </div>
    </div>
  );
}

export default Ticket;