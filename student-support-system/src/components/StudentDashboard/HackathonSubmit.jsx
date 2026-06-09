// HackathonSubmit.jsx
import React, { useState } from 'react';
import StudentPageWrapper from './StudentPageWrapper';

const HackathonSubmit = () => {
  const [form, setForm] = useState({
    eventName: '',
    collegeName: '',
    result: '', // Changed from participation to result
    eventDate: '',
    description: '',
    geotagPicture: null, // Added for file input
  });

  // Options for the 'Result' dropdown based on the screenshot
  const resultOptions = [
    'Select your result',
    '1st Prize',
    '2nd Prize',
    '3rd Prize',
    'Participation',
    'Special Mention',
  ];

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    // Handle file input separately
    if (type === 'file') {
        setForm({ ...form, [name]: files[0] }); // Store the file object
    } else {
        setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!form.eventName || !form.collegeName || !form.result || form.result === 'Select your result' || !form.eventDate || !form.description) {
        alert('Please fill all required fields.');
        return;
    }

    console.log('Hackathon Submission:', form); // Replace with API call
    alert('Hackathon submitted successfully!');
    // Reset form fields
    setForm({
      eventName: '',
      collegeName: '',
      result: '',
      eventDate: '',
      description: '',
      geotagPicture: null,
    });
  };

    // Style for the main heading "Hackathon Submission"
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

     // Style for the first label specifically (no top margin)
     const firstLabelStyle = {
         ...labelStyle, // Inherit base label styles
         marginTop: '0', // No top margin for the first label
     };


    // Style for input, select, and textarea fields (consistent with other forms)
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

    // Style for the file input (basic styling)
    const fileInputStyle = {
        marginBottom: '20px',
         fontSize: '1em',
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
      <h2 style={mainHeadingStyle}>Hackathon Submission</h2>

      <form onSubmit={handleSubmit} style={formStyle}>

        {/* Event Name */}
        <label style={firstLabelStyle} htmlFor="eventName">Event Name</label> {/* First label */}
        <input
          id="eventName"
          name="eventName"
          placeholder="Name of the hackathon/competition" // Updated placeholder
          value={form.eventName}
          onChange={handleChange}
          style={formFieldStyle} // Apply form field style
          required
        />

        {/* College/Institution Name */}
        <label style={labelStyle} htmlFor="collegeName">College/Institution Name</label>
        <input
          id="collegeName"
          name="collegeName"
          placeholder="Where the event was held" // Updated placeholder
          value={form.collegeName}
          onChange={handleChange}
          style={formFieldStyle} // Apply form field style
          required
        />

        {/* Result (Select dropdown) */}
        <label style={labelStyle} htmlFor="result">Result</label> {/* Label for Result */}
        <select
            id="result"
            name="result"
            value={form.result}
            onChange={handleChange}
            style={formFieldStyle} // Apply form field style
            required
        >
            {resultOptions.map((option) => (
                <option key={option} value={option === 'Select your result' ? '' : option}> {/* Use empty value for the placeholder option */}
                    {option}
                </option>
            ))}
        </select>


        {/* Event Date */}
        <label style={labelStyle} htmlFor="eventDate">Event Date</label>
        <input
          id="eventDate"
          type="date"
          name="eventDate"
          value={form.eventDate}
          onChange={handleChange}
          style={formFieldStyle} // Apply form field style
          required
        />

        {/* Event Description */}
        <label style={labelStyle} htmlFor="description">Event Description</label>
        <textarea
          id="description"
          name="description"
          placeholder="Brief description of the event and your participation" // Updated placeholder
          value={form.description}
          onChange={handleChange}
          rows={4}
          style={textareaStyle} // Apply textarea style
          required
        />

        {/* Geotag Picture */}
         <label style={labelStyle} htmlFor="geotagPicture">Geotag Picture</label>
         <input
            id="geotagPicture"
            type="file"
            name="geotagPicture"
            onChange={handleChange}
            style={fileInputStyle} // Apply file input style
         />
         {/* You might want to display the selected file name here */}
          {form.geotagPicture && <p style={{ fontSize: '0.9em', color: '#555', marginTop: '-15px', marginBottom: '20px' }}>Selected file: {form.geotagPicture.name}</p>}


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
          Submit {/* Button text */}
        </button>
      </form>
    </StudentPageWrapper>
  );
};

export default HackathonSubmit;