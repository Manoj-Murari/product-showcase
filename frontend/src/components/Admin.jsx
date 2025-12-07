import React, { useState, useEffect } from 'react';
import axios from 'axios';

// Use environment variable if available, otherwise localhost
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export default function Admin() {
  const [enquiries, setEnquiries] = useState([]);

  useEffect(() => {
    axios.get(`${API_URL}/enquiries`)
      .then(res => setEnquiries(res.data.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Admin Dashboard - Enquiries</h2>
      <div style={{ overflowX: 'auto' }}>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Name</th>
              <th>Email</th>
              <th>Message</th>
            </tr>
          </thead>
          <tbody>
            {enquiries.length === 0 ? (
              <tr><td colSpan="4">No enquiries found.</td></tr>
            ) : (
              enquiries.map(e => (
                <tr key={e.id}>
                  <td>{new Date(e.created_at).toLocaleDateString()}</td>
                  <td>{e.name}</td>
                  <td>{e.email}</td>
                  <td>{e.message}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}