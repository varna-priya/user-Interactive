import { useState } from "react";
import axios from "axios";
import API_URL from "../api";
import { useNavigate } from "react-router-dom";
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

        axios.post(
            `${API_URL}/students/login`,
            {
                email: email,
                password: password
            }
        )
            .then((response) => {

                console.log("Login Success");
                console.log(response.data);

                alert("Welcome " + response.data.name);

                navigate("/dashboard", {
                    state: response.data
                });

            })
            .catch((error) => {

                console.log("Login Error:", error);

                alert("Invalid Email or Password");

            });
    }


    return (
        <div className="login-page">

            <div className="login-card">

                <div className="login-logo">
                    🎓
                </div>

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
                        onChange={(event) => {
                            setEmail(event.target.value);
                        }}
                    />

                </div>


                <div className="input-group">

                    <label>Password</label>

                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(event) => {
                            setPassword(event.target.value);
                        }}
                    />

                </div>


                <button
                    className="login-btn"
                    onClick={handleLogin}
                >
                    Login
                </button>


                <p className="login-footer">
                    Placement Eligibility Checker
                </p>

            </div>

        </div>
    );
}

export default Login;