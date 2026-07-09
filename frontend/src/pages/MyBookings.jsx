import { useEffect, useState } from "react";
import { getBookings } from "../services/bookingService";

function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) return;

      const data = await getBookings(user.id);
      setBookings(data.bookings);
    };

    fetchBookings();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">My Bookings</h1>

      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        bookings.map((booking) => (
          <div
            key={booking.id}
            className="border rounded-lg p-4 mb-4 shadow"
          >
            <h2 className="font-bold text-xl">
              PNR: {booking.pnr}
            </h2>

            <p>
              Route:{" "}
              {booking.trip.bus.route.source} →{" "}
              {booking.trip.bus.route.destination}
            </p>

            <p>Bus: {booking.trip.bus.busNumber}</p>

            <p>Seat: {booking.seat.seatNumber}</p>

            <p>Status: {booking.status}</p>

            <p>
              Travel Date:{" "}
              {new Date(booking.trip.travelDate).toLocaleDateString()}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default MyBookings;