import { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "../api";
import "./AdminApplications.css";

function AdminApplications() {

    const [applications, setApplications] = useState([]);


    // Get all applications
    useEffect(() => {

        axios.get(`${API_URL}/applications`)
            .then((response) => {

                console.log("APPLICATIONS:", response.data);

                setApplications(response.data);

            })
            .catch((error) => {

                console.log("APPLICATION ERROR:", error);

            });

    }, []);


    // Update application status
    function updateStatus(applicationId, status) {

        axios.put(
            `${API_URL}/applications/${applicationId}/status?status=${status}`
        )
            .then((response) => {

                console.log("STATUS UPDATED:", response.data);

                setApplications((previousApplications) =>
                    previousApplications.map((application) =>
                        application.id === applicationId
                            ? {
                                ...application,
                                status: status
                            }
                            : application
                    )
                );

            })
            .catch((error) => {

                console.log("STATUS ERROR:", error);

            });
    }


    return (

        <div className="admin-applications-page">

            {/* HEADER */}

            <div className="admin-applications-header">

                <h1>
                    🎓 Placement Portal
                </h1>

                <span>
                    Admin
                </span>

            </div>


            {/* MAIN */}

            <div className="admin-applications-container">

                <div className="admin-applications-heading">

                    <h1>
                        📋 All Applications
                    </h1>

                    <p>
                        Manage student placement applications
                    </p>

                </div>


                {applications.length === 0 ? (

                    <div className="no-applications">
                        No applications found
                    </div>

                ) : (

                    <div className="applications-grid">

                        {applications.map((application) => (

                            <div
                                className="application-card"
                                key={application.id}
                            >

                                {/* TOP */}

                                <div className="application-top">

                                    <div className="student-icon">
                                        👤
                                    </div>

                                    <span className="application-id">
                                        Application #{application.id}
                                    </span>

                                </div>


                                {/* STUDENT */}

                                <h2>
                                    {application.student?.name}
                                </h2>


                                {/* COMPANY */}

                                <p className="company-name">
                                    🏢 {application.company?.companyName}
                                </p>


                                {/* STATUS */}

                                <div className="status-section">

                                    <span>
                                        Status
                                    </span>

                                    <span
                                        className={`status-badge ${application.status.toLowerCase()}`}
                                    >
                                        {application.status}
                                    </span>

                                </div>


                                {/* APPLIED */}

                                {application.status === "Applied" && (

                                    <div className="application-actions">

                                        <button
                                            className="shortlist-btn"
                                            onClick={() =>
                                                updateStatus(
                                                    application.id,
                                                    "Shortlisted"
                                                )
                                            }
                                        >
                                            ⭐ Shortlist
                                        </button>


                                        <button
                                            className="reject-btn"
                                            onClick={() =>
                                                updateStatus(
                                                    application.id,
                                                    "Rejected"
                                                )
                                            }
                                        >
                                            ❌ Reject
                                        </button>


                                        <button
                                            className="select-btn"
                                            onClick={() =>
                                                updateStatus(
                                                    application.id,
                                                    "Selected"
                                                )
                                            }
                                        >
                                            ✅ Select
                                        </button>

                                    </div>

                                )}


                                {/* SHORTLISTED */}

                                {application.status === "Shortlisted" && (

                                    <div className="application-actions">

                                        <button
                                            className="reject-btn"
                                            onClick={() =>
                                                updateStatus(
                                                    application.id,
                                                    "Rejected"
                                                )
                                            }
                                        >
                                            ❌ Reject
                                        </button>


                                        <button
                                            className="select-btn"
                                            onClick={() =>
                                                updateStatus(
                                                    application.id,
                                                    "Selected"
                                                )
                                            }
                                        >
                                            ✅ Select
                                        </button>

                                    </div>

                                )}


                                {/* SELECTED */}

                                {application.status === "Selected" && (

                                    <div className="final-message selected-message">
                                        ✅ Student Selected
                                    </div>

                                )}


                                {/* REJECTED */}

                                {application.status === "Rejected" && (

                                    <div className="final-message rejected-message">
                                        ❌ Application Rejected
                                    </div>

                                )}

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
}

export default AdminApplications;