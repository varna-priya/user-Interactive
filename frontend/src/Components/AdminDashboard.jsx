import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AdminDashboard.css";

function AdminDashboard() {

    const navigate = useNavigate();

    const [totalStudents, setTotalStudents] = useState(0);
    const [totalCompanies, setTotalCompanies] = useState(0);
    const [totalApplications, setTotalApplications] = useState(0);

    const [selected, setSelected] = useState(0);
    const [rejected, setRejected] = useState(0);
    const [applied, setApplied] = useState(0);


    useEffect(() => {

        axios.get("http://localhost:8080/students/count")
            .then((response) => {
                setTotalStudents(response.data);
            })
            .catch((error) => {
                console.log("STUDENT COUNT ERROR:", error);
            });


        axios.get("http://localhost:8080/companies/count")
            .then((response) => {
                setTotalCompanies(response.data);
            })
            .catch((error) => {
                console.log("COMPANY COUNT ERROR:", error);
            });


        axios.get("http://localhost:8080/applications")
            .then((response) => {
                setTotalApplications(response.data.length);
            })
            .catch((error) => {
                console.log("APPLICATION ERROR:", error);
            });


        axios.get("http://localhost:8080/applications/status/Selected")
            .then((response) => {
                setSelected(response.data.length);
            })
            .catch((error) => {
                console.log("SELECTED ERROR:", error);
            });


        axios.get("http://localhost:8080/applications/status/Rejected")
            .then((response) => {
                setRejected(response.data.length);
            })
            .catch((error) => {
                console.log("REJECTED ERROR:", error);
            });


        axios.get("http://localhost:8080/applications/status/Applied")
            .then((response) => {
                setApplied(response.data.length);
            })
            .catch((error) => {
                console.log("APPLIED ERROR:", error);
            });

    }, []);


    function handleLogout() {
        navigate("/");
    }


    return (

        <div className="admin-dashboard-page">

            {/* HEADER */}

            <header className="admin-dashboard-header">

                <div className="admin-dashboard-title">
                    🎓 Placement Portal
                </div>

                <div className="admin-label">
                    Admin
                </div>

            </header>


            {/* MAIN */}

            <main className="admin-dashboard-container">

                <div className="admin-dashboard-heading">

                    <h1>
                        Admin Dashboard 📊
                    </h1>

                    <p>
                        Placement Overview
                    </p>

                </div>


                {/* STATISTICS */}

                <div className="stats-grid">

                    <div className="stat-card">

                        <div className="stat-icon">
                            👨‍🎓
                        </div>

                        <div>
                            <p>Total Students</p>
                            <h2>{totalStudents}</h2>
                        </div>

                    </div>


                    <div className="stat-card">

                        <div className="stat-icon">
                            🏢
                        </div>

                        <div>
                            <p>Total Companies</p>
                            <h2>{totalCompanies}</h2>
                        </div>

                    </div>


                    <div className="stat-card">

                        <div className="stat-icon">
                            📝
                        </div>

                        <div>
                            <p>Total Applications</p>
                            <h2>{totalApplications}</h2>
                        </div>

                    </div>


                    <div className="stat-card">

                        <div className="stat-icon">
                            ⏳
                        </div>

                        <div>
                            <p>Applied</p>
                            <h2>{applied}</h2>
                        </div>

                    </div>


                    <div className="stat-card">

                        <div className="stat-icon">
                            ❌
                        </div>

                        <div>
                            <p>Rejected</p>
                            <h2>{rejected}</h2>
                        </div>

                    </div>


                    <div className="stat-card">

                        <div className="stat-icon">
                            ✅
                        </div>

                        <div>
                            <p>Selected</p>
                            <h2>{selected}</h2>
                        </div>

                    </div>

                </div>


                {/* ADMIN ACTIONS */}

                <div className="admin-actions">

                    <h2>
                        Management
                    </h2>

                    <div className="action-grid">

                        <button
                            onClick={() =>
                                navigate("/admin-applications")
                            }
                        >
                            📋
                            <span>
                                View Applications
                            </span>
                        </button>


                        <button
                            onClick={() =>
                                navigate("/admin-students")
                            }
                        >
                            👨‍🎓
                            <span>
                                View Students
                            </span>
                        </button>


                        <button
                            onClick={() =>
                                navigate("/admin-companies")
                            }
                        >
                            🏢
                            <span>
                                View Companies
                            </span>
                        </button>

                    </div>

                </div>


                {/* LOGOUT */}

                <button
                    className="admin-logout-btn"
                    onClick={handleLogout}
                >
                    🚪 Logout
                </button>

            </main>

        </div>
    );
}

export default AdminDashboard;