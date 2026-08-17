import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import API_URL from "../api";
import "./Resume.css";

function Resume() {

    const [file, setFile] = useState(null);

    const location = useLocation();
    const navigate = useNavigate();

    const student = location.state;


    function handleFileChange(event) {

        const selectedFile = event.target.files[0];

        setFile(selectedFile);
    }


    function handleUpload() {

        if (file === null) {
            alert("Please select a resume");
            return;
        }

        if (!student) {
            alert("Student details not found");
            return;
        }

        const formData = new FormData();

        formData.append("file", file);

        console.log("Student ID:", student.id);
        console.log("File:", file.name);

        axios.post(
             `${API_URL}/students/${student.id}/uploadResume`,
            formData
        )
            .then((response) => {

                console.log("Upload Success");
                console.log(response.data);

                alert("Resume uploaded successfully");

            })
            .catch((error) => {

                console.log("UPLOAD ERROR:", error);
                console.log("STATUS:", error.response?.status);
                console.log("DATA:", error.response?.data);

                alert("Upload failed");
            });
    }


    function viewResume() {

        window.open(
             `${API_URL}/students/${student.id}/resume`,
            "_blank"
        );
    }


    function goBack() {

        navigate("/dashboard", {
            state: student
        });
    }


    return (

        <div className="resume-page">

            {/* Header */}

            <header className="resume-header">

                <div className="resume-title">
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

            <main className="resume-container">

                <div className="resume-card">

                    {/* Heading */}

                    <div className="resume-heading">

                        <div className="resume-icon">
                            📄
                        </div>

                        <div>
                            <h1>Upload Resume</h1>

                            {student && (
                                <p>
                                    Welcome {student.name} 👋
                                </p>
                            )}

                        </div>

                    </div>


                    {/* Upload Area */}

                    <div className="upload-area">

                        <div className="upload-symbol">
                            📤
                        </div>

                        <h2>
                            Upload your Resume
                        </h2>

                        <p>
                            Upload your latest resume in PDF format
                        </p>


                        <input
                            id="resume-file"
                            type="file"
                            accept=".pdf"
                            onChange={handleFileChange}
                        />

                        <label
                            htmlFor="resume-file"
                            className="choose-file-btn"
                        >
                            📁 Choose PDF
                        </label>


                        {/* Selected file */}

                        {file && (

                            <div className="selected-file">

                                <span>
                                    📄
                                </span>

                                <div>
                                    <strong>
                                        {file.name}
                                    </strong>

                                    <p>
                                        PDF selected
                                    </p>
                                </div>

                            </div>

                        )}

                    </div>


                    {/* Buttons */}

                    {file && (

                        <div className="resume-actions">

                            <button
                                className="upload-btn"
                                onClick={handleUpload}
                            >
                                ⬆ Upload Resume
                            </button>


                            <button
                                className="view-btn"
                                onClick={viewResume}
                            >
                                👁 View Resume
                            </button>

                        </div>

                    )}

                </div>

            </main>

        </div>
    );
}

export default Resume;