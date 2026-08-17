import { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "../api";
import "./AdminCompanies.css";
function AdminCompanies() {

    const [companies, setCompanies] = useState([]);

    useEffect(() => {

        axios.get(`${API_URL}/companies`)
            .then((response) => {

                console.log("COMPANIES:", response.data);

                setCompanies(response.data);

            })
            .catch((error) => {

                console.log("COMPANIES ERROR:", error);

            });

    }, []);


    return (
        <div className="admin-page">

            <h1 className="admin-title">
                🏢 All Companies
            </h1>

            <p className="admin-subtitle">
                Companies registered in the placement portal
            </p>


            {companies.length === 0 ? (

                <p className="empty-message">
                    No companies found
                </p>

            ) : (

                <div className="admin-grid">

                    {companies.map((company) => (

                        <div className="admin-card" key={company.id}>

                            <div className="card-icon">
                                🏢
                            </div>

                            <h2>
                                {company.companyName}
                            </h2>

                            <div className="company-info">

                                <div className="info-row">
                                    <span>ID</span>
                                    <b>{company.id}</b>
                                </div>

                                <div className="info-row">
                                    <span>Department</span>
                                    <b>{company.department}</b>
                                </div>

                                <div className="info-row">
                                    <span>Minimum CGPA</span>
                                    <b>{company.minCgpa}</b>
                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}

export default AdminCompanies;