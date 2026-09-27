import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { supabase } from "../supabase";

function SearchResults() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const from = searchParams.get("from");
    const to = searchParams.get("to");
    const date = searchParams.get("date");

    const [trains, setTrains] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchTrains() {
            setLoading(true);
            setError("");

            const { data, error } = await supabase
                .from("trains")
                .select(`
                    id,
                    train_number,
                    train_name,
                    source,
                    destination,
                    departure_time,
                    arrival_time,
                    train_schedules (
                        journey_date,
                        available_sl,
                        available_3a,
                        available_2a,
                        available_1a
                    )
                `)
                .eq("source", from)
                .eq("destination", to);

            if (error) {
                console.error(error);
                setError("Unable to load trains.");
                setTrains([]);
                setLoading(false);
                return;
            }

            const filteredTrains = (data || [])
                .map((train) => {
                    const schedule = train.train_schedules?.find(
                        (item) => item.journey_date === date
                    );

                    if (!schedule) {
                        return null;
                    }

                    return {
                        ...train,
                        schedule
                    };
                })
                .filter(Boolean);

            setTrains(filteredTrains);
            setLoading(false);
        }

        if (from && to && date) {
            fetchTrains();
        } else {
            setLoading(false);
        }
    }, [from, to, date]);

    function handleSelect(train, className, price) {
        const seatMap = {
            SL: train.schedule.available_sl,
            "3A": train.schedule.available_3a,
            "2A": train.schedule.available_2a
        };

        const availableSeats = seatMap[className];

        if (availableSeats <= 0) {
            alert("No seats available in this class.");
            return;
        }

        navigate("/passenger", {
            state: {
                train: {
                    id: train.id,
                    number: train.train_number,
                    name: train.train_name,
                    from: train.source,
                    to: train.destination,
                    departure: train.departure_time,
                    arrival: train.arrival_time
                },
                selectedClass: {
                    name: className,
                    price: price,
                    seats: availableSeats
                },
                journeyDate: date
            }
        });
    }

    return (
        <>
            <Navbar />

            <main className="results-page">

                <div className="results-header">
                    <div>
                        <h1>Available Trains</h1>

                        <p className="search-route">
                            🚉 {from} → {to}
                        </p>

                        <p>
                            📅 Journey Date: {date}
                        </p>
                    </div>

                    <button
                        className="modify-btn"
                        onClick={() => navigate("/")}
                    >
                        Modify Search
                    </button>
                </div>

                {loading && (
                    <div className="no-trains">
                        <h2>Loading trains...</h2>
                    </div>
                )}

                {!loading && error && (
                    <div className="no-trains">
                        <h2>Something went wrong</h2>
                        <p>{error}</p>

                        <button onClick={() => navigate("/")}>
                            Search Again
                        </button>
                    </div>
                )}

                {!loading && !error && trains.length === 0 && (
                    <div className="no-trains">
                        <div className="empty-icon">
                            🚆
                        </div>

                        <h2>No Trains Found</h2>

                        <p>
                            No trains are available for{" "}
                            <strong>
                                {from} → {to}
                            </strong>{" "}
                            on {date}.
                        </p>

                        <button onClick={() => navigate("/")}>
                            Search Again
                        </button>
                    </div>
                )}

                {!loading && !error && trains.length > 0 && (
                    <div className="train-list">

                        {trains.map((train) => {

                            const classes = [
                                {
                                    name: "SL",
                                    description: "Sleeper Class",
                                    price: 250,
                                    seats: train.schedule.available_sl
                                },
                                {
                                    name: "3A",
                                    description: "AC 3 Tier",
                                    price: 650,
                                    seats: train.schedule.available_3a
                                },
                                {
                                    name: "2A",
                                    description: "AC 2 Tier",
                                    price: 950,
                                    seats: train.schedule.available_2a
                                }
                            ];

                            return (
                                <div
                                    className="train-card"
                                    key={train.id}
                                >

                                    <div className="train-info">

                                        <div>
                                            <h2>
                                                🚆 {train.train_name}
                                            </h2>

                                            <p>
                                                Train No:{" "}
                                                {train.train_number}
                                            </p>
                                        </div>

                                        <div className="route">

                                            <div>
                                                <strong>
                                                    {train.departure_time}
                                                </strong>

                                                <span>
                                                    {train.source}
                                                </span>
                                            </div>

                                            <div className="route-line">
                                                <span>
                                                    ─────────→
                                                </span>
                                            </div>

                                            <div>
                                                <strong>
                                                    {train.arrival_time}
                                                </strong>

                                                <span>
                                                    {train.destination}
                                                </span>
                                            </div>

                                        </div>

                                    </div>

                                    <div className="class-section">

                                        <h3 className="class-title">
                                            Select Class
                                        </h3>

                                        <div className="class-grid">

                                            {classes.map((item) => {

                                                const lowSeats =
                                                    item.seats <= 10;

                                                const noSeats =
                                                    item.seats <= 0;

                                                return (
                                                    <div
                                                        className="class-card"
                                                        key={item.name}
                                                    >

                                                        <div className="class-name">
                                                            {item.name}
                                                        </div>

                                                        <div className="class-description">
                                                            {item.description}
                                                        </div>

                                                        <div className="class-price">
                                                            ₹{item.price}
                                                        </div>

                                                        <div
                                                            className={
                                                                lowSeats
                                                                    ? "seat-count low"
                                                                    : "seat-count"
                                                            }
                                                        >
                                                            🪑{" "}
                                                            {item.seats}{" "}
                                                            seats available
                                                        </div>

                                                        {lowSeats &&
                                                            !noSeats && (
                                                                <div className="low-seat">
                                                                    Few seats left
                                                                </div>
                                                            )}

                                                        <button
                                                            className="select-class-btn"
                                                            disabled={noSeats}
                                                            onClick={() =>
                                                                handleSelect(
                                                                    train,
                                                                    item.name,
                                                                    item.price
                                                                )
                                                            }
                                                        >
                                                            {noSeats
                                                                ? "Sold Out"
                                                                : "Select"}
                                                        </button>

                                                    </div>
                                                );
                                            })}

                                        </div>

                                    </div>

                                </div>
                            );
                        })}

                    </div>
                )}

            </main>
        </>
    );
}

export default SearchResults;