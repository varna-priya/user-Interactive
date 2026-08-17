import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./EligibleCompanies.css";

function EligibleCompanies() {

    const [companies, setCompanies] = useState([]);

    const [applications, setApplications] = useState([]);

    const location = useLocation();
    const navigate = useNavigate();

    const student = location.state || {};


    useEffect(() => {

        if (!student.id) {
            return;
        }


        // GET ELIGIBLE COMPANIES
        axios.get(
            `http://localhost:8080/companies/eligibleStudent/${student.id}`
        )
            .then((response) => {

                console.log("COMPANIES:", response.data);

                setCompanies(response.data);

            })
            .catch((error) => {

                console.log("COMPANY ERROR:", error);

            });


        // GET STUDENT APPLICATIONS
        axios.get(
            `http://localhost:8080/applications/student/${student.id}`
        )
            .then((response) => {

                console.log("MY APPLICATIONS:", response.data);

                setApplications(response.data);

            })
            .catch((error) => {

                console.log("APPLICATION ERROR:", error);

            });

    }, [student.id]);


    // CHECK WHETHER COMPANY IS ALREADY APPLIED
    function isAlreadyApplied(companyId) {

        return applications.some(
            (application) =>
                application.company &&
                application.company.id === companyId
        );
    }


    // APPLY
    function handleApply(companyId) {

        // Frontend safety check
        if (isAlreadyApplied(companyId)) {

            alert("You have already applied to this company.");

            return;
        }


        axios.post(
            `http://localhost:8080/applications/${student.id}/${companyId}`
        )
            .then((response) => {

                console.log(
                    "APPLICATION SUCCESS:",
                    response.data
                );


                // Add newly created application to state
                setApplications((previousApplications) => [

                    ...previousApplications,

                    response.data

                ]);


                alert("Applied Successfully!");

            })
            .catch((error) => {

                console.log(
                    "APPLICATION ERROR:",
                    error
                );


                if (error.response) {

                    alert(
                        error.response.data
                    );

                } else {

                    alert("Something went wrong");

                }

            });
    }


    function goBack() {

        navigate("/dashboard", {
            state: student
        });
    }


    return (

        <div className="eligible-page">


            {/* HEADER */}

            <header className="eligible-header">

                <div className="eligible-title">

                    🎓 Placement Portal

                </div>


                <button
                    className="back-dashboard-btn"
                    onClick={goBack}
                >

                    ← Dashboard

                </button>

            </header>



            {/* MAIN */}

            <main className="eligible-container">


                {/* WELCOME */}

                <div className="eligible-welcome">

                    <h1>
                        Eligible Companies 🏢
                    </h1>

                    <p>
                        Welcome {student.name} 👋
                    </p>

                </div>



                {/* STUDENT DETAILS */}

                <div className="student-summary">

                    <div>

                        <span>
                            Department
                        </span>

                        <strong>
                            {student.department}
                        </strong>

                    </div>


                    <div>

                        <span>
                            CGPA
                        </span>

                        <strong>
                            {student.cgpa}
                        </strong>

                    </div>

                </div>



                {/* COMPANY SECTION */}

                <section className="companies-section">


                    <div className="section-heading">

                        <h2>
                            Companies You Are Eligible For
                        </h2>

                        <p>
                            Based on your department and CGPA
                        </p>

                    </div>



                    {companies.length === 0 ? (

                        <div className="no-companies">

                            <div>
                                🔍
                            </div>

                            <h3>
                                No Eligible Companies
                            </h3>

                            <p>
                                Currently there are no companies
                                matching your eligibility criteria.
                            </p>

                        </div>

                    ) : (

                        <div className="company-grid">


                            {companies.map((company) => {


                                const alreadyApplied =
                                    isAlreadyApplied(company.id);


                                return (

                                    <div
                                        className="company-card"
                                        key={company.id}
                                    >


                                        {/* TOP */}

                                        <div className="company-top">

                                            <div className="company-icon">
                                                🏢
                                            </div>


                                            <span className="eligible-badge">
                                                ✓ Eligible
                                            </span>

                                        </div>



                                        <h3>
                                            {company.companyName}
                                        </h3>



                                        {/* COMPANY DETAILS */}

                                        <div className="company-details">


                                            <div>

                                                <span>
                                                    Role
                                                </span>

                                                <strong>
                                                    {company.role || "N/A"}
                                                </strong>

                                            </div>



                                            <div>

                                                <span>
                                                    Package
                                                </span>

                                                <strong>

                                                    {company.packageAmount
                                                        ? `${company.packageAmount} LPA`
                                                        : "N/A"
                                                    }

                                                </strong>

                                            </div>



                                            <div>

                                                <span>
                                                    Department
                                                </span>

                                                <strong>
                                                    {company.department}
                                                </strong>

                                            </div>



                                            <div>

                                                <span>
                                                    Minimum CGPA
                                                </span>

                                                <strong>
                                                    {company.minCgpa}
                                                </strong>

                                            </div>


                                        </div>



                                        {/* APPLY BUTTON */}

                                        {alreadyApplied ? (

                                            <button
                                                className="apply-btn already-applied-btn"
                                                disabled
                                            >

                                                ✓ Already Applied

                                            </button>

                                        ) : (

                                            <button
                                                className="apply-btn"
                                                onClick={() =>
                                                    handleApply(company.id)
                                                }
                                            >

                                                Apply Now →

                                            </button>

                                        )}


                                    </div>

                                );

                            })}


                        </div>

                    )}


                </section>


            </main>

        </div>
    );
}

export default EligibleCompanies;