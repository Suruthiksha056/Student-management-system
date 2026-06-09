// StaffList.jsx
import React from 'react';
import StudentPageWrapper from './StudentPageWrapper'; // Assuming this handles the main layout (sidebar and content area)

const staffData = [
  { name: 'Dr. Sarah Johnson', department: 'Computer Science', position: 'Head of Department', email: 'sarah.johnson@university.edu' },
  { name: 'Prof. Michael Chen', department: 'Computer Science', position: 'Professor', email: 'michael.chen@university.edu' },
  { name: 'Dr. Emily Rodriguez', department: 'Information Technology', position: 'Head of Department', email: 'emily.rodriguez@university.edu' },
  { name: 'Prof. David Williams', department: 'Information Technology', position: 'Associate Professor', email: 'david.williams@university.edu' },
  { name: 'Dr. Jennifer Lee', department: 'Electrical Engineering', position: 'Head of Department', email: 'jennifer.lee@university.edu' },
  { name: 'Prof. Robert Taylor', department: 'Mechanical Engineering', position: 'Head of Department', email: 'robert.taylor@university.edu' },
  { name: 'Dr. Sophia Martinez', department: 'Civil Engineering', position: 'Head of Department', email: 'sophia.martinez@university.edu' },
  { name: 'Prof. James Wilson', department: 'Electronics & Communication', position: 'Head of Department', email: 'james.wilson@university.edu' },
  { name: 'Dr. Amelia Parker', department: 'Artificial Intelligence & Data Science', position: 'Head of Department', email: 'amelia.parker@university.edu' },
  { name: 'Prof. Daniel Thomas', department: 'Artificial Intelligence & Data Science', position: 'Assistant Professor', email: 'daniel.thomas@university.edu' },
  // Added more staff data based on the screenshot for better representation
];


const StaffList = () => {

    // Style for the heading "Staff Directory" (renamed for consistency)
    const mainHeadingStyle = {
        fontSize: '1.8em',
        color: '#333333', // Dark grey color
        marginBottom: '20px', // Space below heading
        fontWeight: 600,
        textAlign: 'left', // Align heading to the left
    };

  // Style for the table
  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse', // Collapse borders so cells don't have double borders
    margin: '0', // Remove default table margin
    backgroundColor: '#ffffff', // White background
     borderRadius: '8px', // Added for consistency
     overflow: 'hidden', // Added for consistency (ensures border-radius is visible)
    // No border on the table itself
  };

  // Style for table header cells (<th>)
  const thStyle = {
    backgroundColor: '#e3f2fd', // Light blue background for header
    color: '#1a237e', // Deep blue text color
    fontWeight: 'bold',
    padding: '12px 15px', // Padding inside header cells
    textAlign: 'left', // Align header text to the left
    borderBottom: '2px solid #bbdefb', // Thicker bottom border for header
    fontSize: '1em',
  };

  // Style for table data cells (<td>)
  const tdStyle = {
    padding: '12px 15px', // Padding inside data cells
    textAlign: 'left', // Align data text to the left
    borderBottom: '1px solid #eeeeee', // Thin bottom border for data cells
    fontSize: '0.95em',
    color: '#333333', // Dark grey text color
  };

  // Style for alternating table rows (<tr>)
  const evenRowStyle = {
    backgroundColor: '#ffffff', // White background for even rows
  };

  const oddRowStyle = {
    backgroundColor: '#f5f5f5', // Light grey background for odd rows (striping)
  };


  return (
    <StudentPageWrapper> {/* Assuming StudentPageWrapper provides the main content area styling */}
      <h2 style={mainHeadingStyle}>Staff Directory</h2> {/* Apply mainHeadingStyle */}
      <table style={tableStyle}> {/* Apply tableStyle */}
        <thead>
          <tr>
            {/* Apply thStyle to each table header cell */}
            <th style={thStyle}>Name</th>
            <th style={thStyle}>Department</th>
            <th style={thStyle}>Position</th>
             {/* Added Email header based on screenshot */}
            <th style={thStyle}>Email</th>
          </tr>
        </thead>
        <tbody>
          {staffData.map((staff, index) => {
            // Determine row style based on index for striping
            const rowStyle = index % 2 === 0 ? evenRowStyle : oddRowStyle;

            return (
              // Apply the determined row style
              <tr key={index} style={rowStyle}>
                {/* Apply tdStyle to each table data cell */}
                <td style={tdStyle}>{staff.name}</td>
                <td style={tdStyle}>{staff.department}</td>
                <td style={tdStyle}>{staff.position}</td>
                  {/* Added Email data based on screenshot */}
                <td style={tdStyle}>{staff.email}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </StudentPageWrapper>
  );
};

export default StaffList;