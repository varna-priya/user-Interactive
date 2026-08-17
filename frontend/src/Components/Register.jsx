import { useState } from "react";
import axios from "axios";
import API_URL from "../api";
import { useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        department: "",
        cgpa: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        axios.post(`${API_URL}/students`, formData)
            .then((response) => {
                console.log("STUDENT REGISTERED:", response.data);
                alert("Student Registered Successfully!");
                navigate("/student-login");
            })
            .catch((error) => {
                console.log("REGISTRATION ERROR:", error);

                const message =
                    error.response?.data?.message ||
                    error.response?.data ||
                    "Registration Failed!";

                alert(message);
            });
    };

    return (
        <div className="register-container">

            <form className="register-form" onSubmit={handleSubmit}>

                <h2>👨‍🎓 Student Registration</h2>

                <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="College Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Create Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="department"
                    placeholder="Department (e.g., CSE, EIE)"
                    value={formData.department}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    step="0.01"
                    name="cgpa"
                    placeholder="CGPA (e.g., 8.5)"
                    value={formData.cgpa}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Register as Student
                </button>

                <p className="register-link">
                    Are you a company?{" "}
                    <span onClick={() => navigate("/company-register")}>
                        Register as Company
                    </span>
                </p>

                <p className="login-link">
                    Already have an account?{" "}
                    <span onClick={() => navigate("/student-login")}>
                        Login
                    </span>
                </p>

            </form>

        </div>
    );
}

export default Register;