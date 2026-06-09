// DocumentApproval.jsx
import React, { useState } from 'react';
import AdminPageWrapper from './AdminPageWrapper'; // Assuming this component provides the admin layout

const DocumentApproval = () => {
  const [requests, setRequests] = useState([]);

  // Fetch all document requests from backend on mount
  React.useEffect(() => {
    const fetchRequests = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/document-request');
        if (!response.ok) throw new Error('Failed to fetch requests');
        const data = await response.json();
        // Map backend data to required format for UI
        const mapped = data.map(req => ({
          id: req._id,
          name: req.student?.username || 'Unknown',
          rollNumber: req.student?.rollNumber || '',
          department: req.student?.department || '', // Add department to User model if needed
          document: req.documentType,
          date: new Date(req.createdAt).toISOString().slice(0, 10),
          status: req.status,
          reason: req.reason,
          remarks: req.adminRemarks || '',
        }));
        setRequests(mapped);
      } catch (err) {
        alert('Error fetching document requests: ' + err.message);
      }
    };
    fetchRequests();
  }, []);

    // State for modal visibility and selected request
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedRequest, setSelectedRequest] = useState(null);
    const [adminRemarks, setAdminRemarks] = useState(''); // State for admin remarks in modal


  // Update status in backend and UI
  const updateRequestStatus = async (id, newStatus, remarks = '') => {
    try {
      const response = await fetch(`http://localhost:5000/api/document-request/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus, adminRemarks: remarks })
      });
      if (!response.ok) {
        const err = await response.json();
        alert('Error: ' + (err.message || 'Failed to update status.'));
        return;
      }
      // Update UI
      const updated = requests.map(req =>
        req.id === id ? { ...req, status: newStatus, remarks: remarks } : req
      );
      setRequests(updated);
      if (selectedRequest && selectedRequest.id === id) {
        setSelectedRequest(updated.find(req => req.id === id));
      }
    } catch (error) {
      alert('Network error: ' + error.message);
    }
  };

   const handleViewDetails = (request) => {
       setSelectedRequest(request);
       setAdminRemarks(request.remarks || ''); // Set remarks in modal state
       setIsModalOpen(true);
   };

   const handleCloseModal = () => {
       setIsModalOpen(false);
       setSelectedRequest(null); // Clear selected request on close
       setAdminRemarks(''); // Clear remarks state
   };

    const handleApprove = () => {
        if (selectedRequest) {
            updateRequestStatus(selectedRequest.id, 'Approved', adminRemarks);
            handleCloseModal();
        }
    };

    const handleReject = () => {
         if (selectedRequest) {
            updateRequestStatus(selectedRequest.id, 'Rejected', adminRemarks);
            handleCloseModal();
        }
    };

     const handleCancel = () => {
         handleCloseModal(); // Simply close the modal
     };


    // --- Styling ---

    // Style for the main heading "Document Requests"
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
    const statusPendingStyle = { color: '#f9a825', fontWeight: 'bold' }; // Orange for Pending
    const statusApprovedStyle = { color: '#2e7d32', fontWeight: 'bold' }; // Green for Approved
    const statusRejectedStyle = { color: '#d32f2f', fontWeight: 'bold' }; // Red for Rejected


    // Style for the "View" button
    const viewButtonStyle = {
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

     // View button hover style
      const viewButtonHoverStyle = {
         backgroundColor: '#bbdefb', // Slightly darker blue on hover
      };


    // --- Modal Styling (similar to Document Request Details modal screenshot) ---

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
        maxWidth: '400px', // Max width of the modal as seen in screenshot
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
         // justifyContent: 'space-between', // Space out label and value - adjusted for better wrapping
         marginBottom: '10px', // Space between detail rows
          alignItems: 'flex-start', // Align items to the top
           flexWrap: 'wrap', // Allow items to wrap if space is limited
      };

      const modalDetailLabelStyle = {
         fontWeight: 'bold',
         marginRight: '10px',
         color: '#555555',
          minWidth: '120px', // Minimum width for labels
          flexShrink: 0, // Prevent label from shrinking
          // Added bottom margin for when items wrap
          marginBottom: '5px',
      };

       const modalDetailValueStyle = {
          color: '#333333',
          wordBreak: 'break-word', // Break long words
           flexGrow: 1, // Allow value to take remaining space
            // Removed text-align: right for multi-line values
       };

       // Style for the last detail row to remove bottom border
       const lastModalDetailRowStyle = {
            ...modalDetailRowStyle,
            borderBottom: 'none',
            marginBottom: '0', // No bottom margin on last row
       };

       // Style for the Remarks section in modal
        const remarksSectionStyle = {
           marginTop: '20px',
           paddingTop: '20px',
           borderTop: '1px solid #eeeeee', // Separator above remarks
            width: '100%', // Take full width
        };

        // Style for the Remarks label
         const remarksLabelStyle = {
            // Reusing labelStyle is not ideal here as it has top margin.
            // Let's define a specific style or adjust labelStyle usage.
             display: 'block',
             marginBottom: '8px',
             color: '#555555',
             fontSize: '1em',
             fontWeight: 'bold',
             textAlign: 'left',
             // Removed marginTop here
         };


        // Style for the Remarks textarea in modal
         const remarksTextareaStyle = {
            width: '100%',
            padding: '12px',
            borderRadius: '4px',
            border: '1px solid #cccccc',
            fontSize: '1em',
             boxSizing: 'border-box', // Include padding/border in width
             resize: 'vertical', // Allow vertical resizing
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

    // Style for the modal action buttons container
     const modalActionsStyle = {
        display: 'flex',
        justifyContent: 'flex-end', // Align buttons to the right
        gap: '10px', // Space between buttons
        marginTop: '30px', // Space above buttons
         width: '100%', // Take full width
     };

    // Base style for modal action buttons
     const modalActionButtonStyle = {
        padding: '10px 20px',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '1em',
        fontWeight: 'bold',
        transition: 'background-color 0.2s ease',
     };

     // Style for Reject button
     const modalRejectButtonStyle = {
         ...modalActionButtonStyle,
         backgroundColor: '#ef9a9a', // Light red background
         color: '#b71c1c', // Dark red text
     };

      // Reject button hover style
       const modalRejectButtonHoverStyle = {
           backgroundColor: '#e57373', // Slightly darker red on hover
       };


     // Style for Approve button
     const modalApproveButtonStyle = {
         ...modalActionButtonStyle,
         backgroundColor: '#a5d6a7', // Light green background
         color: '#2e7d32', // Dark green text
     };

      // Approve button hover style
       const modalApproveButtonHoverStyle = {
           backgroundColor: '#81c784', // Slightly darker green on hover
       };

      // Style for Cancel button
       const modalCancelButtonStyle = {
            ...modalActionButtonStyle,
            backgroundColor: '#eeeeee', // Light grey background
            color: '#555555', // Grey text
       };

       // Cancel button hover style
       const modalCancelButtonHoverStyle = {
            backgroundColor: '#dddddd', // Slightly darker grey on hover
       };


  return (
    <AdminPageWrapper> {/* Assuming AdminPageWrapper provides the layout */}
      <h2 style={mainHeadingStyle}>Document Requests</h2> {/* Apply mainHeadingStyle */}

       {/* Table to display document requests */}
       <table style={tableStyle}> {/* Apply tableStyle */}
         <thead>
           <tr>
             <th style={thStyle}>Student</th> {/* Apply thStyle */}
             <th style={thStyle}>Document Type</th> {/* Apply thStyle */}
             <th style={thStyle}>Department</th> {/* Apply thStyle */}
             <th style={thStyle}>Date Requested</th> {/* Apply thStyle */}
             <th style={thStyle}>Status</th> {/* Apply thStyle */}
             <th style={thStyle}>Action</th> {/* Add Action header */}
           </tr>
         </thead>
         <tbody>
           {requests.map((req, index) => {
             const rowStyle = index % 2 === 0 ? evenRowStyle : oddRowStyle; // Determine row style

              // Determine status text style based on the status value
              let statusTextStyle = {};
              if (req.status === 'Pending') {
                  statusTextStyle = statusPendingStyle;
              } else if (req.status === 'Approved') {
                  statusTextStyle = statusApprovedStyle;
              } else if (req.status === 'Rejected') {
                  statusTextStyle = statusRejectedStyle;
              }

             return (
               <tr key={req.id} style={rowStyle}> {/* Apply row style */}
                 <td style={tdStyle}>{req.name}</td> {/* Apply tdStyle */}
                 <td style={tdStyle}>{req.document}</td> {/* Apply tdStyle */}
                 {/* Display department abbreviation in table */}
                 <td style={tdStyle}>{req.department.split(' ').map(word => word.charAt(0)).join('')}</td> {/* Apply tdStyle */}
                 <td style={tdStyle}>{req.date}</td> {/* Apply tdStyle */}
                 {/* Apply tdStyle and conditional status text style */}
                 <td style={{...tdStyle, ...statusTextStyle}}>{req.status}</td>
                 <td style={tdStyle}>
                    {/* View Details Button */}
                    <button
                         onClick={() => handleViewDetails(req)}
                         style={viewButtonStyle} 
                          onMouseOver={(e) => Object.assign(e.currentTarget.style, viewButtonHoverStyle)}
                          onMouseOut={(e) => Object.assign(e.currentTarget.style, viewButtonStyle)}
                    >
                         View
                    </button>
                 </td>
               </tr>
             );
           })}
         </tbody>
       </table>

        {/* Modal for Document Request Details */}
        {isModalOpen && selectedRequest && (
            <div style={modalOverlayStyle}> {/* Apply overlay style */}
                <div style={modalContentStyle}> {/* Apply modal content style */}
                    <button
                        onClick={handleCloseModal}
                        style={modalCloseButtonStyle} 
                    >
                        &times; {/* Close icon */}
                    </button>
                    <h3 style={modalHeadingStyle}>Document Request Details</h3> {/* Apply modal heading style */}

                    {/* Request Details inside the modal */}
                    <div style={modalDetailRowStyle}>
                         <div style={modalDetailLabelStyle}>Student Name:</div>
                         <div style={modalDetailValueStyle}>{selectedRequest.name}</div>
                    </div>
                    <div style={modalDetailRowStyle}>
                         <div style={modalDetailLabelStyle}>Roll Number:</div>
                         <div style={modalDetailValueStyle}>{selectedRequest.rollNumber}</div>
                    </div>
                     <div style={modalDetailRowStyle}>
                         <div style={modalDetailLabelStyle}>Document Type:</div>
                         <div style={modalDetailValueStyle}>{selectedRequest.document}</div>
                    </div>
                     <div style={modalDetailRowStyle}>
                         <div style={modalDetailLabelStyle}>Department:</div>
                         <div style={modalDetailValueStyle}>{selectedRequest.department}</div> {/* Full department name */}
                    </div>
                     <div style={modalDetailRowStyle}>
                         <div style={modalDetailLabelStyle}>Date Requested:</div>
                         <div style={modalDetailValueStyle}>{selectedRequest.date}</div>
                    </div>
                     <div style={lastModalDetailRowStyle}> {/* Apply style to remove bottom border */}
                         <div style={modalDetailLabelStyle}>Status:</div>
                          {/* Apply conditional style to status value in modal */}
                         <div style={{...modalDetailValueStyle, ...(() => {
                                 if (selectedRequest.status === 'Pending') return statusPendingStyle;
                                 if (selectedRequest.status === 'Approved') return statusApprovedStyle;
                                 if (selectedRequest.status === 'Rejected') return statusRejectedStyle;
                                 return {};
                             })()
                         }}>
                             {selectedRequest.status}
                         </div>
                    </div>

                     {/* Remarks Section in Modal */}
                     <div style={remarksSectionStyle}> {/* Apply remarks section style */}
                        <label style={remarksLabelStyle} htmlFor="adminRemarks">Remarks</label> {/* Remarks label */}
                        <textarea
                            id="adminRemarks"
                            value={adminRemarks}
                            onChange={(e) => setAdminRemarks(e.target.value)}
                            rows={3}
                            style={remarksTextareaStyle} 
                            placeholder="Add remarks about this document request..." // Placeholder
                        />
                     </div>


                    {/* Modal Action Buttons */}
                    <div style={modalActionsStyle}> {/* Apply actions container style */}
                        <button
                             onClick={handleCancel}
                             style={modalCancelButtonStyle} // Apply Cancel button style
                              onMouseOver={(e) => Object.assign(e.currentTarget.style, modalCancelButtonHoverStyle)}
                              onMouseOut={(e) => Object.assign(e.currentTarget.style, modalCancelButtonStyle)}
                         >
                            Cancel
                         </button>
                         <button
                             onClick={handleReject}
                             style={modalRejectButtonStyle} // Apply Reject button style
                              onMouseOver={(e) => Object.assign(e.currentTarget.style, modalRejectButtonHoverStyle)}
                              onMouseOut={(e) => Object.assign(e.currentTarget.style, modalRejectButtonStyle)}
                         >
                             Reject
                         </button>
                         <button
                             onClick={handleApprove}
                             style={modalApproveButtonStyle} // Apply Approve button style
                              onMouseOver={(e) => Object.assign(e.currentTarget.style, modalApproveButtonHoverStyle)}
                              onMouseOut={(e) => Object.assign(e.currentTarget.style, modalApproveButtonStyle)}
                         >
                             Approve
                         </button>
                    </div>

                </div> {/* End of modalContentStyle */}
            </div> /* End of modalOverlayStyle */
        )}
    </AdminPageWrapper>
  );
};

export default DocumentApproval;