// AllTickets.jsx
import React, { useState, useEffect } from 'react';
import AdminPageWrapper from './AdminPageWrapper';
import axios from 'axios';

// Backend endpoint base URL
const BASE_URL = 'http://localhost:5000/api/ticket';

const AllTickets = () => {
  const [tickets, setTickets] = useState([]);

  // Fetch all tickets from backend
  const fetchTickets = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/all`);
      setTickets(res.data.tickets);
    } catch (err) {
      alert('Failed to fetch tickets');
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  // State for modal visibility and selected ticket
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);

  // Handle status change for a ticket
  const handleStatusChange = async (ticketId, newStatus) => {
    try {
      await axios.patch(`${BASE_URL}/${ticketId}`, { status: newStatus });
      // Optionally show a success message
      // Refresh tickets after update
      fetchTickets();
    } catch (err) {
      alert('Failed to update ticket status.');
    }
  };

  const handleViewDetails = (ticket) => {
    setSelectedTicket(ticket);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTicket(null); // Clear selected ticket on close
  };

  // --- Styling ---

    // Style for the main heading "All Tickets"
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

     // Style for the Status select input within the table
     const statusSelectStyle = {
        padding: '5px',
        borderRadius: '4px',
        border: '1px solid #cccccc',
        fontSize: '0.9em',
        backgroundColor: '#ffffff',
         cursor: 'pointer',
         minWidth: '100px', // Ensure minimum width
     };

     // Optional: Style for status text based on value (consistent)
    const statusPendingStyle = { color: '#f9a825', fontWeight: 'bold' }; // Orange for Pending
    const statusInProgressStyle = { color: '#1565c0', fontWeight: 'bold' }; // Blue for In Progress
    const statusResolvedStyle = { color: '#2e7d32', fontWeight: 'bold' }; // Green for Resolved

    // --- New Styles for Priority Highlighting ---
     const priorityHighStyle = { color: '#d32f2f', fontWeight: 'bold' }; // Red for High Priority
     const priorityMediumStyle = { color: '#f9a825', fontWeight: 'bold' }; // Orange for Medium Priority
     const priorityLowStyle = { color: '#2e7d32', fontWeight: 'bold' }; // Green for Low Priority


    // Style for the "View Details" button
    const viewDetailsButtonStyle = {
        backgroundColor: '#e3f2fd', // Light blue background (matches table header)
        color: '#1a237e', // Dark blue text (matches table header)
        padding: '6px 12px',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '0.85em',
        fontWeight: 'bold',
        transition: 'background-color 0.2s ease, opacity 0.2s ease',
    };

     // View Details button hover style
      const viewDetailsButtonHoverStyle = {
         backgroundColor: '#bbdefb', // Slightly darker blue on hover
      };


    // Style for the modal overlay
    const modalOverlayStyle = {
        position: 'fixed', // Cover the whole viewport
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent black background
        display: 'flex',
        justifyContent: 'center', // Center modal horizontally
        alignItems: 'center', // Center modal vertically
        zIndex: 1000, // Ensure modal is on top
    };

    // Style for the modal content box
    const modalContentStyle = {
        backgroundColor: '#ffffff', // White background
        padding: '30px', // Padding inside the modal
        borderRadius: '8px', // Rounded corners
        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)', // Larger shadow for modal
        maxWidth: '500px', // Max width of the modal
        width: '90%', // Responsive width
        position: 'relative', // Needed for absolute positioning of close button
    };

    // Style for the modal heading
     const modalHeadingStyle = {
         fontSize: '1.5em',
         color: '#333333',
         marginBottom: '20px',
         fontWeight: 'bold',
         textAlign: 'center', // Center heading
         borderBottom: '1px solid #eeeeee', // Separator below heading
         paddingBottom: '15px',
     };

     // Style for modal details (using a simple grid or flex for labels and values)
      const modalDetailRowStyle = {
         display: 'flex',
         marginBottom: '10px', // Space between detail rows
      };

      const modalDetailLabelStyle = {
         fontWeight: 'bold',
         marginRight: '10px',
         color: '#555555',
         width: '120px', // Fixed width for labels
         flexShrink: 0, 
      };

       const modalDetailValueStyle = {
          color: '#333333',
          wordBreak: 'break-word', 
       };


    // Style for the modal close button (top right corner)
    const modalCloseButtonStyle = {
        position: 'absolute',
        top: '15px',
        right: '15px',
        fontSize: '1.5em',
        color: '#777777', // Grey color
        cursor: 'pointer',
        border: 'none',
        background: 'none',
        padding: '5px',
    };


  return (
    <AdminPageWrapper>
      <h2 style={mainHeadingStyle}>All Tickets</h2>

       
       <table style={tableStyle}>
         <thead>
           <tr>
             <th style={thStyle}>Roll No</th> 
             <th style={thStyle}>Issue Type</th> 
             <th style={thStyle}>Description</th> 
             <th style={thStyle}>Priority</th> 
             <th style={thStyle}>Status</th> 
             <th style={thStyle}>Action</th> 
           </tr>
         </thead>
         <tbody>
           {tickets.map((ticket, index) => {
             const rowStyle = index % 2 === 0 ? evenRowStyle : oddRowStyle; 

              // Determine status text style based on the status value
              let statusTextStyle = {};
              if (ticket.status === 'Pending') {
                  statusTextStyle = statusPendingStyle;
              } else if (ticket.status === 'In Progress') {
                  statusTextStyle = statusInProgressStyle;
              } else if (ticket.status === 'Resolved') {
                  statusTextStyle = statusResolvedStyle;
              }

               // Determine priority text style based on the priority value
               let priorityTextStyle = {};
               if (ticket.priority === 'High') {
                   priorityTextStyle = priorityHighStyle;
               } else if (ticket.priority === 'Medium') {
                   priorityTextStyle = priorityMediumStyle;
               } else if (ticket.priority === 'Low') {
                   priorityTextStyle = priorityLowStyle;
               }


             return (
               <tr key={ticket.id} style={rowStyle}> 
                 <td style={tdStyle}>{ticket.studentRoll}</td> 
                 <td style={tdStyle}>{ticket.issueType}</td> 
                 <td style={tdStyle}>{ticket.description}</td> 
                 <td style={{...tdStyle, ...priorityTextStyle}}>{ticket.priority}</td>
                 <td style={{...tdStyle, ...statusTextStyle}}>
                    <select
                         value={ticket.status}
                         onChange={(e) => handleStatusChange(ticket._id, e.target.value)}
                        style={statusSelectStyle} 
                    >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                    </select>
                 </td>
                 <td style={tdStyle}>
                    <button
                         onClick={() => handleViewDetails(ticket)}
                         style={viewDetailsButtonStyle} 
                          onMouseOver={(e) => Object.assign(e.currentTarget.style, viewDetailsButtonHoverStyle)}
                          onMouseOut={(e) => Object.assign(e.currentTarget.style, viewDetailsButtonStyle)}
                    >
                         View Details
                    </button>
                 </td>
               </tr>
             );
           })}
         </tbody>
       </table>

        {isModalOpen && selectedTicket && (
            <div style={modalOverlayStyle}> 
                <div style={modalContentStyle}> 
                    <button
                        onClick={handleCloseModal}
                        style={modalCloseButtonStyle} 
                    >
                        &times;
                    </button>
                    <h3 style={modalHeadingStyle}>Ticket Details</h3> 

                    <div style={modalDetailRowStyle}>
                         <div style={modalDetailLabelStyle}>Ticket ID:</div>
                         <div style={modalDetailValueStyle}>{selectedTicket.id}</div>
                    </div>
                    <div style={modalDetailRowStyle}>
                         <div style={modalDetailLabelStyle}>Roll No:</div>
                         <div style={modalDetailValueStyle}>{selectedTicket.studentRoll}</div>
                    </div>
                     <div style={modalDetailRowStyle}>
                         <div style={modalDetailLabelStyle}>Issue Type:</div>
                         <div style={modalDetailValueStyle}>{selectedTicket.issueType}</div>
                    </div>
                     <div style={modalDetailRowStyle}>
                         <div style={modalDetailLabelStyle}>Description:</div>
                         <div style={modalDetailValueStyle}>{selectedTicket.description}</div>
                    </div>
                     <div style={modalDetailRowStyle}>
                         <div style={modalDetailLabelStyle}>Priority:</div>
                          {/* Apply conditional priority style to priority value in modal */}
                         <div style={{...modalDetailValueStyle, ...(() => {
                                 if (selectedTicket.priority === 'High') return priorityHighStyle;
                                 if (selectedTicket.priority === 'Medium') return priorityMediumStyle;
                                 if (selectedTicket.priority === 'Low') return priorityLowStyle;
                                 return {};
                             })()
                         }}>
                             {selectedTicket.priority}
                         </div>
                    </div>
                     <div style={modalDetailRowStyle}>
                         <div style={modalDetailLabelStyle}>Status:</div>
                          {/* Apply conditional style to status value in modal */}
                         <div style={{...modalDetailValueStyle, ...(() => {
                                 if (selectedTicket.status === 'Pending') return statusPendingStyle;
                                 if (selectedTicket.status === 'In Progress') return statusInProgressStyle;
                                 if (selectedTicket.status === 'Resolved') return statusResolvedStyle;
                                 return {};
                             })()
                         }}>
                             {selectedTicket.status}
                         </div>
                    </div>
                      <div style={modalDetailRowStyle}>
                         <div style={modalDetailLabelStyle}>Created Date:</div>
                         <div style={modalDetailValueStyle}>{selectedTicket.createdDate}</div>
                    </div>
                      {/* Removed Admin Reply from modal */}
                     {/* <div style={modalDetailRowStyle}>
                         <div style={modalDetailLabelStyle}>Admin Reply:</div>
                         <div style={modalDetailValueStyle}>{selectedTicket.adminReply || 'No reply yet.'}</div>
                    </div> */}
                </div>
            </div>
        )}
    </AdminPageWrapper>
  );
};
export default AllTickets;