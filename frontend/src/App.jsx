import { Routes, Route } from "react-router-dom";

import Login from "./Components/Login";
import Dashboard from "./Components/Dashboard";
import Profile from "./Components/Profile";
import Resume from "./Components/Resume";
import EligibleCompanies from "./Components/EligibleCompanies";
import MyApplications from "./Components/MyApplications";
import AdminApplications from "./Components/AdminApplications";
import Settings from "./Components/Settings";
import AdminDashboard from "./Components/AdminDashboard";
import AdminStudents from "./Components/AdminStudents";
import AdminCompanies from "./Components/AdminCompanies";
import Register from "./Components/Register.jsx";
import CompanyRegister from "./Components/CompanyRegister.jsx";

function App() {
        return (
            <Routes>

                    {/* Login */}
                    <Route path="/" element={<Login />} />

                    {/* Student Login - SAME Login page */}
                    <Route path="/student-login" element={<Login />} />

                    {/* Student Registration */}
                    <Route
                        path="/register"
                        element={<Register />}
                    />

                    {/* Company Registration */}
                    <Route
                        path="/company-register"
                        element={<CompanyRegister />}
                    />

                    {/* Student Dashboard */}
                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/profile"
                        element={<Profile />}
                    />

                    <Route
                        path="/resume"
                        element={<Resume />}
                    />

                    <Route
                        path="/eligible-companies"
                        element={<EligibleCompanies />}
                    />

                    <Route
                        path="/my-applications"
                        element={<MyApplications />}
                    />

                    <Route
                        path="/settings"
                        element={<Settings />}
                    />

                    {/* Admin */}
                    <Route
                        path="/admin-dashboard"
                        element={<AdminDashboard />}
                    />

                    <Route
                        path="/admin-students"
                        element={<AdminStudents />}
                    />

                    <Route
                        path="/admin-companies"
                        element={<AdminCompanies />}
                    />

                    <Route
                        path="/admin-applications"
                        element={<AdminApplications />}
                    />

            </Routes>
        );
}

export default App;