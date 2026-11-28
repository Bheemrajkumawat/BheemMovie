import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

// User pages
import Home from "./pages/user/Home";
// import Movies from "./pages/user/Movies";
// import MovieDetails from "./pages/user/MovieDetails";
// import SeatBooking from "./pages/user/SeatBooking";
// import MyBookings from "./pages/user/MyBookings";
// import Profile from "./pages/user/Profile";

// Auth pages
// import Login from "./pages/auth/Login";
// import Register from "./pages/auth/Register";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        {/* <Route path="/movies" element={<Movies />} />
        <Route path="/movies/:id" element={<MovieDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} /> */}

        {/* Login required (baad me ProtectedRoute me wrap karenge) */}
        {/* <Route path="/booking/:showId" element={<SeatBooking />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/profile" element={<Profile />} /> */}

        {/* Unknown URL -> Home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
