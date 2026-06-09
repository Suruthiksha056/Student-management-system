// StudentProfile.jsx
import React from 'react';
import StudentPageWrapper from './StudentPageWrapper';

const StudentProfile = () => {
  // This would be dynamic in a real app
  const [students, setStudents] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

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

  if (loading) return <div>Loading...</div>;
  if (error) return <div style={{color:'red'}}>Error: {error}</div>;
  if (!students.length) return <div>No students found.</div>;

    // Style for the main heading "Student Profile"
    const mainHeadingStyle = {
        fontSize: '1.8em',
        color: '#333333', // Dark grey color
        marginBottom: '20px', // Space below the main heading
        fontWeight: 600,
        textAlign: 'left', // Align heading to the left
    };

    // Style for the main profile card container
    const profileCardStyle = {
        width: '100%',
        maxWidth: '600px', // Max width of the card
        margin: '20px auto', // Center the card and add vertical margin
        backgroundColor: '#ffffff', // White background for the card
        padding: '30px', // Padding inside the card
        borderRadius: '8px', // Rounded corners
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)', // Subtle shadow
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center', // Center content horizontally
    };

    // Style for the top section with avatar and name
    const avatarSectionStyle = {
        textAlign: 'center', // Center content within this section
        marginBottom: '25px', // Space below the avatar and name
    };

    // Style for the circular avatar
    const avatarStyle = {
        width: '80px', // Size of the avatar circle
        height: '80px',
        borderRadius: '50%', // Make it circular
        backgroundColor: '#1a73e8', // Blue background for avatar
        color: 'white', // White text color
        fontSize: '2em', // Size of the initials
        fontWeight: 'bold',
        display: 'flex',
        justifyContent: 'center', // Center initials horizontally
        alignItems: 'center', // Center initials vertically
        marginBottom: '10px', // Space below the avatar
    };

    // Style for the initials text inside the avatar (optional, can often be handled by avatarStyle)
    const initialsStyle = {
        // Styles are primarily on avatarStyle for centering text
    };


    // Style for the student's name below the avatar
    const studentNameStyle = {
        fontSize: '1.5em',
        color: '#333333',
        fontWeight: 'bold',
        marginBottom: '20px', // Space below the name before details
    };

    // Style for the profile details table (removing borders)
    const detailsTableStyle = {
        width: '100%', // Table takes full width of its container
        borderCollapse: 'collapse', // Collapse borders (though none are set)
        // Removed padding, background, border-radius from here, applied to card container
    };

    // Style for table data cells (labels and values)
    const detailsTdStyle = {
        padding: '10px 0', // Vertical padding, no horizontal padding
        borderBottom: '1px solid #eeeeee', // Subtle separator line between rows
        fontSize: '1em',
        color: '#555555', // Grey text color for details
        textAlign: 'left', // Align text to the left
    };

    // Style for the label cells specifically (bold text)
     const detailsLabelStyle = {
         ...detailsTdStyle, // Inherit base td styles
         fontWeight: 'bold',
         width: '40%', // Give labels a fixed width (adjust as needed)
         paddingRight: '20px', // Space between label and value
         color: '#333333', // Darker color for labels
     };

     // Style for the value cells
     const detailsValueStyle = {
         ...detailsTdStyle, // Inherit base td styles
         // No specific styles needed if base tdStyle is sufficient
     };


     // Style for the last row to remove the bottom border
     const lastRowTdStyle = {
         ...detailsTdStyle,
         borderBottom: 'none',
     };

      const lastRowLabelStyle = {
         ...detailsLabelStyle,
         borderBottom: 'none',
      };

      const lastRowValueStyle = {
         ...detailsValueStyle,
         borderBottom: 'none',
      };


  return (
    <StudentPageWrapper>
      <h2 style={mainHeadingStyle}>All Registered Students</h2>
      <table style={{width: '100%', borderCollapse: 'collapse', marginTop: '24px'}}>
        <thead>
          <tr>
            <th style={{padding: '10px', background: '#f0f2f5'}}>Name</th>
            <th style={{padding: '10px', background: '#f0f2f5'}}>Roll Number</th>
            <th style={{padding: '10px', background: '#f0f2f5'}}>Department</th>
            <th style={{padding: '10px', background: '#f0f2f5'}}>Year</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student._id}>
              <td style={{padding: '10px', borderBottom: '1px solid #eee'}}>{student.name}</td>
              <td style={{padding: '10px', borderBottom: '1px solid #eee'}}>{student.rollNumber}</td>
              <td style={{padding: '10px', borderBottom: '1px solid #eee'}}>{student.department}</td>
              <td style={{padding: '10px', borderBottom: '1px solid #eee'}}>{student.year}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </StudentPageWrapper>
  );
};

export default StudentProfile;