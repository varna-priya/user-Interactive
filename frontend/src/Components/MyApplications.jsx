import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import API_URL from "../api";
import "./MyApplications.css";

function MyApplications() {

    const [applications, setApplications] = useState([]);

    const location = useLocation();

    const student = location.state || {};

    useEffect(() => {

        if (!student.id) {
            console.log("Student ID not found");
            return;
        }

        axios.get(
            `${API_URL}/applications/student/${student.id}`
        )
            .then((response) => {

                console.log("APPLICATION DATA:", response.data);

                setApplications(response.data);

            })
            .catch((error) => {

                console.log("APPLICATION ERROR:", error);

            });

    }, [student.id]);


    return (

        <div className="applications-page">

            {/* HEADER */}

            <div className="applications-header">

                <h1>
                    My Applications 📝
                </h1>

                <p>
                    Track your placement applications
                </p>

            </div>


            {/* APPLICATIONS */}

            {applications.length === 0 ? (

                <div className="no-applications">

                    <div className="empty-icon">
                        📄
                    </div>

                    <h2>
                        No Applications Yet
                    </h2>

                    <p>
                        You have not applied to any company.
                    </p>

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

                                <div className="company-icon">
                                    🏢
                                </div>

                                <span
                                    className={`status-badge ${application.status
                                        ? application.status.toLowerCase()
                                        : ""
                                    }`}
                                >
                                    {application.status}
                                </span>

                            </div>


                            {/* COMPANY NAME */}

                            <h2 className="company-name">

                                🏢{" "}

                                {application.company?.companyName ||
                                    "Company"}

                            </h2>


                            {/* DETAILS */}

                            <div className="application-info">

                                <div className="info-row">

                                    <span>
                                        Department
                                    </span>

                                    <strong>
                                        {application.company?.department ||
                                            "N/A"}
                                    </strong>

                                </div>


                                <div className="info-row">

                                    <span>
                                        Minimum CGPA
                                    </span>

                                    <strong>
                                        {application.company?.minCgpa ??
                                            "N/A"}
                                    </strong>

                                </div>


                                <div className="info-row">

                                    <span>
                                        Application Status
                                    </span>

                                    <strong>
                                        {application.status}
                                    </strong>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );
}

export default MyApplications;