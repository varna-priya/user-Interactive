import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Dashboard.css";

function Dashboard() {
    const location = useLocation();
    const navigate = useNavigate();
    const [student, setStudent] = useState(null);

    useEffect(() => {
        // 1. Check state first
        if (location.state && location.state.name) {
            setStudent(location.state);
            localStorage.setItem("student", JSON.stringify(location.state));
        } else {
            // 2. Fallback to LocalStorage
            const savedStudent = localStorage.getItem("student");
            if (savedStudent && savedStudent !== "undefined") {
                setStudent(JSON.parse(savedStudent));
            }
        }
    }, [location.state]);

    function openProfile() {
        navigate("/profile", { state: student });
    }

    function openResume() {
        navigate("/resume", { state: student });
    }

    function handleLogout() {
        localStorage.removeItem("student");
        navigate("/");
    }

    return (
        <div className="dashboard-page">
            <header className="dashboard-header">
                <div className="portal-title">🎓 Placement Portal</div>
                <button className="logout-btn" onClick={handleLogout}>🚪 Logout</button>
            </header>

            <main className="dashboard-container">
                <section className="welcome-section">
                    <h1>Welcome, {student ? student.name : "Student"} 👋</h1>
                    <p>Track your placement journey from here.</p>
                </section>

                <section className="student-info">
                    <div className="info-card">
                        <span>Department</span>
                        <h2>{student ? student.department : "N/A"}</h2>
                    </div>
                    <div className="info-card">
                        <span>CGPA</span>
                        <h2>{student ? student.cgpa : "N/A"}</h2>
                    </div>
                </section>

                <section className="actions-section">
                    <h2>Quick Actions</h2>
                    <div className="action-grid">
                        <button className="action-card" onClick={openProfile}>
                            <div className="action-icon">👤</div>
                            <h3>Profile</h3>
                            <p>View your profile</p>
                        </button>

                        <button className="action-card" onClick={openResume}>
                            <div className="action-icon">📄</div>
                            <h3>Upload & Check ATS</h3>
                            <p>Analyze score & save resume</p>
                        </button>

                        <button className="action-card" onClick={() => navigate("/eligible-companies", { state: student })}>
                            <div className="action-icon">🏢</div>
                            <h3>Eligible Companies</h3>
                            <p>Find suitable companies</p>
                        </button>

                        <button className="action-card" onClick={() => navigate("/my-applications", { state: student })}>
                            <div className="action-icon">📝</div>
                            <h3>My Applications</h3>
                            <p>Track your applications</p>
                        </button>

                        <button className="action-card" onClick={() => navigate("/settings", { state: student })}>
                            <div className="action-icon">⚙️</div>
                            <h3>Settings</h3>
                            <p>Manage your account</p>
                        </button>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default Dashboard;