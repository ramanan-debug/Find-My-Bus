import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Home from "../pages/Home";
import SeatSelection from "../pages/SeatSelection";
import Ticket from "../pages/Ticket";
import MyBookings from "../pages/MyBookings";
function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/seats/:tripId" element={<SeatSelection />} />
        <Route path="/ticket" element={<Ticket />} />
        <Route path="/login" element={<Login />} />
        <Route path="/bookings" element={<MyBookings />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;