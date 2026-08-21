import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import API_URL from "../api";
import "./AdminDashboard.css";

function AdminDashboard() {

    const navigate = useNavigate();

    const [totalStudents, setTotalStudents] = useState(0);
    const [totalCompanies, setTotalCompanies] = useState(0);
    const [totalApplications, setTotalApplications] = useState(0);

    const [selected, setSelected] = useState(0);
    const [rejected, setRejected] = useState(0);
    const [applied, setApplied] = useState(0);

    // Modal State for Extracting Email / CSV
    const [showModal, setShowModal] = useState(false);
    const [companyId, setCompanyId] = useState("");
    const [loading, setLoading] = useState(false);
    const [downloadingCsv, setDownloadingCsv] = useState(false);


    useEffect(() => {

        axios.get(`${API_URL}/students/count`)
            .then((response) => {
                setTotalStudents(response.data);
            })
            .catch((error) => {
                console.log("STUDENT COUNT ERROR:", error);
            });


        axios.get(`${API_URL}/companies/count`)
            .then((response) => {
                setTotalCompanies(response.data);
            })
            .catch((error) => {
                console.log("COMPANY COUNT ERROR:", error);
            });


        axios.get(`${API_URL}/applications`)
            .then((response) => {
                setTotalApplications(response.data.length);
            })
            .catch((error) => {
                console.log("APPLICATION ERROR:", error);
            });


        axios.get(`${API_URL}/applications/status/Selected`)
            .then((response) => {
                setSelected(response.data.length);
            })
            .catch((error) => {
                console.log("SELECTED ERROR:", error);
            });


        axios.get(`${API_URL}/applications/status/Rejected`)
            .then((response) => {
                setRejected(response.data.length);
            })
            .catch((error) => {
                console.log("REJECTED ERROR:", error);
            });


        axios.get(`${API_URL}/applications/status/Applied`)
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

    // Function to Trigger Mail Extraction API
    const handleExtractMail = async () => {
        if (!companyId) {
            alert("Please enter a valid Company ID!");
            return;
        }

        setLoading(true);
        try {
            const response = await axios.post(`${API_URL}/applications/extract/${companyId}`);
            alert(`Success: ${response.data}`);
            setShowModal(false);
            setCompanyId("");
        } catch (error) {
            console.error("EXTRACT ERROR:", error);
            const errorMsg = error.response?.data || "Failed to send email!";
            alert(`Error: ${errorMsg}`);
        } finally {
            setLoading(false);
        }
    };

    // NEW FUNCTION: Download Applicants CSV
    const handleDownloadCSV = async () => {
        if (!companyId) {
            alert("Please enter a valid Company ID!");
            return;
        }

        setDownloadingCsv(true);
        try {
            const response = await axios({
                url: `${API_URL}/applications/export-csv/${companyId}`,
                method: 'GET',
                responseType: 'blob' // Required for file download
            });

            const blob = new Blob([response.data], { type: 'text/csv' });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `Company_${companyId}_Applied_Candidates.csv`);
            document.body.appendChild(link);
            link.click();
            link.remove();

            alert("CSV Downloaded Successfully!");
            setShowModal(false);
            setCompanyId("");
        } catch (error) {
            console.error("CSV ERROR:", error);
            alert("Failed to download CSV file!");
        } finally {
            setDownloadingCsv(false);
        }
    };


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

                        {/* EXTRACT TO COMPANY BUTTON */}
                        <button
                            onClick={() => setShowModal(true)}
                            style={{ border: "2px solid #2563eb" }}
                        >
                            📩
                            <span>
                                Extract / Export Data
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


            {/* EXTRACT MAIL & CSV MODAL POPUP */}
            {showModal && (
                <div style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    backgroundColor: "rgba(0, 0, 0, 0.75)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    zIndex: 1000
                }}>
                    <div style={{
                        background: "#1e293b",
                        padding: "30px",
                        borderRadius: "16px",
                        width: "420px",
                        color: "#ffffff",
                        boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
                        border: "1px solid #334155"
                    }}>
                        <h2 style={{ marginTop: 0, fontSize: "20px", color: "#f8fafc" }}>
                            📩 Extract Data / Send Mail
                        </h2>
                        <p style={{ color: "#94a3b8", fontSize: "14px", marginBottom: "20px" }}>
                            Enter Company ID to export applicant details:
                        </p>

                        <input
                            type="number"
                            placeholder="Enter Company ID (e.g., 8)"
                            value={companyId}
                            onChange={(e) => setCompanyId(e.target.value)}
                            style={{
                                width: "100%",
                                padding: "12px",
                                borderRadius: "8px",
                                border: "1px solid #334155",
                                background: "#0f172a",
                                color: "#ffffff",
                                fontSize: "15px",
                                outline: "none",
                                boxSizing: "border-box",
                                marginBottom: "20px"
                            }}
                        />

                        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>

                            {/* Send Email Button */}
                            <button
                                onClick={handleExtractMail}
                                disabled={loading || downloadingCsv}
                                style={{
                                    width: "100%",
                                    padding: "12px",
                                    backgroundColor: "#2563eb",
                                    color: "#fff",
                                    border: "none",
                                    borderRadius: "8px",
                                    fontWeight: "bold",
                                    cursor: "pointer"
                                }}
                            >
                                {loading ? "Sending Mail..." : "📧 Send Mail to HR (With PDFs)"}
                            </button>

                            {/* Download CSV Button */}
                            <button
                                onClick={handleDownloadCSV}
                                disabled={loading || downloadingCsv}
                                style={{
                                    width: "100%",
                                    padding: "12px",
                                    backgroundColor: "#16a34a",
                                    color: "#fff",
                                    border: "none",
                                    borderRadius: "8px",
                                    fontWeight: "bold",
                                    cursor: "pointer"
                                }}
                            >
                                {downloadingCsv ? "Downloading..." : "📊 Download CSV (Excel File)"}
                            </button>

                            {/* Cancel Button */}
                            <button
                                onClick={() => {
                                    setShowModal(false);
                                    setCompanyId("");
                                }}
                                style={{
                                    width: "100%",
                                    padding: "10px",
                                    backgroundColor: "#dc2626",
                                    color: "#fff",
                                    border: "none",
                                    borderRadius: "8px",
                                    fontWeight: "bold",
                                    cursor: "pointer",
                                    marginTop: "5px"
                                }}
                            >
                                Cancel
                            </button>

                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}

export default AdminDashboard;