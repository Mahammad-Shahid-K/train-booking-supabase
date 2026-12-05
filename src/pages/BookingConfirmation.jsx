import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { supabase } from "../supabase";

function BookingConfirmation() {
    const location = useLocation();
    const navigate = useNavigate();

    const {
        train,
        selectedClass,
        journeyDate,
        passenger
    } = location.state || {};

    const [pnr] = useState(() =>
        Math.floor(
            1000000000 + Math.random() * 9000000000
        )
    );

    const [saving, setSaving] = useState(true);
    const [error, setError] = useState("");

    // Prevent duplicate booking insertion
    const bookingSaved = useRef(false);

    useEffect(() => {
        async function saveBooking() {

            if (!train || !selectedClass || !passenger) {
                setSaving(false);
                return;
            }

            // Prevent React Strict Mode from inserting twice
            if (bookingSaved.current) {
                return;
            }

            bookingSaved.current = true;

            const { error } = await supabase
                .from("bookings")
                .insert({
                    pnr: pnr,
                    train_id: train.id,
                    journey_date: journeyDate,
                    passenger_name: passenger.name,
                    age: passenger.age,
                    gender: passenger.gender,
                    class: selectedClass.name,
                    seat_number: null,
                    fare: selectedClass.price,
                    status: "CONFIRMED"
                });

            if (error) {
                console.error("Booking error:", error);
                setError(error.message);
                setSaving(false);
                return;
            }

            setSaving(false);
        }

        saveBooking();
    }, [
        pnr,
        train,
        selectedClass,
        journeyDate,
        passenger
    ]);

    if (!train || !selectedClass || !passenger) {
        return (
            <>
                <Navbar />

                <main className="confirmation-page">
                    <div className="confirmation-card">
                        <h1>Booking Information Missing</h1>

                        <p>
                            Please select a train and complete
                            passenger details first.
                        </p>

                        <button onClick={() => navigate("/")}>
                            Go Home
                        </button>
                    </div>
                </main>
            </>
        );
    }

    if (saving) {
        return (
            <>
                <Navbar />

                <main className="confirmation-page">
                    <div className="confirmation-card">
                        <h1>Processing Booking...</h1>

                        <p>
                            Please wait while we save your booking.
                        </p>
                    </div>
                </main>
            </>
        );
    }

    if (error) {
        return (
            <>
                <Navbar />

                <main className="confirmation-page">
                    <div className="confirmation-card">
                        <h1>Booking Failed</h1>

                        <p>{error}</p>

                        <button onClick={() => navigate("/")}>
                            Try Again
                        </button>
                    </div>
                </main>
            </>
        );
    }

    return (
        <>
            <Navbar />

            <main className="confirmation-page">

                <div className="success-section">
                    <div className="success-icon">
                        ✓
                    </div>

                    <h1>Booking Confirmed!</h1>

                    <p>
                        Your train ticket has been successfully booked.
                    </p>
                </div>

                <div className="ticket">

                    <div className="ticket-header">

                        <div>
                            <h2>🚆 TrainBook</h2>
                            <p>Electronic Train Ticket</p>
                        </div>

                        <div className="ticket-status">
                            CONFIRMED
                        </div>

                    </div>

                    <div className="pnr-section">

                        <span>PNR NUMBER</span>

                        <strong>{pnr}</strong>

                    </div>

                    <div className="ticket-train">

                        <h2>{train.name}</h2>

                        <p>
                            Train No: {train.number}
                        </p>

                    </div>

                    <div className="ticket-route">

                        <div className="station">

                            <strong>
                                {train.departure}
                            </strong>

                            <span>
                                {train.from}
                            </span>

                        </div>

                        <div className="ticket-arrow">
                            ─────────→
                        </div>

                        <div className="station">

                            <strong>
                                {train.arrival}
                            </strong>

                            <span>
                                {train.to}
                            </span>

                        </div>

                    </div>

                    <div className="ticket-info">

                        <div>
                            <span>Journey Date</span>
                            <strong>{journeyDate}</strong>
                        </div>

                        <div>
                            <span>Class</span>
                            <strong>{selectedClass.name}</strong>
                        </div>

                        <div>
                            <span>Fare</span>
                            <strong>
                                ₹{selectedClass.price}
                            </strong>
                        </div>

                    </div>

                    <div className="passenger-section">

                        <h3>Passenger Details</h3>

                        <div className="passenger-info">

                            <div>
                                <span>Name</span>
                                <strong>
                                    {passenger.name}
                                </strong>
                            </div>

                            <div>
                                <span>Age</span>
                                <strong>
                                    {passenger.age}
                                </strong>
                            </div>

                            <div>
                                <span>Gender</span>
                                <strong>
                                    {passenger.gender}
                                </strong>
                            </div>

                            <div>
                                <span>Seat Preference</span>
                                <strong>
                                    {passenger.seatPreference ||
                                        "No Preference"}
                                </strong>
                            </div>

                        </div>

                    </div>

                    <div className="ticket-total">

                        <span>Total Fare</span>

                        <strong>
                            ₹{selectedClass.price}
                        </strong>

                    </div>

                    <div className="ticket-note">

                        This is a demo train booking system.
                        This ticket is not valid for real railway travel.

                    </div>

                </div>

                <div className="confirmation-actions">

                    <button onClick={() => navigate("/")}>
                        Book Another Ticket
                    </button>

                    <button onClick={() => navigate("/bookings")}>
                        My Bookings
                    </button>

                </div>

            </main>
        </>
    );
}

export default BookingConfirmation;