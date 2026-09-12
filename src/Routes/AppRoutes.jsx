import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../Pages/Home/Home";
import MovieDetails from "../Pages/MovieDetails/MovieDetails";
import TheaterSelection from "../Pages/TheatreSelection/TheaterSelection";
import SeatSelection from "../Pages/SeatSelection/SeatSelection";
import BookingSummary from "../Pages/BookingSummary/BookingSummary";
import Payment from "../Pages/Payment/Payment";
import BookingSuccess from "../Pages/BookingSuccess/BookingSuccess";
import Login from "../Pages/Login/Login";
import Register from "../Pages/Register/Register";
import Ticket from "../Pages/Ticket/Ticket";

import ProtectedRoute from "../Components/ProtectedRoute/ProtectedRoute";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}

        <Route path="/"element={ <ProtectedRoute> <Home /></ProtectedRoute> }/>

        <Route path="/movie/:id"element={<ProtectedRoute> <MovieDetails /> </ProtectedRoute>}/>

        <Route path="/theatre/:id"element={ <ProtectedRoute> <TheaterSelection /> </ProtectedRoute> } />

        <Route path="/seats" element={ <ProtectedRoute> <SeatSelection /> </ProtectedRoute> } />

        <Route path="/booking-summary" element={ <ProtectedRoute> <BookingSummary /> </ProtectedRoute> } />

        <Route path="/payment" element={ <ProtectedRoute> <Payment /> </ProtectedRoute> } />

        <Route path="/success" element={ <ProtectedRoute> <BookingSuccess /> </ProtectedRoute> } />

        <Route path="/ticket" element={ <ProtectedRoute> <Ticket /> </ProtectedRoute> } />

      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;