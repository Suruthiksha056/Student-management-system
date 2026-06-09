import { useNavigate } from 'react-router-dom';

const Landing = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/role'); // This navigation target is kept as in your provided code
  };

  // Styles for the main container to handle background and centering
  const containerStyle = {
    display: 'flex',
    flexDirection: 'column', // Stack children vertically
    justifyContent: 'center', // Center children vertically
    alignItems: 'center', // Center children horizontally
    minHeight: '100vh', // Take up the full viewport height
    // Subtle light blue gradient visually matched from the image
    background: 'linear-gradient(to bottom, #ffffff, #e3f2fd)', // Adjusted gradient
    fontFamily: '"Open Sans", "Roboto", sans-serif', // Prioritize common, clean sans-serif fonts
    textAlign: 'center', // Ensure text is centered within the flex item
    padding: '20px', // Add some padding around the content block
    boxSizing: 'border-box', // Include padding in the element's total width and height
  };

  // Styles for the main heading
  const headingStyle = {
    color: '#1a237e', // A deep, prominent blue for the heading
    fontSize: '3.5em', // Increased font size for more dominance
    fontWeight: 700, // Explicitly set bold weight
    marginBottom: '10px', // Reduced space below the heading slightly
    // textShadow: '1px 1px 2px rgba(0, 0, 0, 0.1)', // Subtle text shadow (optional, based on image)
  };

  // Styles for the descriptive paragraph
  const paragraphStyle = {
    color: '#455a64', // A clear, readable grey-blue for the paragraph
    fontSize: '1.4em', // Increased font size for better readability
    marginBottom: '50px', // Increased space below the paragraph significantly
  };

  // Styles for the "Get Started" button
  const buttonStyle = {
    backgroundColor: '#1e88e5', // A vibrant blue color for the button
    color: 'white', // Pure white text color
    padding: '14px 28px', // Adjusted padding
    border: 'none',
    borderRadius: '5px', // Changed to 5px for slightly curved edges
    cursor: 'pointer',
    fontSize: '1.1em', // Font size for the button text
    display: 'flex', // Use flex to align text and icon
    alignItems: 'center', // Center text and icon vertically within the button
    gap: '8px', // Space between "Get Started" and the arrow
    transition: 'background-color 0.2s ease, box-shadow 0.2s ease, transform 0.1s ease', // Smooth transitions
    boxShadow: '0 3px 8px rgba(0, 0, 0, 0.2)', // More pronounced shadow matching the image
  };

   // Styles for the button on hover
   const buttonHoverStyle = {
     backgroundColor: '#1565c0', // Darker shade of blue on hover
     boxShadow: '0 5px 10px rgba(0, 0, 0, 0.3)', // Slightly larger shadow on hover
   };

    // Styles for the button when active (clicked)
    const buttonActiveStyle = {
        backgroundColor: '#0d47a1', // Even darker shade when active
        transform: 'scale(0.98)', // Slightly shrink button on click
        boxShadow: '0 2px 5px rgba(0, 0, 0, 0.3)', // Smaller shadow when active
    };


  // Style for the arrow icon within the button
  const arrowStyle = {
    fontSize: '1.3em', // Make the arrow slightly larger than the text
    lineHeight: '1', // Ensure the arrow is vertically centered
    // The unicode arrow is a close approximation, for exact replica an SVG or icon font is ideal
  };


  return (
    <div style={containerStyle}>
      <h1 style={headingStyle}>Welcome to Student Support System</h1>
      <p style={paragraphStyle}>Streamlining student support and services</p>
      <button
        style={buttonStyle}
        onClick={handleClick} // Uses the handleClick function
        // Apply hover and active styles using onMouseOver, onMouseOut, onMouseDown, onMouseUp
        onMouseOver={(e) => Object.assign(e.currentTarget.style, buttonHoverStyle)}
        onMouseOut={(e) => Object.assign(e.currentTarget.style, buttonStyle)} // Reset on mouse out
         onMouseDown={(e) => Object.assign(e.currentTarget.style, buttonActiveStyle)} // Apply active style on click down
         onMouseUp={(e) => Object.assign(e.currentTarget.style, buttonHoverStyle)} // Revert to hover style on click up
         onTouchStart={(e) => Object.assign(e.currentTarget.style, buttonActiveStyle)} // Handle touch for mobile
         onTouchEnd={(e) => Object.assign(e.currentTarget.style, buttonStyle)} // Reset touch
      >
        Get Started <span style={arrowStyle}>&rarr;</span> {/* Right arrow icon */}
      </button>
    </div>
  );
};

export default Landing;