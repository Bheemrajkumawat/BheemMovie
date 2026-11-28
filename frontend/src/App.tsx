import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import UserLayout from "./components/layout/UserLayout";
import Home from "./pages/user/Home";
import Movies from "./pages/user/Movies";
import MovieDetails from "./pages/user/MovieDetails";
import SeatBooking from "./pages/user/SeatBooking";
import MyBookings from "./pages/user/MyBookings";
import Profile from "./pages/user/Profile";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Navbar + Footer wale pages */}
        <Route element={<UserLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/movies/:id" element={<MovieDetails />} />
          {/* Login required (baad me ProtectedRoute me wrap karenge) */}
          <Route path="/booking/:showId" element={<SeatBooking />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* Bina Navbar/Footer ke */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
