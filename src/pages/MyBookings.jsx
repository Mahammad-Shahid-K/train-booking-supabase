import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { supabase } from "../supabase";

function MyBookings() {
    const navigate = useNavigate();

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchBookings();
    }, []);

    async function fetchBookings() {
        setLoading(true);
        setError("");

        const { data, error } = await supabase
            .from("bookings")
            .select(`
                *,
                trains (
                    train_number,
                    train_name,
                    source,
                    destination,
                    departure_time,
                    arrival_time
                )
            `)
            .order("created_at", {
                ascending: false
            });

        if (error) {
            console.error(error);
            setError(error.message);
            setBookings([]);
        } else {
            setBookings(data || []);
        }

        setLoading(false);
    }

    async function cancelBooking(pnr) {
        const confirmCancel = window.confirm(
            "Are you sure you want to cancel this booking?"
        );

        if (!confirmCancel) {
            return;
        }

        const { error } = await supabase
            .from("bookings")
            .update({
                status: "CANCELLED"
            })
            .eq("pnr", pnr);

        if (error) {
            alert("Unable to cancel booking.");
            console.error(error);
            return;
        }

        fetchBookings();
    }

    return (
        <>
            <Navbar />

            <main className="bookings-page">

                <div className="bookings-header">

                    <div>
                        <h1>My Bookings</h1>
                        <p>
                            View and manage your train tickets.
                        </p>
                    </div>

                    <button
                        onClick={() => navigate("/")}
                        className="book-ticket-btn"
                    >
                        + Book New Ticket
                    </button>

                </div>

                {loading && (
                    <div className="no-bookings">
                        <h2>Loading bookings...</h2>
                    </div>
                )}

                {!loading && error && (
                    <div className="no-bookings">
                        <h2>Unable to load bookings</h2>
                        <p>{error}</p>

                        <button onClick={fetchBookings}>
                            Try Again
                        </button>
                    </div>
                )}

                {!loading &&
                    !error &&
                    bookings.length === 0 && (
                        <div className="no-bookings">

                            <div className="empty-icon">
                                🎫
                            </div>

                            <h2>No Bookings Yet</h2>

                            <p>
                                You haven't booked any train tickets.
                            </p>

                            <button
                                onClick={() => navigate("/")}
                            >
                                Search Trains
                            </button>

                        </div>
                    )}

                {!loading &&
                    !error &&
                    bookings.length > 0 && (

                        <div className="booking-list">

                            {bookings.map((booking) => {

                                const isCancelled =
                                    booking.status ===
                                    "CANCELLED";

                                const train =
                                    booking.trains;

                                return (
                                    <div
                                        className={`booking-card ${
                                            isCancelled
                                                ? "cancelled-booking"
                                                : ""
                                        }`}
                                        key={booking.id}
                                    >

                                        <div className="booking-top">

                                            <div>
                                                <h2>
                                                    🚆{" "}
                                                    {train?.train_name}
                                                </h2>

                                                <p>
                                                    Train No:{" "}
                                                    {
                                                        train?.train_number
                                                    }
                                                </p>
                                            </div>

                                            <div
                                                className={
                                                    isCancelled
                                                        ? "booking-status cancelled"
                                                        : "booking-status"
                                                }
                                            >
                                                {isCancelled
                                                    ? "CANCELLED"
                                                    : "CONFIRMED"}
                                            </div>

                                        </div>

                                        <div className="booking-route">

                                            <div>
                                                <strong>
                                                    {
                                                        train?.departure_time
                                                    }
                                                </strong>

                                                <span>
                                                    {train?.source}
                                                </span>
                                            </div>

                                            <div className="booking-arrow">
                                                →
                                            </div>

                                            <div>
                                                <strong>
                                                    {
                                                        train?.arrival_time
                                                    }
                                                </strong>

                                                <span>
                                                    {
                                                        train?.destination
                                                    }
                                                </span>
                                            </div>

                                        </div>

                                        <div className="booking-info">

                                            <div>
                                                <span>PNR</span>
                                                <strong>
                                                    {booking.pnr}
                                                </strong>
                                            </div>

                                            <div>
                                                <span>
                                                    Journey Date
                                                </span>
                                                <strong>
                                                    {
                                                        booking.journey_date
                                                    }
                                                </strong>
                                            </div>

                                            <div>
                                                <span>
                                                    Passenger
                                                </span>
                                                <strong>
                                                    {
                                                        booking.passenger_name
                                                    }
                                                </strong>
                                            </div>

                                            <div>
                                                <span>Age</span>
                                                <strong>
                                                    {booking.age}
                                                </strong>
                                            </div>

                                            <div>
                                                <span>Class</span>
                                                <strong>
                                                    {booking.class}
                                                </strong>
                                            </div>

                                            <div>
                                                <span>Fare</span>
                                                <strong>
                                                    ₹{booking.fare}
                                                </strong>
                                            </div>

                                        </div>

                                        {!isCancelled && (
                                            <div className="booking-actions">

                                                <button
                                                    className="cancel-btn"
                                                    onClick={() =>
                                                        cancelBooking(
                                                            booking.pnr
                                                        )
                                                    }
                                                >
                                                    Cancel Booking
                                                </button>

                                            </div>
                                        )}

                                    </div>
                                );
                            })}

                        </div>
                    )}

            </main>
        </>
    );
}

export default MyBookings;