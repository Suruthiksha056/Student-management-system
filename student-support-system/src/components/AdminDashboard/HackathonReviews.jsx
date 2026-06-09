// HackathonReviews.jsx
import React, { useState } from 'react';
import AdminPageWrapper from './AdminPageWrapper'; // Assuming this component provides the admin layout

const HackathonReviews = () => {
  const [submissions, setSubmissions] = useState([
    {
      id: 1,
      eventName: 'HackX 2025',
      student: 'Kiruthika S',
      studentRoll: '23CB024', // Added student roll for modal
      initials: 'KS', // Added for modal avatar
      description: 'Built an AI-based tutor app using React and Flask. Project includes a demo video and source code link.',
      status: 'Pending',
      submissionDate: '2025-05-01', // Added submission date
      geotagPicture: 'hackx_photo.jpg', // Added dummy data for picture
      college: 'SECE', // Added dummy college
      participation: 'Participation', // Added dummy participation
       adminFeedback: 'Looks like a promising project. Needs more detailed documentation.', // Added dummy feedback
    },
    {
      id: 2,
      eventName: 'Smart India Hackathon',
      student: 'Sowmya Tiwari',
      studentRoll: '21AIDS034', // Added student roll for modal
      initials: 'ST', // Added for modal avatar
      description: 'Developed a railway navigation solution using GPS and real-time data.',
      status: 'Approved', // Example approved status
       submissionDate: '2025-04-28', // Added submission date
       geotagPicture: null, // Dummy data
        college: 'XYZ University', // Added dummy college
        participation: '1st Prize', // Added dummy participation
    },
     {
      id: 3,
      eventName: 'College Hack 2024',
      student: 'Rahul M',
      studentRoll: '22CSE011', // Added student roll for modal
      initials: 'RM', // Added for modal avatar
      description: 'Created a student feedback system.',
      status: 'Rejected', // Example rejected status
      submissionDate: '2024-11-15', // Added submission date
      geotagPicture: 'feedback_system_img.png', // Dummy data
      college: 'SECE', // Added dummy college
      participation: '3rd Prize', // Added dummy participation
       adminFeedback: 'The idea is good, but the execution needs improvement.', // Added dummy feedback
     },
  ]);

    // State for modal visibility and selected submission
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedSubmission, setSelectedSubmission] = useState(null);


  const handleStatusChange = (id, newStatus) => {
    const updated = submissions.map(submission =>
        submission.id === id ? { ...submission, status: newStatus } : submission
    );
    setSubmissions(updated);
      // If the modal is open and the status of the viewed submission changes, update the modal's display
      if (selectedSubmission && selectedSubmission.id === id) {
          setSelectedSubmission(updated.find(submission => submission.id === id));
      }
  };

    const handleViewDetails = (submission) => {
        setSelectedSubmission(submission);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedSubmission(null); // Clear selected submission on close
    };


    // --- Styling ---

    // Style for the main heading "Hackathon Reviews"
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

     // Optional: Style for status text based on value
    const statusPendingStyle = { color: '#f9a825', fontWeight: 'bold' }; // Orange for Pending
    const statusApprovedStyle = { color: '#2e7d32', fontWeight: 'bold' }; // Green for Approved
    const statusRejectedStyle = { color: '#d32f2f', fontWeight: 'bold' }; // Red for Rejected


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


    // --- Modal Styling (consistent with other modals, adapted for avatar/name at top) ---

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
        maxWidth: '400px', // Adjusted max width to fit typical content
        width: '90%', // Responsive width
        position: 'relative', // Needed for absolute positioning of close button
         display: 'flex', // Use flex for modal content layout
         flexDirection: 'column', // Stack content vertically
         alignItems: 'center', // Center content horizontally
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

     // Style for the circular avatar at the top of the modal
     const modalAvatarStyle = {
         width: '60px', // Size of the avatar circle
         height: '60px',
         borderRadius: '50%', // Make it circular
         backgroundColor: '#1a73e8', // Blue background for avatar
         color: 'white', // White text color
         fontSize: '1.8em', // Size of the initials
         fontWeight: 'bold',
         display: 'flex',
         justifyContent: 'center', // Center initials horizontally
         alignItems: 'center', // Center initials vertically
         marginBottom: '10px', // Space below the avatar
     };

     // Style for the student's name below the avatar in the modal
     const modalStudentNameStyle = {
         fontSize: '1.2em',
         color: '#333333',
         fontWeight: 'bold',
         marginBottom: '20px', // Space below the name before details
     };

      // Style for the main details container in the modal (below avatar/name)
       const modalDetailsContainerStyle = {
           width: '100%', // Take full width of modal content area
            // No flex/grid here, as modalDetailRowStyle handles layout for each row
       };

     // Style for modal detail rows (labels and values)
      const modalDetailRowStyle = {
         display: 'flex',
         justifyContent: 'space-between', // Space out label and value
         padding: '10px 0', // Vertical padding
         borderBottom: '1px solid #eeeeee', // Separator line
         alignItems: 'flex-start', // Align items to the top
      };

      const modalDetailLabelStyle = {
         fontWeight: 'bold',
         marginRight: '15px', // Space between label and value
         color: '#555555',
         flexShrink: 0, // Prevent label from shrinking
         width: '120px', // Consistent label width
      };

       const modalDetailValueStyle = {
          color: '#333333',
          wordBreak: 'break-word', // Break long words
          textAlign: 'right', // Align value to the right
          flexGrow: 1, // Allow value to take remaining space
       };

        // Style for the last detail row to remove bottom border
        const lastModalDetailRowStyle = {
             ...modalDetailRowStyle,
             borderBottom: 'none',
             marginBottom: '0', // No bottom margin on last row
        };

      // Style for the Admin Feedback section heading in modal
       const adminFeedbackHeadingStyle = {
           fontSize: '1.1em',
           color: '#333333',
           fontWeight: 'bold',
           marginTop: '20px', // Space above feedback section
           marginBottom: '10px', // Space below heading
           textAlign: 'left', // Align left within its container
            width: '100%', // Take full width
       };

      // Style for the Admin Feedback text in modal
       const adminFeedbackTextStyle = {
           fontSize: '1em',
           color: '#555555',
           backgroundColor: '#f9f9f9', // Light background for feedback
           padding: '15px',
           borderRadius: '8px',
           border: '1px solid #eeeeee',
           width: '100%', // Take full width
           boxSizing: 'border-box', // Include padding/border in width
            wordBreak: 'break-word', // Ensure long words break
       };


    // Style for the Geotag Picture section in modal
     const geotagPictureSectionStyle = {
         marginTop: '15px',
         paddingTop: '15px',
         borderTop: '1px solid #eeeeee', // Separator
         textAlign: 'center', // Center content
         width: '100%', // Take full width
     };

     // Style for the image preview in modal
     const imagePreviewStyle = {
        maxWidth: '100%', // Ensure image fits within modal
        height: 'auto',
        marginTop: '10px',
        borderRadius: '4px',
        border: '1px solid #cccccc',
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
        marginTop: '30px', // Increased space above the button
        transition: 'background-color 0.2s ease',
        display: 'block', // Make it a block element
        margin: '30px auto 0 auto', // Center the button with top margin
     };

      // Modal bottom close button hover style
       const modalBottomCloseButtonHoverStyle = {
           backgroundColor: '#eeeeee', // Slightly darker grey on hover
       };


  return (
    <AdminPageWrapper> {/* Assuming AdminPageWrapper provides the layout */}
      <h2 style={mainHeadingStyle}>Hackathon Reviews</h2> {/* Apply mainHeadingStyle */}

       {/* Table to display submissions */}
       <table style={tableStyle}> {/* Apply tableStyle */}
         <thead>
           <tr>
             <th style={thStyle}>Event Name</th> {/* Apply thStyle */}
             <th style={thStyle}>Student</th> {/* Apply thStyle */}
             <th style={thStyle}>Description</th> {/* Apply thStyle */}
             <th style={thStyle}>Status</th> {/* Apply thStyle */}
             <th style={thStyle}>Action</th> {/* Add Action header */}
           </tr>
         </thead>
         <tbody>
           {submissions.map((submission, index) => {
             const rowStyle = index % 2 === 0 ? evenRowStyle : oddRowStyle; // Determine row style

              // Determine status text style based on the status value
              let statusTextStyle = {};
              if (submission.status === 'Pending') {
                  statusTextStyle = statusPendingStyle;
              } else if (submission.status === 'Approved') {
                  statusTextStyle = statusApprovedStyle;
              } else if (submission.status === 'Rejected') {
                  statusTextStyle = statusRejectedStyle;
              }

             return (
               <tr key={submission.id} style={rowStyle}> {/* Apply row style */}
                 <td style={tdStyle}>{submission.eventName}</td> {/* Apply tdStyle */}
                 <td style={tdStyle}>{submission.student}</td> {/* Apply tdStyle */}
                 {/* Keep description brief in table for readability */}
                 <td style={tdStyle}>{submission.description.substring(0, 100)}...</td> {/* Truncate description for table */}
                 {/* Apply tdStyle and conditional status text style */}
                 <td style={{...tdStyle, ...statusTextStyle}}>
                    {/* Status Select */}
                    <select
                        value={submission.status}
                        onChange={(e) => handleStatusChange(submission.id, e.target.value)}
                        style={statusSelectStyle} 
                    >
                        <option value="Pending">Pending</option>
                        <option value="Approved">Approved</option>
                        <option value="Rejected">Rejected</option>
                    </select>
                 </td>
                 <td style={tdStyle}>
                    {/* View Details Button */}
                    <button
                         onClick={() => handleViewDetails(submission)}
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

        {/* Modal for Submission Details */}
        {isModalOpen && selectedSubmission && (
            <div style={modalOverlayStyle}> {/* Apply overlay style */}
                <div style={modalContentStyle}> {/* Apply modal content style */}
                    <button
                        onClick={handleCloseModal}
                        style={modalCloseButtonStyle} 
                    >
                        &times; {/* Close icon */}
                    </button>
                    {/* Removed Modal Heading here to match modal structure */}

                    {/* Modal Content - Avatar and Student Name at the top */}
                     <div style={modalAvatarStyle}>
                         {selectedSubmission.initials} {/* Student initials */}
                     </div>
                     <div style={modalStudentNameStyle}>
                         {selectedSubmission.student} {/* Student name */}
                     </div>


                    {/* Modal Content - Submission Details below avatar/name */}
                    <div style={modalDetailsContainerStyle}> {/* Container for details */}
                         <div style={modalDetailRowStyle}>
                             <div style={modalDetailLabelStyle}>Event Name:</div>
                             <div style={modalDetailValueStyle}>{selectedSubmission.eventName}</div>
                         </div>
                          <div style={modalDetailRowStyle}>
                             <div style={modalDetailLabelStyle}>Student Roll:</div>
                             <div style={modalDetailValueStyle}>{selectedSubmission.studentRoll || 'N/A'}</div>
                         </div>
                           <div style={modalDetailRowStyle}>
                             <div style={modalDetailLabelStyle}>College:</div>
                             <div style={modalDetailValueStyle}>{selectedSubmission.college || 'N/A'}</div>
                         </div>
                          <div style={modalDetailRowStyle}>
                             <div style={modalDetailLabelStyle}>Participation:</div>
                             <div style={modalDetailValueStyle}>{selectedSubmission.participation || 'N/A'}</div>
                         </div>
                           <div style={modalDetailRowStyle}>
                             <div style={modalDetailLabelStyle}>Submission Date:</div>
                             <div style={modalDetailValueStyle}>{selectedSubmission.submissionDate || 'N/A'}</div>
                         </div>
                          <div style={modalDetailRowStyle}>
                             <div style={modalDetailLabelStyle}>Description:</div>
                             <div style={modalDetailValueStyle}>{selectedSubmission.description}</div> {/* Full description in modal */}
                         </div>
                           <div style={lastModalDetailRowStyle}> {/* Apply style to remove bottom border */}
                             <div style={modalDetailLabelStyle}>Status:</div>
                             {/* Apply conditional style to status value */}
                             <div style={{...modalDetailValueStyle, ...(() => {
                                     if (selectedSubmission.status === 'Pending') return statusPendingStyle;
                                     if (selectedSubmission.status === 'Approved') return statusApprovedStyle;
                                     if (selectedSubmission.status === 'Rejected') return statusRejectedStyle;
                                     return {};
                                 })()
                             }}>
                                 {selectedSubmission.status}
                             </div>
                         </div>

                     {/* Geotag Picture Section in Modal */}
                     {selectedSubmission.geotagPicture && (
                         <div style={geotagPictureSectionStyle}>
                             <div style={modalDetailLabelStyle}>Geotag Picture:</div>
                             {/* In a real app, you'd load the image from a URL */}
                             {/* This is a placeholder or assumes the dummy data is a direct path */}
                             <img src={`/path/to/your/images/${selectedSubmission.geotagPicture}`} alt="Geotag" style={imagePreviewStyle} />
                              <p style={{ fontSize: '0.8em', color: '#777', marginTop: '5px' }}>{selectedSubmission.geotagPicture}</p> {/* Display file name */}
                         </div>
                     )}

                      {/* Admin Feedback Section in Modal */}
                       {selectedSubmission.adminFeedback && (
                           <div style={modalDetailsContainerStyle}> {/* Use container style for spacing */}
                                <h4 style={adminFeedbackHeadingStyle}>Admin Feedback:</h4> {/* Feedback heading */}
                                <div style={adminFeedbackTextStyle}> {/* Feedback text */}
                                   {selectedSubmission.adminFeedback}
                                </div>
                           </div>
                       )}


                     </div> {/* End of modalDetailsContainerStyle */}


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

export default HackathonReviews;