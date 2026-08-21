import { useState } from "react";
import axios from "axios";
import API_URL from "../api";
import { useNavigate } from "react-router-dom";
import "./Register.css";

function CompanyRegister() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        companyName: "",
        email: "",
        department: "",
        minCgpa: "",
        role: "",
        packageAmount: "",
        location: "",      // NEW FIELD
        driveDate: ""       // NEW FIELD
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const companyData = {
            companyName: formData.companyName,
            email: formData.email,
            department: formData.department,
            minCgpa: parseFloat(formData.minCgpa),
            role: formData.role,
            packageAmount: parseFloat(formData.packageAmount),
            location: formData.location,        // NEW FIELD
            driveDate: formData.driveDate       // NEW FIELD (YYYY-MM-DD format)
        };

        axios.post(`${API_URL}/companies`, companyData)
            .then((response) => {
                console.log("COMPANY REGISTERED:", response.data);
                alert("Company Registered Successfully!");
                navigate("/companies");
            })
            .catch((error) => {
                console.log("COMPANY REGISTRATION ERROR:", error);
                const message =
                    error.response?.data?.message ||
                    error.response?.data ||
                    "Company Registration Failed!";
                alert(message);
            });
    };

    return (
        <div className="register-container">

            <form className="register-form" onSubmit={handleSubmit}>

                <h2>🏢 Company Registration</h2>

                <input
                    type="text"
                    name="companyName"
                    placeholder="Company Name"
                    value={formData.companyName}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Company Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="department"
                    placeholder="Department (CSE, EIE, ECE or ALL)"
                    value={formData.department}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    step="0.01"
                    name="minCgpa"
                    placeholder="Minimum CGPA"
                    value={formData.minCgpa}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="role"
                    placeholder="Job Role"
                    value={formData.role}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    step="0.01"
                    name="packageAmount"
                    placeholder="Package (LPA)"
                    value={formData.packageAmount}
                    onChange={handleChange}
                    required
                />

                {/* NEW LOCATION FIELD */}
                <input
                    type="text"
                    name="location"
                    placeholder="Location (e.g. Bangalore, Chennai)"
                    value={formData.location}
                    onChange={handleChange}
                    required
                />

                {/* NEW DRIVE DATE FIELD */}
                <input
                    type="date"
                    name="driveDate"
                    placeholder="Drive Date"
                    value={formData.driveDate}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Register Company
                </button>

                <p className="register-link">
                    Are you a student?{" "}
                    <span onClick={() => navigate("/register")}>
                        Register as Student
                    </span>
                </p>

            </form>

        </div>
    );
}

export default CompanyRegister;