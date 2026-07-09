import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getSeats } from "../services/seatService";
import { bookSeat } from "../services/bookingService";

function SeatSelection() {
  const { tripId } = useParams();
  const navigate = useNavigate();

  const [seats, setSeats] = useState([]);

  useEffect(() => {
    const fetchSeats = async () => {
      try {
        const data = await getSeats(tripId);
        setSeats(data.seats);
      } catch (error) {
        console.error(error);
      }
    };

    fetchSeats();
  }, [tripId]);

  const handleBooking = async (seatId) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) {
        alert("Please login first");
        navigate("/login");
        return;
      }

      const data = await bookSeat(user.id, Number(tripId), seatId);

      alert("Seat booked successfully!");

      navigate("/ticket", {
        state: data.booking,
      });

    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Booking failed");
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Select Seat</h1>

      <div className="grid grid-cols-4 gap-4 max-w-md">
        {seats.map((seat) => (
          <button
            key={seat.id}
            disabled={seat.isBooked}
            onClick={() => handleBooking(seat.id)}
            className={`h-16 rounded-lg font-bold text-white ${
              seat.isBooked
                ? "bg-red-500 cursor-not-allowed"
                : "bg-green-500 hover:bg-green-600"
            }`}
          >
            {seat.seatNumber}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SeatSelection;