import React, { useEffect, useState } from 'react';
import API from './api'; // Unga central API file path

const AdminCompanyList = () => {
    const [companies, setCompanies] = useState([]);

    // 1. Fetch Companies using central API
    useEffect(() => {
        API.get('/companies')
            .then(res => setCompanies(res.data))
            .catch(err => console.error("Error fetching companies:", err));
    }, []);

    // 2. Extract Button Function using central API
    const handleExtract = (companyId) => {
        API.post(`/applications/extract/${companyId}`)
            .then(response => {
                alert("Email Sent Successfully to Company HR!");
            })
            .catch(error => {
                alert("Failed to send email!");
            });
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Company List - Extract Applicants</h2>

            <table border="1" cellPadding="10" style={{ width: '100%', marginTop: '10px' }}>
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Company Name</th>
                    <th>Email</th>
                    <th>Action</th>
                </tr>
                </thead>
                <tbody>
                {companies.map((company) => (
                    <tr key={company.id}>
                        <td>{company.id}</td>
                        <td>{company.companyName}</td>
                        <td>{company.email}</td>
                        <td>
                            <button
                                onClick={() => handleExtract(company.id)}
                                style={{ padding: '8px 12px', cursor: 'pointer', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '4px' }}
                            >
                                Extract to Company
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
};

export default AdminCompanyList;