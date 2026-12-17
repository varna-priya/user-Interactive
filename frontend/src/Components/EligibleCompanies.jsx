import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import API_URL from "../api";
import "./EligibleCompanies.css";

function EligibleCompanies() {
    const [companies, setCompanies] = useState([]);
    const [applications, setApplications] = useState([]);

    // ATS Modal States
    const [selectedCompany, setSelectedCompany] = useState(null);
    const [resumeFile, setResumeFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [atsResult, setAtsResult] = useState(null);
    const [submissionError, setSubmissionError] = useState("");

    const location = useLocation();
    const navigate = useNavigate();
    const student = location.state || {};

    useEffect(() => {
        if (!student.id) return;

        // GET ELIGIBLE COMPANIES
        axios.get(`${API_URL}/companies/eligibleStudent/${student.id}`)
            .then((response) => setCompanies(response.data))
            .catch((error) => console.log("COMPANY ERROR:", error));

        // GET STUDENT APPLICATIONS
        axios.get(`${API_URL}/applications/student/${student.id}`)
            .then((response) => setApplications(response.data))
            .catch((error) => console.log("APPLICATION ERROR:", error));
    }, [student.id]);

    // CHECK WHETHER COMPANY IS ALREADY APPLIED
    function isAlreadyApplied(companyId) {
        return applications.some(
            (application) => application.company && application.company.id === companyId
        );
    }

    // Open Modal when Apply is clicked
    function openApplyModal(company) {
        if (isAlreadyApplied(company.id)) {
            alert("You have already applied to this company.");
            return;
        }
        setSelectedCompany(company);
        setResumeFile(null);
        setAtsResult(null);
        setSubmissionError("");
    }

    // Close Modal
    function closeModal() {
        setSelectedCompany(null);
        setResumeFile(null);
        setAtsResult(null);
        setSubmissionError("");
    }

    // Submit Application with ATS evaluation
    function handleApplyWithAts(e) {
        e.preventDefault();
        if (loading || (atsResult && atsResult.submitted !== false)) return;
        if (!resumeFile) {
            alert("Please upload your resume PDF!");
            return;
        }

        const formData = new FormData();
        formData.append("file", resumeFile);

        setLoading(true);
        setAtsResult(null);
        setSubmissionError("");

        axios.post(`${API_URL}/applications/${student.id}/${selectedCompany.id}/applyWithAts`, formData)
            .then((response) => {
                const data = response.data;
                setAtsResult(data);

                if (data.submitted === true) {
                    setApplications((prev) => [
                        ...prev,
                        { company: { id: selectedCompany.id }, status: "Applied" }
                    ]);
                }
            })
            .catch((error) => {
                const data = error.response?.data;
                if (data?.submitted === false) {
                    setSubmissionError(`Application was not submitted. ${data.message || "Please try again."}`);
                    return;
                }
                const isPlainText = error.response?.headers?.["content-type"]?.startsWith("text/plain");
                setSubmissionError(
                    (isPlainText && typeof data === "string" ? data : data?.message)
                    || "Submission could not be confirmed. Check My Applications before trying again."
                );
            })
            .finally(() => setLoading(false));
    }

    function goBack() {
        navigate("/dashboard", { state: student });
    }

    return (
        <div className="eligible-page">
            {/* HEADER */}
            <header className="eligible-header">
                <div className="eligible-title">🎓 Placement Portal</div>
                <button className="back-dashboard-btn" onClick={goBack}>← Dashboard</button>
            </header>

            {/* MAIN */}
            <main className="eligible-container">
                {/* WELCOME */}
                <div className="eligible-welcome">
                    <h1>Eligible Companies 🏢</h1>
                    <p>Welcome {student.name} 👋</p>
                </div>

                {/* STUDENT DETAILS */}
                <div className="student-summary">
                    <div>
                        <span>Department</span>
                        <strong>{student.department}</strong>
                    </div>
                    <div>
                        <span>CGPA</span>
                        <strong>{student.cgpa}</strong>
                    </div>
                </div>

                {/* COMPANY SECTION */}
                <section className="companies-section">
                    <div className="section-heading">
                        <h2>Companies You Are Eligible For</h2>
                        <p>Based on your department and CGPA</p>
                    </div>

                    {companies.length === 0 ? (
                        <div className="no-companies">
                            <div>🔍</div>
                            <h3>No Eligible Companies</h3>
                            <p>Currently there are no companies matching your eligibility criteria.</p>
                        </div>
                    ) : (
                        <div className="company-grid">
                            {companies.map((company) => {
                                const alreadyApplied = isAlreadyApplied(company.id);

                                return (
                                    <div className="company-card" key={company.id}>
                                        <div className="company-top">
                                            <div className="company-icon">🏢</div>
                                            <span className="eligible-badge">✓ Eligible</span>
                                        </div>

                                        <h3>{company.companyName}</h3>

                                        <div className="company-details">
                                            <div>
                                                <span>Role</span>
                                                <strong>{company.role || "N/A"}</strong>
                                            </div>
                                            <div>
                                                <span>Package</span>
                                                <strong>
                                                    {company.packageAmount ? `${company.packageAmount} LPA` : "N/A"}
                                                </strong>
                                            </div>
                                            <div>
                                                <span>Department</span>
                                                <strong>{company.department}</strong>
                                            </div>
                                            <div>
                                                <span>Minimum CGPA</span>
                                                <strong>{company.minCgpa}</strong>
                                            </div>
                                        </div>

                                        {alreadyApplied ? (
                                            <button className="apply-btn already-applied-btn" disabled>
                                                ✓ Already Applied
                                            </button>
                                        ) : (
                                            <button className="apply-btn" onClick={() => openApplyModal(company)}>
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

            {/* ATS APPLY MODAL POPUP */}
            {selectedCompany && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h2>Apply for {selectedCompany.companyName}</h2>
                            <button className="close-btn" onClick={closeModal} disabled={loading} aria-label="Close">✖</button>
                        </div>

                        <p className="modal-subtitle">
                            Role: <strong>{selectedCompany.role || "Software Developer"}</strong>
                        </p>

                        <form onSubmit={handleApplyWithAts} className="ats-form">
                            <label>Upload Resume (PDF):</label>
                            <input
                                type="file"
                                accept=".pdf"
                                onChange={(e) => setResumeFile(e.target.files[0])}
                                    disabled={loading}
                                required
                            />

                            <button type="submit" className="scan-apply-btn" disabled={loading || (atsResult !== null && atsResult.submitted !== false)}>
                                {loading ? "Scanning ATS & Applying..." : "🚀 Scan Resume & Apply"}
                            </button>
                        </form>

                        {submissionError && (
                            <div className="low-score-warning" role="alert">{submissionError}</div>
                        )}

                        {atsResult && (
                            <div className="ats-modal-result" role="status">
                                <h3>ATS Score: {atsResult.score} / 100</h3>
                                {atsResult.feedback && <p>{atsResult.feedback}</p>}

                                {atsResult.submitted === false && (
                                    <div className="low-score-warning">
                                        <p><strong>Application was not submitted.</strong> Review the feedback before trying again.</p>

                                        {atsResult.missingKeywords?.length > 0 && (
                                            <div className="keywords-box">
                                                <strong>Missing Keywords:</strong>
                                                <ul>
                                                    {atsResult.missingKeywords.map((kw, index) => (
                                                        <li key={index}>{kw}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}

                                        {atsResult.suggestions?.length > 0 && (
                                            <div className="suggestions-box">
                                                <strong>Suggestions:</strong>
                                                <ul>
                                                    {atsResult.suggestions.map((sug, index) => (
                                                        <li key={index}>{sug}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {atsResult.submitted === true && (
                                    <div className="high-score-success">
                                        <p>Application submitted to {selectedCompany.companyName}.</p>
                                        <button className="close-modal-done-btn" onClick={closeModal}>Done</button>
                                    </div>
                                )}

                                {typeof atsResult.submitted !== "boolean" && (
                                    <p>Submission could not be confirmed. Check My Applications before trying again.</p>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

export default EligibleCompanies;
