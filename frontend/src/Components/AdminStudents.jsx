import { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "../api";
import "./AdminStudents.css";

function AdminStudents() {
    const [students, setStudents] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        axios.get(`${API_URL}/students`)
            .then((response) => {
                console.log("STUDENTS:", response.data);
                setStudents(response.data);
            })
            .catch((error) => {
                console.log("STUDENTS ERROR:", error);
            });
    }, []);

    // Filter students based on search term
    const filteredStudents = students.filter((student) => {
        const term = searchTerm.toLowerCase();
        return (
            student.name?.toLowerCase().includes(term) ||
            student.email?.toLowerCase().includes(term) ||
            student.department?.toLowerCase().includes(term)
        );
    });

    return (
        <div className="admin-students-page">
            {/* Header */}
            <header className="admin-students-header">
                <h1>🎓 Placement Portal</h1>
                <span>Admin</span>
            </header>

            {/* Main */}
            <main className="admin-students-container">
                <div className="admin-students-heading">
                    <h1>All Students 👨‍🎓</h1>
                    <p>View all registered students</p>
                </div>

                {/* Search Bar */}
                <div className="search-container">
                    <input
                        type="text"
                        placeholder="🔍 Search by name, department, or email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="search-input"
                    />
                </div>

                {filteredStudents.length === 0 ? (
                    <div className="no-students">
                        No matching students found
                    </div>
                ) : (
                    <div className="students-grid">
                        {filteredStudents.map((student) => (
                            <div className="student-card" key={student.id}>
                                <div className="student-card-top">
                                    <div className="student-icon">👤</div>
                                    <span className="student-id">ID: {student.id}</span>
                                </div>

                                <h2>{student.name}</h2>

                                <div className="student-details">
                                    <div className="detail-row">
                                        <span>Email</span>
                                        <strong>{student.email}</strong>
                                    </div>

                                    <div className="detail-row">
                                        <span>Department</span>
                                        <strong>{student.department}</strong>
                                    </div>

                                    <div className="detail-row">
                                        <span>CGPA</span>
                                        <strong>{student.cgpa}</strong>
                                    </div>
                                </div>

                                {/* View Resume Button */}
                                <div className="resume-button-container">
                                    <a
                                        href={`${API_URL}/students/${student.id}/resume`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-view-resume"
                                    >
                                        📄 View Resume
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

export default AdminStudents;