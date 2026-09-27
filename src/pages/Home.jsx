import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Home() {
    const navigate = useNavigate();

    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");
    const [date, setDate] = useState("");

    // Today's date
    const today = new Date().toISOString().split("T")[0];

    function handleSearch() {
        if (!from || !to || !date) {
            alert("Please fill all the fields");
            return;
        }

        if (from === to) {
            alert("From and To stations cannot be the same");
            return;
        }

        navigate(
            `/search?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${date}`
        );
    }

    return (
        <>
            <Navbar />

            <main className="home">

                <section className="hero">

                    <h1>Book Your Train Journey</h1>

                    <p>
                        Search trains, choose your seat and book your ticket easily.
                    </p>

                    <div className="search-box">

                        {/* FROM */}
                        <div className="input-group">

                            <label>From</label>

                            <select
                                value={from}
                                onChange={(e) => setFrom(e.target.value)}
                            >
                                <option value="">
                                    Select departure station
                                </option>

                                <option value="Bengaluru">
                                    Bengaluru
                                </option>

                                <option value="Chennai">
                                    Chennai
                                </option>

                                <option value="New Delhi">
                                    New Delhi
                                </option>

                                <option value="Kanyakumari">
                                    Kanyakumari
                                </option>
                            </select>

                        </div>

                        {/* SWAP */}
                        <div className="swap">
                            ⇄
                        </div>

                        {/* TO */}
                        <div className="input-group">

                            <label>To</label>

                            <select
                                value={to}
                                onChange={(e) => setTo(e.target.value)}
                            >
                                <option value="">
                                    Select arrival station
                                </option>

                                <option value="Bengaluru">
                                    Bengaluru
                                </option>

                                <option value="Chennai">
                                    Chennai
                                </option>

                                <option value="New Delhi">
                                    New Delhi
                                </option>

                                <option value="Kanyakumari">
                                    Kanyakumari
                                </option>
                            </select>

                        </div>

                        {/* DATE */}
                        <div className="input-group">

                            <label>Journey Date</label>

                            <input
                                type="date"
                                min={today}
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                            />

                        </div>

                        {/* SEARCH BUTTON */}
                        <button
                            className="search-btn"
                            onClick={handleSearch}
                        >
                            Search Trains
                        </button>

                    </div>

                </section>

                <section className="features">

                    <div className="feature">
                        <h3>🚆 Find Trains</h3>
                        <p>
                            Search available trains between stations.
                        </p>
                    </div>

                    <div className="feature">
                        <h3>🎫 Easy Booking</h3>
                        <p>
                            Enter passenger details and book tickets.
                        </p>
                    </div>

                    <div className="feature">
                        <h3>📋 Manage Bookings</h3>
                        <p>
                            View your booking and PNR details.
                        </p>
                    </div>

                </section>

            </main>
        </>
    );
}

export default Home;