import { useLocation, useNavigate } from "react-router-dom";
import API_URL from "../api";
import "./Dashboard.css";

function Dashboard() {

    const location = useLocation();
    const navigate = useNavigate();

    const student = location.state;

    function openProfile() {
        navigate("/profile", {
            state: student
        });
    }

    function openResume() {
        navigate("/resume", {
            state: student
        });
    }

    function viewResume() {
        window.open(
             `${API_URL}/students/${student.id}/resume`,
            "_blank"
        );
    }

    function handleLogout() {
        navigate("/");
    }

    return (
        <div className="dashboard-page">

            {/* Header */}
            <header className="dashboard-header">

                <div className="portal-title">
                    🎓 Placement Portal
                </div>

                <button
                    className="logout-btn"
                    onClick={handleLogout}
                >
                    🚪 Logout
                </button>

            </header>


            {/* Main Content */}
            <main className="dashboard-container">

                {/* Welcome Section */}
                <section className="welcome-section">

                    <h1>
                        Welcome, {student.name} 👋
                    </h1>

                    <p>
                        Track your placement journey from here.
                    </p>

                </section>


                {/* Student Information */}
                <section className="student-info">

                    <div className="info-card">

                        <span>Department</span>

                        <h2>
                            {student.department}
                        </h2>

                    </div>


                    <div className="info-card">

                        <span>CGPA</span>

                        <h2>
                            {student.cgpa}
                        </h2>

                    </div>

                </section>


                {/* Quick Actions */}
                <section className="actions-section">

                    <h2>Quick Actions</h2>


                    <div className="action-grid">

                        {/* Profile */}
                        <button
                            className="action-card"
                            onClick={openProfile}
                        >

                            <div className="action-icon">
                                👤
                            </div>

                            <h3>Profile</h3>

                            <p>
                                View your profile
                            </p>

                        </button>


                        {/* Resume */}
                        <button
                            className="action-card"
                            onClick={openResume}
                        >

                            <div className="action-icon">
                                📄
                            </div>

                            <h3>Upload Resume</h3>

                            <p>
                                Manage your resume
                            </p>

                        </button>


                        {/* Eligible Companies */}
                        <button
                            className="action-card"
                            onClick={() => {
                                navigate("/eligible-companies", {
                                    state: student
                                });
                            }}
                        >

                            <div className="action-icon">
                                🏢
                            </div>

                            <h3>Eligible Companies</h3>

                            <p>
                                Find suitable companies
                            </p>

                        </button>


                        {/* Applications */}
                        <button
                            className="action-card"
                            onClick={() => {
                                navigate("/my-applications", {
                                    state: student
                                });
                            }}
                        >

                            <div className="action-icon">
                                📝
                            </div>

                            <h3>My Applications</h3>

                            <p>
                                Track your applications
                            </p>

                        </button>


                        {/* Settings */}
                        <button
                            className="action-card"
                            onClick={() => {
                                navigate("/settings", {
                                    state: student
                                });
                            }}
                        >

                            <div className="action-icon">
                                ⚙️
                            </div>

                            <h3>Settings</h3>

                            <p>
                                Manage your account
                            </p>

                        </button>

                    </div>

                </section>

            </main>

        </div>
    );
}

export default Dashboard;