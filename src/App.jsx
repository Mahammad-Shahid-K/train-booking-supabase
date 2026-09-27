import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import SearchResults from "./pages/SearchResults";
import PassengerDetails from "./pages/PassengerDetails";
import BookingConfirmation from "./pages/BookingConfirmation";
import MyBookings from "./pages/MyBookings";

import "./App.css";

function App() {

    return (
        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<Home />}
                />

                <Route
                    path="/search"
                    element={<SearchResults />}
                />

                <Route
                    path="/passenger"
                    element={<PassengerDetails />}
                />

                <Route
                    path="/confirmation"
                    element={<BookingConfirmation />}
                />

                <Route
                    path="/bookings"
                    element={<MyBookings />}
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;