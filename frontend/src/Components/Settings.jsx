import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import API_URL from "../api";
import "./Settings.css";

function Settings() {

    const location = useLocation();
    const navigate = useNavigate();

    const student = location.state;

    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [message, setMessage] = useState("");


    function changePassword() {

        if (newPassword !== confirmPassword) {
            setMessage("New passwords do not match");
            return;
        }

        const passwordData = {
            oldPassword: oldPassword,
            newPassword: newPassword
        };

        axios.put(
            `${API_URL}/students/changePassword/${student.id}`,
            passwordData
        )
            .then((response) => {

                console.log("PASSWORD RESPONSE:", response.data);

                setMessage(response.data);

                setOldPassword("");
                setNewPassword("");
                setConfirmPassword("");

            })
            .catch((error) => {

                console.log("PASSWORD ERROR:", error);

                if (error.response) {
                    setMessage(error.response.data);
                } else {
                    setMessage("Something went wrong");
                }

            });
    }


    function goBack() {

        navigate("/dashboard", {
            state: student
        });
    }


    return (

        <div className="settings-page">

            {/* Header */}

            <header className="settings-header">

                <div className="settings-title">
                    🎓 Placement Portal
                </div>

                <button
                    className="settings-dashboard-btn"
                    onClick={goBack}
                >
                    ← Dashboard
                </button>

            </header>


            {/* Main */}

            <main className="settings-container">

                <div className="settings-heading">

                    <h1>
                        Settings ⚙️
                    </h1>

                    <p>
                        Welcome {student.name} 👋
                    </p>

                </div>


                {/* Settings Card */}

                <div className="settings-card">

                    <div className="settings-card-heading">

                        <div className="settings-icon">
                            🔐
                        </div>

                        <div>
                            <h2>
                                Change Password
                            </h2>

                            <p>
                                Update your account password
                            </p>
                        </div>

                    </div>


                    {/* Form */}

                    <div className="password-form">

                        <div className="input-group">

                            <label>
                                Old Password
                            </label>

                            <input
                                type="password"
                                placeholder="Enter your old password"
                                value={oldPassword}
                                onChange={(e) =>
                                    setOldPassword(e.target.value)
                                }
                            />

                        </div>


                        <div className="input-group">

                            <label>
                                New Password
                            </label>

                            <input
                                type="password"
                                placeholder="Enter your new password"
                                value={newPassword}
                                onChange={(e) =>
                                    setNewPassword(e.target.value)
                                }
                            />

                        </div>


                        <div className="input-group">

                            <label>
                                Confirm New Password
                            </label>

                            <input
                                type="password"
                                placeholder="Confirm your new password"
                                value={confirmPassword}
                                onChange={(e) =>
                                    setConfirmPassword(e.target.value)
                                }
                            />

                        </div>


                        <button
                            className="change-password-btn"
                            onClick={changePassword}
                        >
                            🔒 Change Password
                        </button>


                        {message && (

                            <div className="settings-message">
                                {message}
                            </div>

                        )}

                    </div>

                </div>

            </main>

        </div>
    );
}

export default Settings;