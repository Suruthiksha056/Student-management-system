// ViewTickets.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios'; // Import axios
import StudentPageWrapper from './StudentPageWrapper';

const ViewTickets = () => {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    const fetchTickets = async () => {
      const rollNumber = localStorage.getItem('rollNumber');
      if (!rollNumber) return;
      try {
        const res = await axios.get(`http://localhost:5000/api/ticket/student/${rollNumber}`);
        setTickets(res.data.tickets);
      } catch (err) {
        // Optionally alert or log error
      }
    };
    fetchTickets();
    const interval = setInterval(fetchTickets, 5000); // Poll every 5 seconds
    return () => clearInterval(interval);
  }, []);

    // Style for the main heading "My Tickets"
    const mainHeadingStyle = {
        fontSize: '1.8em',
        color: '#333333', // Dark grey color
        marginBottom: '20px', // Space below the main heading
        fontWeight: 600,
        textAlign: 'left', // Align heading to the left
    };

    // Style for the table
    const tableStyle = {
        width: '100%',
        borderCollapse: 'collapse', // Collapse borders for a cleaner look
        margin: '0', // Remove default table margin
        backgroundColor: '#ffffff', // White background
        borderRadius: '8px', // Optional: add some border radius to the table container if desired
        overflow: 'hidden', // Ensures children like border-radius are respected
    };

    // Style for table header cells
    const thStyle = {
        backgroundColor: '#e3f2fd', // Light blue background
        color: '#1a237e', // Dark blue text
        fontWeight: 'bold',
        padding: '12px 15px', // Padding inside header cells
        textAlign: 'left', // Align header text to the left
        borderBottom: '2px solid #bbdefb', // Slightly darker blue border at the bottom
        fontSize: '1em',
    };

    // Style for table data cells
    const tdStyle = {
        padding: '12px 15px', // Padding inside data cells
        textAlign: 'left', // Align data text to the left
        borderBottom: '1px solid #eeeeee', // Light grey border at the bottom
        fontSize: '0.95em',
        color: '#333333', // Dark grey text
    };

    // Style for alternating table rows
    const evenRowStyle = {
        backgroundColor: '#ffffff', // White background for even rows
    };

    const oddRowStyle = {
        backgroundColor: '#f5f5f5', // Very light grey background for odd rows
    };

     // Optional: Style for status text based on value
     const statusPendingStyle = { color: '#f9a825', fontWeight: 'bold' }; // Orange for Pending/In Progress
     const statusResolvedStyle = { color: '#2e7d32', fontWeight: 'bold' }; // Green for Resolved


    // Style for the "You have no tickets yet" message
    const noTicketsMessageStyle = {
        textAlign: 'center',
        color: '#777777', // Medium grey color
        fontSize: '1.1em',
        marginTop: '30px',
    };


  return (
    <StudentPageWrapper>
      <h2 style={mainHeadingStyle}>My Tickets</h2>

      {/* Conditional rendering: Show message if no tickets, show table if tickets exist */}
       {tickets.length === 0 ? (
         <div style={noTicketsMessageStyle}>
           You have no tickets yet
         </div>
       ) : (
         <table style={tableStyle}> {/* Apply table style */}
           <thead>
             <tr>
               <th style={thStyle}>Issue Type</th> {/* Apply th style */}
               <th style={thStyle}>Status</th>  {/* Apply th style */}
               <th style={thStyle}>Created Date</th> {/* Apply th style */}
               <th style={thStyle}>Admin Remarks</th> {/* Apply th style */}
             </tr>
           </thead>
           <tbody>
             {tickets.map((ticket, index) => {
               const rowStyle = index % 2 === 0 ? evenRowStyle : oddRowStyle; // Determine row style

                // Determine status text style based on the status value
                let statusTextStyle = {};
                if (ticket.status === 'Resolved') {
                    statusTextStyle = statusResolvedStyle;
                } else if (ticket.status === 'Pending' || ticket.status === 'In Progress') {
                    statusTextStyle = statusPendingStyle;
                }

               return (
                 <tr key={ticket.id} style={rowStyle}> {/* Apply row style */}
                   <td style={tdStyle}>{ticket.issueType}</td> {/* Apply td style */}
                   {/* Apply td style and conditional status text style */}
                   <td style={{...tdStyle, ...statusTextStyle}}>{ticket.status}</td>
                   <td style={tdStyle}>{ticket.createdDate}</td> {/* Apply td style */}
                   <td style={tdStyle}>{ticket.remarks}</td> {/* Apply td style */}
                 </tr>
               );
             })}
           </tbody>
         </table>
       )}
    </StudentPageWrapper>
  );
};

export default ViewTickets;