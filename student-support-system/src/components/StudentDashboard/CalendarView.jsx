// CalendarView.jsx
import React from 'react';
import StudentPageWrapper from './StudentPageWrapper';

const CalendarView = () => {

    // Style for the main heading "Semester Calendar"
    const mainHeadingStyle = {
        fontSize: '1.8em',
        color: '#333333', // Dark grey color
        marginBottom: '30px', // Increased space below the main heading
        fontWeight: 600,
        textAlign: 'left', // Align heading to the left (as in the overall layout)
    };

    // Style for the container box
    const containerStyle = {
        border: '1px dashed #bbdefb', // Light blue dashed border
        padding: '20px', // Padding inside the box
        borderRadius: '8px', // Slightly rounded corners
        backgroundColor: '#eef5fd', // Very light blue background
        textAlign: 'center', // Center align content inside the box
        maxWidth: '600px', // Optional: Limit the width of the box
        margin: '20px auto', // Center the box on the page and add vertical margin
    };

    // Style for the heading inside the box
    const boxHeadingStyle = {
        fontSize: '1.4em',
        color: '#1a237e', // Dark blue color
        marginBottom: '15px', // Space below heading inside box
        fontWeight: 600,
    };

    // Style for the description paragraph inside the box
    const descriptionStyle = {
        fontSize: '1em',
        color: '#555555', // Grey text color
        marginBottom: '20px', // Space below description
    };

    // Style for the button-like link
    const buttonLinkStyle = {
        display: 'inline-block', // Make it behave like a block for padding/margin, but inline with text flow
        backgroundColor: '#1a73e8', // Google Blue color (example, adjust if needed)
        color: 'white', // White text
        padding: '12px 25px', // Padding inside the button
        border: 'none', // No border
        borderRadius: '4px', // Rounded corners
        textDecoration: 'none', // Remove underline from link
        fontSize: '1em',
        fontWeight: 'bold',
        transition: 'background-color 0.2s ease, box-shadow 0.2s ease',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)', // Subtle shadow
        cursor: 'pointer', // Indicate it's clickable
    };

    // Hover style for the button link
     const buttonLinkHoverStyle = {
        backgroundColor: '#1558b8', // Darker blue on hover
        boxShadow: '0 3px 6px rgba(0, 0, 0, 0.15)',
     };


    // Style for the small note below the box
    const noteStyle = {
        fontSize: '0.9em',
        color: '#777777', // Medium grey
        marginTop: '25px', // Space above the note
        textAlign: 'center', // Center align the note
    };

  return (
    <StudentPageWrapper>
      {/* The main heading outside the box */}
      <h2 style={mainHeadingStyle}>Semester Calendar</h2>

      {/* The styled container box */}
      <div style={containerStyle}>
        {/* Heading inside the box */}
        <h3 style={boxHeadingStyle}>Semester Calendar</h3> {/* Changed to h3 as main is h2 */}

        {/* Description inside the box */}
        <p style={descriptionStyle}>
          The semester calendar is available as a PDF document.
        </p>

        {/* The button-like link */}
        <a
          href="/23CB024_KIRUTHIKA%20S.pdf" // Replace with the actual path to your PDF
          target="_blank"
          rel="noopener noreferrer"
          style={buttonLinkStyle}
           // Add hover effects (optional, requires state or more complex CSS)
           onMouseOver={(e) => Object.assign(e.currentTarget.style, buttonLinkHoverStyle)}
           onMouseOut={(e) => Object.assign(e.currentTarget.style, buttonLinkStyle)}
        >
          📅 View Calendar PDF
        </a>
      </div>

      {/* The small note below the box */}
       <p style={noteStyle}>
          Note: In a real application, this would open the actual semester calendar PDF.
       </p>

    </StudentPageWrapper>
  );
};

export default CalendarView;