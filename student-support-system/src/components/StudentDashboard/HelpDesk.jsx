// HelpDesk.jsx
import React, { useState } from 'react';
import StudentPageWrapper from './StudentPageWrapper';

const HelpDesk = () => {
    const [form, setForm] = useState({
        subject: '',
        question: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.subject || !form.question) {
            alert('Please fill in both Subject and Your Question.');
            return;
        }
        console.log('Academic Helpdesk Question Submitted:', form); // Replace with API call
        alert('Question submitted successfully!');
        setForm({ subject: '', question: '' }); // Reset form
    };

    // Style for the main heading "Academic Helpdesk"
    const mainHeadingStyle = {
        fontSize: '1.8em',
        color: '#333333', // Dark grey color
        marginBottom: '20px', // Space below the main heading
        fontWeight: 600,
        textAlign: 'left', // Align heading to the left
    };

     // Style for section headings like "Subject", "Your Question", and "Academic Resources"
     const sectionHeadingStyle = {
        fontSize: '1.4em',
        color: '#333333',
        marginBottom: '15px', // Space below section heading
        marginTop: '25px', // Space above section heading
        fontWeight: 600,
        textAlign: 'left',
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


    // Style for input and textarea fields (consistent with other forms)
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

     // Additional style for textarea to allow vertical resize
     const textareaStyle = {
        ...formFieldStyle,
        resize: 'vertical',
     };


    // Style for the Submit button (blue color)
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

    // Button hover style (darker blue)
    const submitButtonHoverStyle = {
        backgroundColor: '#1558b8', // Darker blue on hover
        boxShadow: '0 3px 6px rgba(0, 0, 0, 0.15)',
    };

    // Button active style (even darker blue)
    const submitButtonActiveStyle = {
        backgroundColor: '#0b3c8a', // Even darker blue on active
        transform: 'scale(0.99)',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.2)',
    };


    // Style for the Academic Resources section container (light blue background)
    const academicResourcesSectionStyle = {
        backgroundColor: '#e3f2fd', // Light blue background (consistent with table headers)
        padding: '20px',
        borderRadius: '8px',
        marginTop: '30px', // Space above this section
    };

     // Style for the unordered list in Academic Resources
     const resourcesListStyle = {
        listStyle: 'disc', // Use bullet points
        paddingLeft: '20px', // Indent list items
        margin: '0', // Remove default margin
        lineHeight: '1.6', // Space between list items
     };

     // Style for list items
     const resourceListItemStyle = {
         marginBottom: '5px', // Space below each list item
         color: '#333333', // Dark grey text
     };


  return (
    <StudentPageWrapper>
      <h2 style={mainHeadingStyle}>Academic Helpdesk</h2>

      {/* Form to Submit Question */}
      <form onSubmit={handleSubmit}>
        {/* Subject Input */}
        <label style={firstLabelStyle} htmlFor="subject">Subject</label> {/* First label */}
        <input
          id="subject"
          name="subject"
          value={form.subject}
          onChange={handleChange}
          placeholder="Academic subject or topic" // Updated placeholder
          style={formFieldStyle} // Apply form field style
          required
        />

        {/* Your Question Textarea */}
        <label style={labelStyle} htmlFor="question">Your Question</label>
        <textarea
          id="question"
          name="question"
          value={form.question}
          onChange={handleChange}
          placeholder="Please describe your academic question in detail..." // Updated placeholder
          rows={4}
          style={textareaStyle} // Apply textarea style
          required
        />

        {/* Submit Button */}
        <button
          type="submit"
          style={submitButtonStyle} // Apply submit button style
           // Add hover and active effects
           onMouseOver={(e) => Object.assign(e.currentTarget.style, submitButtonHoverStyle)}
           onMouseOut={(e) => Object.assign(e.currentTarget.style, submitButtonStyle)}
           onMouseDown={(e) => Object.assign(e.currentTarget.style, submitButtonActiveStyle)}
           onMouseUp={(e) => Object.assign(e.currentTarget.style, submitButtonHoverStyle)}
           onTouchStart={(e) => Object.assign(e.currentTarget.style, submitButtonActiveStyle)}
           onTouchEnd={(e) => Object.assign(e.currentTarget.style, submitButtonStyle)}
        >
          Submit Question {/* Button text */}
        </button>
      </form>

      {/* Academic Resources Section */}
      <div style={academicResourcesSectionStyle}> {/* Apply section container style */}
         <h3 style={sectionHeadingStyle}>Academic Resources</h3> {/* Section heading */}
         <ul style={resourcesListStyle}> {/* Apply list style */}
            <li style={resourceListItemStyle}>Online Library Access</li> {/* Apply list item style */}
            <li style={resourceListItemStyle}>Research Paper Database</li>
            <li style={resourceListItemStyle}>Tutorial Sessions Schedule</li>
            <li style={resourceListItemStyle}>Study Material Repository</li>
            <li style={resourceListItemStyle}>Previous Years Question Papers</li>
         </ul>
      </div>

    </StudentPageWrapper>
  );
};

export default HelpDesk;