import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function PassengerDetails() {
    const location = useLocation();
    const navigate = useNavigate();

    const {
        train,
        selectedClass,
        journeyDate
    } = location.state || {};

    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [gender, setGender] = useState("");
    const [seatPreference, setSeatPreference] = useState("");

    const [errors, setErrors] = useState({});

    function validateForm() {
        const newErrors = {};

        // Name validation
        if (!name.trim()) {
            newErrors.name = "Passenger name is required";
        } else if (name.trim().length < 3) {
            newErrors.name = "Name must contain at least 3 characters";
        }

        // Age validation
        if (!age) {
            newErrors.age = "Age is required";
        } else if (Number(age) < 5 || Number(age) > 120) {
            newErrors.age = "Age must be between 5 and 120";
        }

        // Gender validation
        if (!gender) {
            newErrors.gender = "Please select gender";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        navigate("/confirmation", {
            state: {
                train,
                selectedClass,
                journeyDate,
                passenger: {
                    name: name.trim(),
                    age: Number(age),
                    gender,
                    seatPreference
                }
            }
        });
    }

    if (!train || !selectedClass) {
        return (
            <>
                <Navbar />

                <main className="passenger-page">

                    <div className="passenger-card">

                        <h1>No Train Selected</h1>

                        <p>
                            Please select a train before entering
                            passenger details.
                        </p>

                        <button
                            onClick={() => navigate("/")}
                            className="confirm-btn"
                        >
                            Go Home
                        </button>

                    </div>

                </main>
            </>
        );
    }

    return (
        <>
            <Navbar />

            <main className="passenger-page">

                <div className="passenger-container">

                    {/* SELECTED TRAIN */}

                    <div className="selected-train">

                        <h2>
                            🚆 {train.name}
                        </h2>

                        <p>
                            Train No: {train.number}
                        </p>

                        <div className="selected-route">

                            <div>
                                <strong>
                                    {train.departure}
                                </strong>

                                <span>
                                    {train.from}
                                </span>
                            </div>

                            <div>
                                →
                            </div>

                            <div>
                                <strong>
                                    {train.arrival}
                                </strong>

                                <span>
                                    {train.to}
                                </span>
                            </div>

                        </div>

                        <hr />

                        <p>
                            📅 Journey Date:
                            <strong> {journeyDate}</strong>
                        </p>

                        <p>
                            💺 Class:
                            <strong> {selectedClass.name}</strong>
                        </p>

                        <p>
                            💰 Fare:
                            <strong> ₹{selectedClass.price}</strong>
                        </p>

                    </div>


                    {/* PASSENGER FORM */}

                    <div className="passenger-card">

                        <h1>Passenger Details</h1>

                        <p>
                            Enter passenger information
                        </p>

                        <form onSubmit={handleSubmit}>

                            {/* NAME */}

                            <label>
                                Passenger Name *
                            </label>

                            <input
                                type="text"
                                placeholder="Enter full name"
                                value={name}
                                onChange={(e) => {
                                    setName(e.target.value);

                                    setErrors({
                                        ...errors,
                                        name: ""
                                    });
                                }}
                            />

                            {errors.name && (
                                <span className="form-error">
                                    {errors.name}
                                </span>
                            )}


                            {/* AGE */}

                            <label>
                                Age *
                            </label>

                            <input
                                type="number"
                                placeholder="Enter age"
                                min="5"
                                max="120"
                                value={age}
                                onChange={(e) => {
                                    setAge(e.target.value);

                                    setErrors({
                                        ...errors,
                                        age: ""
                                    });
                                }}
                            />

                            {errors.age && (
                                <span className="form-error">
                                    {errors.age}
                                </span>
                            )}


                            {/* GENDER */}

                            <label>
                                Gender *
                            </label>

                            <select
                                value={gender}
                                onChange={(e) => {
                                    setGender(e.target.value);

                                    setErrors({
                                        ...errors,
                                        gender: ""
                                    });
                                }}
                            >

                                <option value="">
                                    Select Gender
                                </option>

                                <option value="Male">
                                    Male
                                </option>

                                <option value="Female">
                                    Female
                                </option>

                                <option value="Other">
                                    Other
                                </option>

                            </select>

                            {errors.gender && (
                                <span className="form-error">
                                    {errors.gender}
                                </span>
                            )}


                            {/* SEAT PREFERENCE */}

                            <label>
                                Seat Preference
                            </label>

                            <select
                                value={seatPreference}
                                onChange={(e) =>
                                    setSeatPreference(e.target.value)
                                }
                            >

                                <option value="">
                                    No Preference
                                </option>

                                <option value="Lower">
                                    Lower
                                </option>

                                <option value="Middle">
                                    Middle
                                </option>

                                <option value="Upper">
                                    Upper
                                </option>

                                <option value="Side Lower">
                                    Side Lower
                                </option>

                                <option value="Side Upper">
                                    Side Upper
                                </option>

                            </select>


                            {/* SUBMIT */}

                            <button
                                type="submit"
                                className="confirm-btn"
                            >
                                Continue Booking →
                            </button>

                        </form>

                    </div>

                </div>

            </main>
        </>
    );
}

export default PassengerDetails;