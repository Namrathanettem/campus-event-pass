
import { useState } from "react";
import "./App.css";

function App() {

    // Form data
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        collegeId: "",
        event: "",
        date: ""
    });

    // Validation errors
    const [errors, setErrors] = useState({});

    // Generated event pass
    const [pass, setPass] = useState(null);


    // Handle input changes
    function handleChange(e) {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    }


    // Validate form
    function validateForm() {

        const newErrors = {};

        if (formData.name.trim() === "") {
            newErrors.name = "Name is required";
        }

        if (formData.email.trim() === "") {
            newErrors.email = "Email is required";
        }
        else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Enter a valid email";
        }

        if (formData.collegeId.trim() === "") {
            newErrors.collegeId = "College ID is required";
        }

        if (formData.event === "") {
            newErrors.event = "Please select an event";
        }

        if (formData.date === "") {
            newErrors.date = "Please select a date";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    }


    // Submit form
    function handleSubmit(e) {

        e.preventDefault();

        // Stop if validation fails
        if (!validateForm()) {
            return;
        }

        // Generate pass
        const generatedPass = {
            ...formData,
            passId:
                "EVT-" +
                Math.floor(10000 + Math.random() * 90000)
        };

        setPass(generatedPass);
    }


    // Reset everything
    function resetForm() {

        setFormData({
            name: "",
            email: "",
            collegeId: "",
            event: "",
            date: ""
        });

        setErrors({});

        setPass(null);
    }


    return (

        <div className="app">

            <div className="container">

                <h1>
                    Campus Event Pass Generator
                </h1>

                <p className="subtitle">
                    Register for an upcoming campus event
                </p>


                {/* Registration Form */}

                {!pass && (

                    <form onSubmit={handleSubmit}>

                        {/* Name */}

                        <label>
                            Full Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={handleChange}
                        />

                        {errors.name && (
                            <p className="error">
                                {errors.name}
                            </p>
                        )}


                        {/* Email */}

                        <label>
                            Email
                        </label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                        />

                        {errors.email && (
                            <p className="error">
                                {errors.email}
                            </p>
                        )}


                        {/* College ID */}

                        <label>
                            College ID
                        </label>

                        <input
                            type="text"
                            name="collegeId"
                            placeholder="Enter your college ID"
                            value={formData.collegeId}
                            onChange={handleChange}
                        />

                        {errors.collegeId && (
                            <p className="error">
                                {errors.collegeId}
                            </p>
                        )}


                        {/* Event */}

                        <label>
                            Select Event
                        </label>

                        <select
                            name="event"
                            value={formData.event}
                            onChange={handleChange}
                        >

                            <option value="">
                                Select an event
                            </option>

                            <option value="Tech Fest 2026">
                                Tech Fest 2026
                            </option>

                            <option value="Cultural Fest 2026">
                                Cultural Fest 2026
                            </option>

                            <option value="Sports Meet 2026">
                                Sports Meet 2026
                            </option>

                        </select>

                        {errors.event && (
                            <p className="error">
                                {errors.event}
                            </p>
                        )}


                        {/* Date */}

                        <label>
                            Event Date
                        </label>

                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                        />

                        {errors.date && (
                            <p className="error">
                                {errors.date}
                            </p>
                        )}


                        {/* Submit */}

                        <button type="submit">
                            Generate Event Pass
                        </button>

                    </form>

                )}


                {/* Generated Pass */}

                {pass && (

                    <div className="pass">

                        <div className="ticket-top">

                            <span>🎟</span>

                            <h2>
                                EVENT PASS
                            </h2>

                        </div>


                        <div className="ticket-body">

                            <h3>
                                {pass.event}
                            </h3>

                            <div className="details">

                                <p>
                                    <strong>Name:</strong>
                                    <br />
                                    {pass.name}
                                </p>

                                <p>
                                    <strong>Email:</strong>
                                    <br />
                                    {pass.email}
                                </p>

                                <p>
                                    <strong>College ID:</strong>
                                    <br />
                                    {pass.collegeId}
                                </p>

                                <p>
                                    <strong>Event Date:</strong>
                                    <br />
                                    {pass.date}
                                </p>

                            </div>


                            <div className="pass-id">

                                PASS ID:
                                <br />

                                <strong>
                                    {pass.passId}
                                </strong>

                            </div>

                        </div>


                        <div className="buttons">

                            <button
                                type="button"
                                onClick={() => setPass(null)}
                            >
                                Edit Details
                            </button>


                            <button
                                type="button"
                                onClick={resetForm}
                            >
                                New Pass
                            </button>

                        </div>

                    </div>

                )}

            </div>

        </div>
    );
}

export default App;