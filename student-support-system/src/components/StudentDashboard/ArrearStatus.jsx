// ArrearStatus.jsx
import React from 'react';
import StudentPageWrapper from './StudentPageWrapper';

const ArrearStatus = () => {
  const results = [
    { subject: 'Maths 2', status: 'Re-evaluation in Progress' },
    { subject: 'Physics', status: 'Cleared' },
    { subject: 'Digital Logic', status: 'Pending Approval' },
    { subject: 'Chemistry', status: 'Cleared' },
    { subject: 'Data Structures', status: 'Re-evaluation Applied' },
  ];

    // Style for the main heading "Arrear Re-evaluation Status"
    const mainHeadingStyle = {
        fontSize: '1.8em',
        color: '#333333', // Dark grey color
        marginBottom: '20px', // Space below the main heading
        fontWeight: 600,
        textAlign: 'left', // Align heading to the left
    };

    // Style for the table (copied from ViewTickets)
    const tableStyle = {
        width: '100%',
        borderCollapse: 'collapse', // Collapse borders for a cleaner look
        margin: '0', // Remove default table margin
        backgroundColor: '#ffffff', // White background
        borderRadius: '8px', // Optional: add some border radius to the table container if desired
        overflow: 'hidden', // Ensures children like border-radius are respected
    };

    // Style for table header cells (copied from ViewTickets)
    const thStyle = {
        backgroundColor: '#e3f2fd', // Light blue background
        color: '#1a237e', // Dark blue text
        fontWeight: 'bold',
        padding: '12px 15px', // Padding inside header cells
        textAlign: 'left', // Align header text to the left
        borderBottom: '2px solid #bbdefb', // Slightly darker blue border at the bottom
        fontSize: '1em',
    };

    // Style for table data cells (copied from ViewTickets)
    const tdStyle = {
        padding: '12px 15px', // Padding inside data cells
        textAlign: 'left', // Align data text to the left
        borderBottom: '1px solid #eeeeee', // Light grey border at the bottom
        fontSize: '0.95em',
        color: '#333333', // Dark grey text
    };

    // Style for alternating table rows (copied from ViewTickets)
    const evenRowStyle = {
        backgroundColor: '#ffffff', // White background for even rows
    };

    const oddRowStyle = {
        backgroundColor: '#f5f5f5', // Very light grey background for odd rows
    };

    // Optional: Style for status text based on value (similar to how status might be highlighted)
    const statusClearedStyle = { color: '#2e7d32', fontWeight: 'bold' }; // Green for Cleared
    const statusInProgressStyle = { color: '#f9a825', fontWeight: 'bold' }; // Orange for In Progress/Pending
    const statusAppliedStyle = { color: '#1565c0', fontWeight: 'bold' }; // Blue for Applied


  return (
    <StudentPageWrapper>
      <h2 style={mainHeadingStyle}>Arrear Re-evaluation Status</h2>

      <table style={tableStyle}> {/* Apply table style */}
        <thead>
          <tr>
            <th style={thStyle}>Subject</th> {/* Apply th style */}
            <th style={thStyle}>Status</th>  {/* Apply th style */}
          </tr>
        </thead>
        <tbody>
          {results.map((item, index) => {
             const rowStyle = index % 2 === 0 ? evenRowStyle : oddRowStyle; // Determine row style

             // Determine status text style based on the status value
             let statusTextStyle = {};
             if (item.status === 'Cleared') {
                 statusTextStyle = statusClearedStyle;
             } else if (item.status.includes('Progress') || item.status.includes('Pending')) {
                 statusTextStyle = statusInProgressStyle;
             } else if (item.status.includes('Applied')) {
                 statusTextStyle = statusAppliedStyle;
             }


            return (
              <tr key={index} style={rowStyle}> {/* Apply row style */}
                <td style={tdStyle}>{item.subject}</td> {/* Apply td style */}
                {/* Apply td style and conditional status text style */}
                <td style={{...tdStyle, ...statusTextStyle}}>{item.status}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </StudentPageWrapper>
  );
};

export default ArrearStatus;