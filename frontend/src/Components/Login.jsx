import { useState } from "react";
import axios from "axios";
import API_URL from "../api";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    function handleLogin() {
        if (email === "") {
            alert("Please enter Email");
            return;
        }

        if (password === "") {
            alert("Please enter Password");
            return;
        }

        // Admin login
        if (email === "admin@gmail.com" && password === "admin123") {
            alert("Welcome Admin");
            navigate("/admin-dashboard");
            return;
        }

        axios.post(`${API_URL}/students/login`, {
            email: email.trim(),
            password: password.trim()
        })
            .then((response) => {
                console.log("Login Success Data:", response.data);

                const studentData = response.data;

                if (studentData && studentData.name) {
                    // Save student data permanently in Local Storage
                    localStorage.setItem("student", JSON.stringify(studentData));

                    alert("Welcome " + studentData.name);

                    navigate("/dashboard", {
                        state: studentData
                    });
                } else {
                    alert("Invalid student data received from server");
                }
            })
            .catch((error) => {
                console.log("Login Error:", error);
                alert("Invalid Email or Password");
            });
    }

    return (
        <div className="login-page">
            <div className="login-card">
                <div className="login-logo">🎓</div>

                <h1>Placement Portal</h1>

                <p className="login-subtitle">
                    Your career journey starts here
                </p>

                <div className="input-group">
                    <label>Email</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                    />
                </div>

                <div className="input-group">
                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                    />
                </div>

                <button className="login-btn" onClick={handleLogin}>
                    Login
                </button>

                <div style={{ marginTop: "15px", textAlign: "center" }}>
                    <p style={{ color: "#aaa", fontSize: "14px" }}>
                        Don't have an account?{" "}
                        <Link to="/register" style={{ color: "#4F46E5", fontWeight: "bold", textDecoration: "underline" }}>
                            Register Here
                        </Link>
                    </p>
                </div>

                <p className="login-footer" style={{ marginTop: "15px" }}>
                    Placement Eligibility Checker
                </p>
            </div>
        </div>
    );
}

export default Login;