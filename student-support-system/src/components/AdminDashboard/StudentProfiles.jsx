// StudentProfiles.jsx
import React, { useState, useEffect } from 'react';
import AdminPageWrapper from './AdminPageWrapper';

const StudentProfiles = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  React.useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/user/all');
        if (!res.ok) throw new Error('Failed to fetch students');
        const data = await res.json();
        setStudents(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);




    // --- Styling ---

    // Style for the main heading "Student Profiles"
    const mainHeadingStyle = {
        fontSize: '1.8em',
        color: '#333333', // Dark grey color
        marginBottom: '20px', // Space below the main heading
        fontWeight: 600,
        textAlign: 'left', // Align heading to the left
    };

    // Style for the table (consistent with other tables)
    const tableStyle = {
        width: '100%',
        borderCollapse: 'collapse',
        margin: '0',
        backgroundColor: '#ffffff',
        borderRadius: '8px',
        overflow: 'hidden',
         boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)', // Add subtle shadow to table container
    };

    // Style for table header cells (consistent)
    const thStyle = {
        backgroundColor: '#e3f2fd', // Light blue background
        color: '#1a237e', // Dark blue text
        fontWeight: 'bold',
        padding: '12px 15px',
        textAlign: 'left',
        borderBottom: '2px solid #bbdefb',
        fontSize: '1em',
    };

    // Style for table data cells (consistent)
    const tdStyle = {
        padding: '12px 15px',
        textAlign: 'left',
        borderBottom: '1px solid #eeeeee',
        fontSize: '0.95em',
        color: '#333333',
         verticalAlign: 'top', // Align cell content to the top
    };

    // Style for alternating table rows (consistent)
    const evenRowStyle = {
        backgroundColor: '#ffffff',
    };
    const oddRowStyle = {
        backgroundColor: '#f5f5f5',
    };

    if (loading) return <AdminPageWrapper><div>Loading...</div></AdminPageWrapper>;
    if (error) return <AdminPageWrapper><div style={{color:'red'}}>Error: {error}</div></AdminPageWrapper>;
    if (!students.length) return <AdminPageWrapper><div>No students found.</div></AdminPageWrapper>;

    return (
      <AdminPageWrapper>
        <h2 style={mainHeadingStyle}>Student Profiles</h2>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Department</th>
              <th style={thStyle}>Year</th>
              <th style={thStyle}>Roll Number</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => {
              const rowStyle = index % 2 === 0 ? evenRowStyle : oddRowStyle;
              return (
                <tr key={student._id} style={rowStyle}>
                  <td style={tdStyle}>{student.name}</td>
                  <td style={tdStyle}>{student.department}</td>
                  <td style={tdStyle}>{student.year}</td>
                  <td style={tdStyle}>{student.rollNumber}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </AdminPageWrapper>
    );
};

export default StudentProfiles;
