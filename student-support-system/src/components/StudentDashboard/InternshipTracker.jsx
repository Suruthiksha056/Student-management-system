// InternshipTracker.jsx
import React, { useState } from 'react';
import StudentPageWrapper from './StudentPageWrapper';

const InternshipTracker = () => {
  const [entries, setEntries] = useState([]);
  const [form, setForm] = useState({ company: '', role: '', status: 'Applied' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddEntry = (e) => {
    e.preventDefault();

    // Basic validation
    if (!form.company || !form.role || !form.status) {
         alert('Please fill in Company Name, Role, and Status.');
         return;
    }

    setEntries([...entries, form]);
    setForm({ company: '', role: '', status: 'Applied' }); // Reset form, default status back to Applied
  };

    // Style for the main heading "Internship / Placement Tracker"
    const mainHeadingStyle = {
        fontSize: '1.8em',
        color: '#333333', // Dark grey color
        marginBottom: '20px', // Space below the main heading
        fontWeight: 600,
        textAlign: 'left', // Align heading to the left
    };

     // Style for section headings like "Add New Entry" and "My Applications"
     const sectionHeadingStyle = {
        fontSize: '1.4em',
        color: '#333333',
        marginBottom: '15px', // Space below section heading
        marginTop: '25px', // Space above section heading
        fontWeight: 600,
        textAlign: 'left',
     };

    // Style for the form element
    const formStyle = {
        width: '100%', // Form takes full width of its container
        display: 'flex',
        flexDirection: 'column', // Stack form elements
        // Removed gap and margin-bottom from here
    };

    // Style for labels (consistent with other forms)
    const labelStyle = {
        display: 'block', // Labels on their own line
        marginBottom: '8px', // Space below label
        color: '#555555', // Grey color for labels
        fontSize: '1em',
        fontWeight: 'bold',
        textAlign: 'left', // Align label text to the left
        marginTop: '15px', // Space above each label
    };

     // Style for the first label within a form section (no top margin)
     const firstLabelStyle = {
         ...labelStyle, // Inherit base label styles
         marginTop: '0', // No top margin for the first label
     };


    // Style for input and select fields (consistent with other forms)
    const formFieldStyle = {
        width: '100%', // Fields take full width of form
        padding: '12px 15px', // Padding inside fields
        marginBottom: '20px', // Space below fields
        border: '1px solid #cccccc', // Subtle border
        borderRadius: '4px', // Slightly rounded edges
        fontSize: '1em',
        boxSizing: 'border-box', // Include padding and border in element's total width
        alignSelf: 'stretch', // Ensure field stretches in the flex column
        backgroundColor: '#ffffff', // White background for fields
    };


    // Style for the Add Entry button (blue color)
    const addButtonLinkStyle = {
        display: 'inline-block', // Behave like a block for padding/margin
        backgroundColor: '#1a73e8', // Blue color
        color: 'white', // White text color
        padding: '12px 20px',
        border: 'none',
        borderRadius: '4px', // Slightly rounded button corners
        cursor: 'pointer',
        fontSize: '1.1em',
        width: '100%', // Button takes full width of form
        marginTop: '10px', // Space above button
        transition: 'background-color 0.2s ease, box-shadow 0.2s ease',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
        alignSelf: 'stretch', // Ensure button stretches
        textAlign: 'center', // Center button text
    };

    // Button hover style (darker blue)
    const addButtonHoverStyle = {
        backgroundColor: '#1558b8', // Darker blue on hover
        boxShadow: '0 3px 6px rgba(0, 0, 0, 0.15)',
    };

    // Button active style (even darker blue)
    const addButtonActiveStyle = {
        backgroundColor: '#0b3c8a', // Even darker blue on active
        transform: 'scale(0.99)',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.2)',
    };


    // Style for the table (consistent with ViewTickets and ArrearStatus)
    const tableStyle = {
        width: '100%',
        borderCollapse: 'collapse',
        margin: '0',
        backgroundColor: '#ffffff',
        borderRadius: '8px',
        overflow: 'hidden',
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


    // Style for the "No entries yet" message
    const noEntriesMessageStyle = {
        textAlign: 'center',
        color: '#777777', // Medium grey color
        fontSize: '1.1em',
        marginTop: '20px', // Smaller top margin for this context
        padding: '15px', // Add some padding
        border: '1px dashed #cccccc', // Subtle dashed border
        borderRadius: '4px',
        backgroundColor: '#f9f9f9', // Very light grey background
    };


  return (
    <StudentPageWrapper>
      <h2 style={mainHeadingStyle}>Internship / Placement Tracker</h2>

       {/* Add New Entry Section */}
       <h3 style={sectionHeadingStyle}>Add New Entry</h3> {/* Section heading */}
      <form onSubmit={handleAddEntry} style={formStyle}>

        {/* Company Name */}
        <label style={firstLabelStyle} htmlFor="company">Company Name</label> {/* First label in section */}
        <input
            id="company"
            name="company"
            value={form.company}
            onChange={handleChange}
            placeholder="Enter company name" // Updated placeholder
            style={formFieldStyle} // Apply form field style
            required
         />

        {/* Role */}
        <label style={labelStyle} htmlFor="role">Role</label>
        <input
            id="role"
            name="role"
            value={form.role}
            onChange={handleChange}
            placeholder="Enter job role" // Updated placeholder
            style={formFieldStyle} // Apply form field style
            required
        />

        {/* Status */}
        <label style={labelStyle} htmlFor="status">Status</label>
        <select
            id="status"
            name="status"
            value={form.status}
            onChange={handleChange}
            style={formFieldStyle} // Apply form field style
            required
        >
          <option value="Applied">Applied</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>

        {/* Add Entry Button */}
        <button
            type="submit"
            style={addButtonLinkStyle} // Apply blue button style
             // Add hover and active effects
             onMouseOver={(e) => Object.assign(e.currentTarget.style, addButtonHoverStyle)}
             onMouseOut={(e) => Object.assign(e.currentTarget.style, addButtonLinkStyle)}
             onMouseDown={(e) => Object.assign(e.currentTarget.style, addButtonActiveStyle)}
             onMouseUp={(e) => Object.assign(e.currentTarget.style, addButtonHoverStyle)}
             onTouchStart={(e) => Object.assign(e.currentTarget.style, addButtonActiveStyle)}
             onTouchEnd={(e) => Object.assign(e.currentTarget.style, addButtonLinkStyle)}
        >
            Add Entry {/* Button text */}
        </button>
      </form>

       {/* My Applications Section */}
       <h3 style={sectionHeadingStyle}>My Applications</h3> {/* Section heading */}

       {/* Conditional rendering: Show message if no entries, show table if entries exist */}
       {entries.length === 0 ? (
         <div style={noEntriesMessageStyle}>
           No entries yet
         </div>
       ) : (
         <table style={tableStyle}> {/* Apply table style */}
           <thead>
             <tr>
               <th style={thStyle}>Company</th> {/* Apply th style */}
               <th style={thStyle}>Role</th> {/* Apply th style */}
               <th style={thStyle}>Status</th> {/* Apply th style */}
             </tr>
           </thead>
           <tbody>
             {entries.map((entry, index) => {
                const rowStyle = index % 2 === 0 ? evenRowStyle : oddRowStyle; // Determine row style

                 // Determine status text style based on the status value
                 let statusTextStyle = {};
                 if (entry.status === 'Applied') {
                     statusTextStyle = statusAppliedStyle;
                 } else if (entry.status === 'Selected') {
                     statusTextStyle = statusSelectedStyle;
                 } else if (entry.status === 'Rejected') {
                     statusTextStyle = statusRejectedStyle;
                 }

               return (
                 <tr key={index} style={rowStyle}> {/* Apply row style */}
                   <td style={tdStyle}>{entry.company}</td> {/* Apply td style */}
                   <td style={tdStyle}>{entry.role}</td> {/* Apply td style */}
                    {/* Apply td style and conditional status text style */}
                   <td style={{...tdStyle, ...statusTextStyle}}>{entry.status}</td>
                 </tr>
               );
             })}
           </tbody>
         </table>
       )}
    </StudentPageWrapper>
  );
};

export default InternshipTracker;