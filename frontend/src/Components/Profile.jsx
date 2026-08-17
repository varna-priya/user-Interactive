import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import API_URL from "../api";
import "./Profile.css";

function Profile() {

    const location = useLocation();
    const navigate = useNavigate();

    const student = location.state;

    const [editMode, setEditMode] = useState(false);

    const [name, setName] = useState(student.name);
    const [email, setEmail] = useState(student.email);
    const [department, setDepartment] = useState(student.department);
    const [cgpa, setCgpa] = useState(student.cgpa);


    function goBack() {
        navigate("/dashboard", {
            state: student
        });
    }


    function updateProfile() {

        const updatedStudent = {

            name: name,
            email: email,
            department: department,
            cgpa: Number(cgpa)

        };

        axios.put(
             `${API_URL}/students/${student.id}`,
            updatedStudent
        )
            .then((response) => {

                console.log("PROFILE UPDATED:", response.data);

                alert("Profile Updated Successfully");

                navigate("/profile", {
                    state: response.data
                });

            })
            .catch((error) => {

                console.log("PROFILE UPDATE ERROR:", error);

                alert("Profile Update Failed");

            });
    }


    return (

        <div className="profile-page">

            {/* Header */}

            <header className="profile-header">

                <div className="profile-title">
                    🎓 Placement Portal
                </div>

                <button
                    className="back-dashboard-btn"
                    onClick={goBack}
                >
                    ← Dashboard
                </button>

            </header>


            {/* Main */}

            <main className="profile-container">

                <div className="profile-card">

                    {/* Profile Heading */}

                    <div className="profile-heading">

                        <div className="profile-icon">
                            👤
                        </div>

                        <div>
                            <h1>My Profile</h1>

                            <p>
                                View and manage your personal information
                            </p>
                        </div>

                    </div>


                    {/* Profile Information */}

                    <div className="profile-details">


                        {/* ID */}

                        <div className="profile-field">

                            <label>
                                Student ID
                            </label>

                            <div className="profile-value">
                                {student.id}
                            </div>

                        </div>


                        {/* Name */}

                        <div className="profile-field">

                            <label>
                                Name
                            </label>

                            {editMode ? (

                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) =>
                                        setName(e.target.value)
                                    }
                                />

                            ) : (

                                <div className="profile-value">
                                    {student.name}
                                </div>

                            )}

                        </div>


                        {/* Email */}

                        <div className="profile-field">

                            <label>
                                Email
                            </label>

                            {editMode ? (

                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }
                                />

                            ) : (

                                <div className="profile-value">
                                    {student.email}
                                </div>

                            )}

                        </div>


                        {/* Department */}

                        <div className="profile-field">

                            <label>
                                Department
                            </label>

                            {editMode ? (

                                <input
                                    type="text"
                                    value={department}
                                    onChange={(e) =>
                                        setDepartment(e.target.value)
                                    }
                                />

                            ) : (

                                <div className="profile-value">
                                    {student.department}
                                </div>

                            )}

                        </div>


                        {/* CGPA */}

                        <div className="profile-field">

                            <label>
                                CGPA
                            </label>

                            {editMode ? (

                                <input
                                    type="number"
                                    step="0.01"
                                    value={cgpa}
                                    onChange={(e) =>
                                        setCgpa(e.target.value)
                                    }
                                />

                            ) : (

                                <div className="profile-value">
                                    {student.cgpa}
                                </div>

                            )}

                        </div>

                    </div>


                    {/* Buttons */}

                    <div className="profile-actions">

                        {!editMode ? (

                            <button
                                className="edit-btn"
                                onClick={() => setEditMode(true)}
                            >
                                ✏️ Edit Profile
                            </button>

                        ) : (

                            <button
                                className="save-btn"
                                onClick={updateProfile}
                            >
                                💾 Save Profile
                            </button>

                        )}

                        {editMode && (

                            <button
                                className="cancel-btn"
                                onClick={() => setEditMode(false)}
                            >
                                Cancel
                            </button>

                        )}

                    </div>

                </div>

            </main>

        </div>
    );
}

export default Profile;