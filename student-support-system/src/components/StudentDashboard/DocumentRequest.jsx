// DocumentRequest.jsx
import React, { useState } from 'react';
import StudentPageWrapper from './StudentPageWrapper';

const DocumentRequest = () => {
  const [form, setForm] = useState({
    documentType: '',
    reason: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.documentType) {
      alert('Please select a document type.');
      return;
    }
    // Get roll number from localStorage (set at login)
    const rollNumber = localStorage.getItem('rollNumber');
    console.log('DocumentRequest - rollNumber from localStorage:', rollNumber);
    if (!rollNumber) {
      alert('User not logged in. Please log in again.');
      return;
    }
    try {
      // Fetch user by roll number to get their MongoDB _id
      const userRes = await fetch(`http://localhost:5000/api/user/by-roll/${rollNumber}`);
      if (!userRes.ok) {
        alert('Could not find user. Please check your login.');
        return;
      }
      const user = await userRes.json();
      const studentId = user._id;
      // Now submit the document request
      const response = await fetch('http://localhost:5000/api/document-request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          studentId,
          documentType: form.documentType,
          reason: form.reason,
        }),
      });
      if (!response.ok) {
        const err = await response.json();
        alert('Error: ' + (err.message || 'Failed to submit request.'));
        return;
      }
      alert('Request submitted successfully!');
      setForm({ documentType: '', reason: '' });
    } catch (error) {
      alert('Network error: ' + error.message);
    }
  };



    // Style for the main heading "Document Request"
    const mainHeadingStyle = {
        fontSize: '1.8em',
        color: '#333333', // Dark grey color
        marginBottom: '20px', // Space below the main heading
        fontWeight: 600,
        textAlign: 'left', // Align heading to the left
    };

    // Style for the form element
    const formStyle = {
        width: '100%', // Form takes full width of its container
        display: 'flex',
        flexDirection: 'column', // Stack form elements
        // Removed gap and margin-top from here, applied margin to individual elements
    };

    // Style for labels (consistent with RaiseTicket)
    const labelStyle = {
        display: 'block', // Labels on their own line
        marginBottom: '8px', // Space below label
        color: '#555555', // Grey color for labels
        fontSize: '1em',
        fontWeight: 'bold',
        textAlign: 'left', // Align label text to the left
        marginTop: '15px', // Space above each label (adjust for the first label)
    };

     // Style for the first label specifically (no top margin)
     const firstLabelStyle = {
         ...labelStyle, // Inherit base label styles
         marginTop: '0', // No top margin for the first label
     };

    // Style for select and textarea fields (consistent with RaiseTicket)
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
        // Optional: appearance: 'none' for select to remove default arrow in some browsers
    };

    // Style for the Submit button (using the blue color from CalendarView)
    const submitButtonStyle = {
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
    };

    // Button hover style (using darker blue for hover)
    const submitButtonHoverStyle = {
        backgroundColor: '#1558b8', // Darker blue on hover
        boxShadow: '0 3px 6px rgba(0, 0, 0, 0.15)',
    };

    // Button active style (even darker blue on active)
    const submitButtonActiveStyle = {
        backgroundColor: '#0b3c8a', // Even darker blue on active
        transform: 'scale(0.99)',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.2)',
    };


  return (
    <StudentPageWrapper>
      <h2 style={mainHeadingStyle}>Document Request</h2>

      <form onSubmit={handleSubmit} style={formStyle}>

        {/* Document Type Select */}
        <label style={firstLabelStyle} htmlFor="documentType">Document Type</label> {/* Apply firstLabelStyle */}
        <select
          id="documentType"
          name="documentType"
          value={form.documentType}
          onChange={handleChange}
          style={formFieldStyle} // Apply form field style
          required
        >
          <option value="">Select document type</option> {/* Updated option text */}
          <option value="Bonafide">Bonafide Certificate</option>
          <option value="Internship Letter">Internship Letter</option>
          <option value="Fee Receipt">Fee Receipt</option>
          <option value="Transcript">Academic Transcript</option>
           {/* Add other document types as needed */}
        </select>

        {/* Reason Textarea */}
        <label style={labelStyle} htmlFor="reason">Reason / Notes (optional)</label> {/* Apply labelStyle */}
        <textarea
          id="reason"
          name="reason"
          placeholder="Reason / Notes (optional)"
          value={form.reason}
          onChange={handleChange}
          rows={3}
          style={{...formFieldStyle, resize: 'vertical'}} // Apply form field style and allow vertical resize
        />

        {/* Submit Button */}
        <button
          type="submit"
          style={submitButtonStyle} // Apply submit button style
           // Add hover and active effects (optional, requires state or more complex CSS)
           onMouseOver={(e) => Object.assign(e.currentTarget.style, submitButtonHoverStyle)}
           onMouseOut={(e) => Object.assign(e.currentTarget.style, submitButtonStyle)}
           onMouseDown={(e) => Object.assign(e.currentTarget.style, submitButtonActiveStyle)}
           onMouseUp={(e) => Object.assign(e.currentTarget.style, submitButtonHoverStyle)}
           onTouchStart={(e) => Object.assign(e.currentTarget.style, submitButtonActiveStyle)}
           onTouchEnd={(e) => Object.assign(e.currentTarget.style, submitButtonStyle)}
        >
          Submit Request {/* Updated button text */}
        </button>
      </form>
    </StudentPageWrapper>
  );
};

export default DocumentRequest;