// InternshipDetails.jsx
import React, { useState } from 'react';
import AdminPageWrapper from './AdminPageWrapper';

const InternshipDetails = () => {
  const [interns] = useState([
    {
      id: 1,
      name: 'Kiruthika S',
      rollNumber: '23CB024',
      company: 'Zoho',
      role: 'Frontend Developer',
      status: 'Selected', // Example Selected status
       startDate: '2025-06-01', // Added dummy data
       endDate: '2025-08-31', // Added dummy data
       stipend: '₹20,000/month', // Added dummy data
       adminNotes: 'Confirmed all details with the company.', // Added dummy data
    },
    {
      id: 2,
      name: 'Sowmya Tiwari',
      rollNumber: '21AIDS034',
      company: 'TCS',
      role: 'Data Analyst',
      status: 'Applied', // Example Applied status
       startDate: null, // Added dummy data
       endDate: null, // Added dummy data
       stipend: null, // Added dummy data
       adminNotes: '', // Added dummy data
    },
     {
      id: 3,
      name: 'Rahul M',
      rollNumber: '22CSE011',
      company: 'Infosys',
      role: 'Backend Engineer',
      status: 'Rejected', // Example Rejected status
       startDate: null, // Added dummy data
       endDate: null, // Added dummy data
       stipend: null, // Added dummy data
       adminNotes: 'Reason for rejection: Skills mismatch.', // Added dummy data
     },
      {
      id: 4,
      name: 'Alice Williams',
      rollNumber: '21ME004',
      company: 'L&T',
      role: 'Mechanical Intern',
      status: 'Pending', // Example Pending status
       startDate: null, // Added dummy data
       endDate: null, // Added dummy data
       stipend: null, // Added dummy data
       adminNotes: '', // Added dummy data
      },
  ]);

    // State for modal visibility and selected internship
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedInternship, setSelectedInternship] = useState(null);

   const handleViewDetails = (internship) => {
       setSelectedInternship(internship);
       setIsModalOpen(true);
   };

   const handleCloseModal = () => {
       setIsModalOpen(false);
       setSelectedInternship(null); // Clear selected internship on close
   };


    // --- Styling ---

    // Style for the main heading "Internship / Placement Submissions"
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


     // Optional: Style for status text based on value
    const statusAppliedStyle = { color: '#f9a825', fontWeight: 'bold' }; // Orange for Applied
    const statusSelectedStyle = { color: '#2e7d32', fontWeight: 'bold' }; // Green for Selected
    const statusRejectedStyle = { color: '#d32f2f', fontWeight: 'bold' }; // Red for Rejected
     const statusPendingStyle = { color: '#1565c0', fontWeight: 'bold' }; // Blue for Pending


    // Style for the "View Details" button (consistent with other tables)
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


    // --- Modal Styling (consistent with other modals) ---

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
        maxWidth: '450px', // Max width of the modal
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
          alignItems: 'flex-start', // Align items to the top
           flexWrap: 'wrap', // Allow items to wrap
      };

      const modalDetailLabelStyle = {
         fontWeight: 'bold',
         marginRight: '15px',
         color: '#555555',
          minWidth: '120px', // Minimum width for labels
          flexShrink: 0, // Prevent label from shrinking
           marginBottom: '5px', // Added bottom margin for when items wrap
      };

       const modalDetailValueStyle = {
          color: '#333333',
          wordBreak: 'break-word', // Break long words
           flexGrow: 1, // Allow value to take remaining space
       };

       // Style for the last detail row to remove bottom border
       const lastModalDetailRowStyle = {
            ...modalDetailRowStyle,
            borderBottom: 'none',
            marginBottom: '0', // No bottom margin on last row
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

    // Style for the "Close" button at the bottom of the modal (consistent)
     const modalBottomCloseButtonStyle = {
        backgroundColor: '#f5f5f5', // Light grey background
        color: '#333333', // Dark grey text
        padding: '10px 20px',
        border: '1px solid #cccccc',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '1em',
        marginTop: '20px', // Space above the button
        transition: 'background-color 0.2s ease',
        display: 'block', // Make it a block element
        margin: '20px auto 0 auto', // Center the button
     };

      // Modal bottom close button hover style
       const modalBottomCloseButtonHoverStyle = {
           backgroundColor: '#eeeeee', // Slightly darker grey on hover
       };


  return (
    <AdminPageWrapper>
      <h2 style={mainHeadingStyle}>Internship / Placement Submissions</h2> {/* Apply mainHeadingStyle */}

       {/* Table to display internship details */}
       <table style={tableStyle}> {/* Apply tableStyle */}
         <thead>
           <tr>
             <th style={thStyle}>Name</th> {/* Apply thStyle */}
             <th style={thStyle}>Roll No</th> {/* Apply thStyle */}
             <th style={thStyle}>Company</th> {/* Apply thStyle */}
             <th style={thStyle}>Role</th> {/* Apply thStyle */}
             <th style={thStyle}>Status</th> {/* Apply thStyle */}
             <th style={thStyle}>Action</th> {/* Add Action header */}
           </tr>
         </thead>
         <tbody>
           {interns.map((entry, index) => {
             const rowStyle = index % 2 === 0 ? evenRowStyle : oddRowStyle; // Determine row style

              // Determine status text style based on the status value
              let statusTextStyle = {};
              if (entry.status === 'Applied') {
                  statusTextStyle = statusAppliedStyle;
              } else if (entry.status === 'Selected') {
                  statusTextStyle = statusSelectedStyle;
              } else if (entry.status === 'Rejected') {
                  statusTextStyle = statusRejectedStyle;
              } else if (entry.status === 'Pending') {
                  statusTextStyle = statusPendingStyle;
              }

             return (
               <tr key={entry.id} style={rowStyle}> {/* Apply row style */}
                 <td style={tdStyle}>{entry.name}</td> {/* Apply tdStyle */}
                 <td style={tdStyle}>{entry.rollNumber}</td> {/* Apply tdStyle */}
                 <td style={tdStyle}>{entry.company}</td> {/* Apply tdStyle */}
                 <td style={tdStyle}>{entry.role}</td> {/* Apply tdStyle */}
                 {/* Apply tdStyle and conditional status text style */}
                 <td style={{...tdStyle, ...statusTextStyle}}>{entry.status}</td>
                 <td style={tdStyle}>
                    {/* View Details Button */}
                    <button
                         onClick={() => handleViewDetails(entry)}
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

        {/* Modal for Internship Details */}
        {isModalOpen && selectedInternship && (
            <div style={modalOverlayStyle}> {/* Apply overlay style */}
                <div style={modalContentStyle}> {/* Apply modal content style */}
                    <button
                        onClick={handleCloseModal}
                        style={modalCloseButtonStyle} 
                    >
                        &times; {/* Close icon */}
                    </button>
                    <h3 style={modalHeadingStyle}>Internship Details</h3> {/* Apply modal heading style */}

                    {/* Internship Details inside the modal */}
                    <div style={modalDetailRowStyle}>
                         <div style={modalDetailLabelStyle}>Name:</div>
                         <div style={modalDetailValueStyle}>{selectedInternship.name}</div>
                    </div>
                    <div style={modalDetailRowStyle}>
                         <div style={modalDetailLabelStyle}>Roll Number:</div>
                         <div style={modalDetailValueStyle}>{selectedInternship.rollNumber}</div>
                    </div>
                     <div style={modalDetailRowStyle}>
                         <div style={modalDetailLabelStyle}>Company:</div>
                         <div style={modalDetailValueStyle}>{selectedInternship.company}</div>
                    </div>
                     <div style={modalDetailRowStyle}>
                         <div style={modalDetailLabelStyle}>Role:</div>
                         <div style={modalDetailValueStyle}>{selectedInternship.role}</div>
                    </div>
                      <div style={modalDetailRowStyle}>
                         <div style={modalDetailLabelStyle}>Status:</div>
                          {/* Apply conditional style to status value in modal */}
                         <div style={{...modalDetailValueStyle, ...(() => {
                                 if (selectedInternship.status === 'Applied') return statusAppliedStyle;
                                 if (selectedInternship.status === 'Selected') return statusSelectedStyle;
                                 if (selectedInternship.status === 'Rejected') return statusRejectedStyle;
                                 if (selectedInternship.status === 'Pending') return statusPendingStyle;
                                 return {};
                             })()
                         }}>
                             {selectedInternship.status}
                         </div>
                    </div>
                     {/* Optional Fields in Modal */}
                     <div style={modalDetailRowStyle}>
                         <div style={modalDetailLabelStyle}>Start Date:</div>
                         <div style={modalDetailValueStyle}>{selectedInternship.startDate || 'N/A'}</div>
                    </div>
                     <div style={modalDetailRowStyle}>
                         <div style={modalDetailLabelStyle}>End Date:</div>
                         <div style={modalDetailValueStyle}>{selectedInternship.endDate || 'N/A'}</div>
                    </div>
                      <div style={modalDetailRowStyle}>
                         <div style={modalDetailLabelStyle}>Stipend:</div>
                         <div style={modalDetailValueStyle}>{selectedInternship.stipend || 'N/A'}</div>
                    </div>
                      {/* Admin Notes/Remarks */}
                      <div style={lastModalDetailRowStyle}> {/* Apply style to remove bottom border */}
                         <div style={modalDetailLabelStyle}>Admin Notes:</div>
                         <div style={modalDetailValueStyle}>{selectedInternship.adminNotes || 'None.'}</div>
                    </div>


                    {/* Close Button at the bottom of the modal */}
                    <button onClick={handleCloseModal}
                            style={modalBottomCloseButtonStyle}
                             onMouseOver={(e) => Object.assign(e.currentTarget.style, modalBottomCloseButtonHoverStyle)}
                             onMouseOut={(e) => Object.assign(e.currentTarget.style, modalBottomCloseButtonStyle)}
                    >
                         Close
                    </button>

                </div> {/* End of modalContentStyle */}
            </div> /* End of modalOverlayStyle */
        )}
    </AdminPageWrapper>
  );
};

export default InternshipDetails;